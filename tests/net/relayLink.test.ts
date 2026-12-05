import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { JoinError, type LinkStatus, type NetLink } from '../../src/net/link';
import { KEEPALIVE_PING, KEEPALIVE_PONG } from '../../src/net/protocol';
import { hostGame, joinGame, type FetchLike, type SocketLike } from '../../src/net/relayLink';

type Msg = { type: 'hello'; n: number } | { type: 'ship'; x: number };

/**
 * A pretend WebSocket. The test plays the relay: open() it, send it messages
 * with fromRelay(), and drop() it like a lost connection.
 */
class FakeSocket implements SocketLike {
  static made: FakeSocket[] = [];
  readyState = 0;
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onclose: ((event: { code: number }) => void) | null = null;
  sent: string[] = [];
  closedWith: number | null = null;

  constructor(readonly url: string) {
    FakeSocket.made.push(this);
  }
  send(text: string): void {
    if (this.readyState !== 1) throw new Error('not open');
    this.sent.push(text);
  }
  close(code = 1005): void {
    this.closedWith = code;
    this.readyState = 3;
  }

  // --- The test's controls ---
  open(): this {
    this.readyState = 1;
    return this;
  }
  fromRelay(msg: object | string): void {
    this.onmessage?.({ data: typeof msg === 'string' ? msg : JSON.stringify(msg) });
  }
  drop(code = 1006): void {
    this.readyState = 3;
    this.onclose?.({ code });
  }
  /** Game messages the link sent (no pings or keep-alives). */
  gameSent(): unknown[] {
    return this.sent.filter((t) => t !== KEEPALIVE_PING).map((t) => JSON.parse(t)).filter((m) => !m.type.startsWith('_'));
  }
}

const latest = () => FakeSocket.made[FakeSocket.made.length - 1]!;
const welcome = (role: 'host' | 'guest', partner: boolean, ticket = 'T1') => ({ type: '_sys', event: 'welcome', role, partner, ticket });
const joined = { type: '_sys', event: 'partner-joined' };
const left = { type: '_sys', event: 'partner-left' };
const RELAY = 'http://relay.test/';

/** A pretend fetch whose POST /rooms answers with this code. */
function roomMaker(code = 'BCD9'): FetchLike & { calls: string[] } {
  const calls: string[] = [];
  const fn = async (url: string, init: { method: string }) => {
    calls.push(`${init.method} ${url}`);
    return { ok: true, json: async () => ({ code }) };
  };
  return Object.assign(fn, { calls });
}

/** Hosts a game and lets the relay welcome us. */
async function hosted(partner = false) {
  const fetch = roomMaker();
  const promise = hostGame<Msg>(RELAY, { WebSocket: FakeSocket, fetch });
  await vi.advanceTimersByTimeAsync(0); // let the POST finish
  const ws = latest().open();
  ws.fromRelay(welcome('host', partner));
  const link = await promise;
  return { link, ws, fetch };
}

/** Records every status change. */
function statuses(link: NetLink<Msg>): LinkStatus[] {
  const seen: LinkStatus[] = [];
  link.onStatus((s) => seen.push(s));
  return seen;
}

/** The reason a join promise was rejected with. */
async function reasonOf(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
    return 'resolved';
  } catch (err) {
    return err instanceof JoinError ? err.reason : `other: ${String(err)}`;
  }
}

beforeEach(() => {
  vi.useFakeTimers({ now: 0 });
  FakeSocket.made = [];
});
afterEach(() => vi.useRealTimers());

describe('hosting and joining', () => {
  it('hosts: makes a room, connects to it, and waits for a partner', async () => {
    const { link, ws, fetch } = await hosted();
    expect(fetch.calls).toEqual(['POST http://relay.test/rooms']);
    expect(ws.url).toBe('ws://relay.test/rooms/BCD9');
    expect(link.code).toBe('BCD9');
    expect(link.role).toBe('host');
    expect(link.status).toBe('waiting');
  });

  it('uses wss:// for an https relay', async () => {
    const promise = joinGame<Msg>('https://relay.example.dev', 'BCD9', { WebSocket: FakeSocket });
    expect(latest().url).toBe('wss://relay.example.dev/rooms/BCD9');
    latest().open().fromRelay(welcome('guest', true));
    expect((await promise).status).toBe('connected');
  });

  it('joins: cleans the code, and is connected when the partner is already there', async () => {
    const promise = joinGame<Msg>(RELAY, ' bc-d9 ', { WebSocket: FakeSocket });
    expect(latest().url).toBe('ws://relay.test/rooms/BCD9');
    latest().open().fromRelay(welcome('guest', true));
    const link = await promise;
    expect(link.role).toBe('guest');
    expect(link.status).toBe('connected');
  });

  it('says no-room for a code that cannot exist, without connecting', async () => {
    expect(await reasonOf(joinGame<Msg>(RELAY, 'OOPS', { WebSocket: FakeSocket }))).toBe('no-room');
    expect(FakeSocket.made).toHaveLength(0);
  });

  it('says no-room when the relay does not know the code', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    latest().open().fromRelay({ type: '_sys', event: 'bye', code: 4004, reason: 'no such room' });
    expect(await reasonOf(promise)).toBe('no-room');
  });

  it('says full when the room is full (from the close code alone, too)', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    latest().open().drop(4001);
    expect(await reasonOf(promise)).toBe('full');
  });

  it('says offline when the relay cannot be reached', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    latest().drop(1006);
    expect(await reasonOf(promise)).toBe('offline');

    const broken: FetchLike = async () => {
      throw new TypeError('Failed to fetch');
    };
    expect(await reasonOf(hostGame<Msg>(RELAY, { WebSocket: FakeSocket, fetch: broken }))).toBe('offline');

    const angry: FetchLike = async () => ({ ok: false, json: async () => ({}) });
    expect(await reasonOf(hostGame<Msg>(RELAY, { WebSocket: FakeSocket, fetch: angry }))).toBe('offline');
  });

  it('says offline if the relay never answers', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    const result = reasonOf(promise);
    latest().open(); // connected, but no welcome ever comes
    await vi.advanceTimersByTimeAsync(10_000);
    expect(await result).toBe('offline');
    expect(latest().closedWith).toBe(1000);
  });
});

describe('playing', () => {
  it('goes connected when the partner arrives, and partner-left when they go', async () => {
    const { link, ws } = await hosted();
    const seen = statuses(link);
    ws.fromRelay(joined);
    ws.fromRelay(left);
    ws.fromRelay(joined);
    expect(seen).toEqual(['connected', 'partner-left', 'connected']);
  });

  it('sends game messages as JSON and passes the partner’s to the game', async () => {
    const { link, ws } = await hosted(true);
    const got: Msg[] = [];
    link.onMessage((m) => got.push(m));
    link.send({ type: 'ship', x: 12 });
    expect(ws.gameSent()).toEqual([{ type: 'ship', x: 12 }]);
    ws.fromRelay({ type: 'hello', n: 7 });
    expect(got).toEqual([{ type: 'hello', n: 7 }]);
  });

  it('never passes pings, pongs, keep-alives or relay messages to the game', async () => {
    const { link, ws } = await hosted(true);
    const got: Msg[] = [];
    link.onMessage((m) => got.push(m));
    ws.fromRelay({ type: '_ping', t: 5 });
    ws.fromRelay({ type: '_pong', t: 0 });
    ws.fromRelay(KEEPALIVE_PONG);
    ws.fromRelay(joined);
    ws.fromRelay({ type: '_something-new' });
    ws.fromRelay('not json at all');
    ws.fromRelay({ noType: true });
    expect(got).toEqual([]);
    // ...and the partner's ping was answered
    expect(ws.sent).toContain('{"type":"_pong","t":5}');
  });

  it('measures the round trip from pings', async () => {
    const { link, ws } = await hosted();
    ws.fromRelay(joined); // connected: a ping goes out straight away
    const ping = ws.sent.map((t) => JSON.parse(t)).find((m) => m.type === '_ping');
    expect(ping).toEqual({ type: '_ping', t: 0 });
    vi.advanceTimersByTime(120);
    ws.fromRelay({ type: '_pong', t: ping.t }); // the partner sends it back
    expect(link.rttMs).toBe(120);
  });

  it('sends the relay a keep-alive every 2 seconds', async () => {
    const { ws } = await hosted();
    await vi.advanceTimersByTimeAsync(6000);
    expect(ws.sent.filter((t) => t === KEEPALIVE_PING)).toHaveLength(3);
  });

  it('hangs up with a normal goodbye', async () => {
    const { link, ws } = await hosted(true);
    const seen = statuses(link);
    link.close();
    expect(seen).toEqual(['closed']);
    expect(ws.closedWith).toBe(1000);
    ws.fromRelay({ type: 'hello', n: 1 }); // anything late is ignored
    link.send({ type: 'hello', n: 2 });
    expect(ws.gameSent()).toEqual([]);
  });
});

describe('dropping out and coming back', () => {
  it('reconnects with its ticket, then sends what it queued', async () => {
    const { link, ws } = await hosted(true);
    const seen = statuses(link);
    ws.drop(1006);
    expect(link.status).toBe('reconnecting');

    link.send({ type: 'hello', n: 1 }); // queued while away
    link.send({ type: 'hello', n: 2 });
    await vi.advanceTimersByTimeAsync(250); // first retry
    const ws2 = latest();
    expect(ws2).not.toBe(ws);
    expect(ws2.url).toBe('ws://relay.test/rooms/BCD9?ticket=T1');

    ws2.open().fromRelay(welcome('host', true));
    expect(link.status).toBe('connected');
    expect(ws2.gameSent()).toEqual([
      { type: 'hello', n: 1 },
      { type: 'hello', n: 2 },
    ]);
    expect(seen).toEqual(['reconnecting', 'connected']);
  });

  it('comes back to partner-left if the partner went while we were away', async () => {
    const { link, ws } = await hosted(true);
    ws.drop();
    await vi.advanceTimersByTimeAsync(250);
    latest().open().fromRelay(welcome('host', false));
    expect(link.status).toBe('partner-left');
  });

  it('keeps trying with backoff, then gives up after 15 seconds', async () => {
    const { link, ws } = await hosted(true);
    const seen = statuses(link);
    ws.drop();
    // Every try fails straight away
    const tries = () => FakeSocket.made.length - 1;
    for (let t = 0; t < 15_000; t += 50) {
      const sock = latest();
      if (sock !== ws && sock.readyState === 0) sock.drop(1006);
      await vi.advanceTimersByTimeAsync(50);
    }
    expect(link.status).toBe('lost');
    expect(seen).toEqual(['reconnecting', 'lost']);
    // 250, 500, 1000, 2000, 3000, 3000, 3000... → a handful of tries, not hundreds
    expect(tries()).toBeGreaterThanOrEqual(5);
    expect(tries()).toBeLessThanOrEqual(8);
    const total = FakeSocket.made.length;
    await vi.advanceTimersByTimeAsync(30_000);
    expect(FakeSocket.made.length).toBe(total); // stopped trying
  });

  it('gives up when a try hangs, too', async () => {
    const { link, ws } = await hosted(true);
    ws.drop();
    await vi.advanceTimersByTimeAsync(15_000); // tries open but nothing ever answers
    expect(link.status).toBe('lost');
  });

  it('gives up at once if the seat is gone', async () => {
    const { link, ws } = await hosted(true);
    ws.drop();
    await vi.advanceTimersByTimeAsync(250);
    latest().open().fromRelay({ type: '_sys', event: 'bye', code: 4001, reason: 'room full' });
    expect(link.status).toBe('lost');
  });

  it('is lost if a newer connection took its seat', async () => {
    const { link, ws } = await hosted(true);
    ws.fromRelay({ type: '_sys', event: 'bye', code: 4000, reason: 'replaced' });
    expect(link.status).toBe('lost');
  });

  it('keeps at most 120 queued messages, dropping the oldest', async () => {
    const { link, ws } = await hosted(true);
    ws.drop();
    for (let n = 1; n <= 200; n++) link.send({ type: 'hello', n });
    await vi.advanceTimersByTimeAsync(250);
    const ws2 = latest().open();
    ws2.fromRelay(welcome('host', true));
    const sent = ws2.gameSent() as { n: number }[];
    expect(sent).toHaveLength(120);
    expect(sent[0]!.n).toBe(81);
    expect(sent[119]!.n).toBe(200);
  });

  it('notices a dead line (10 seconds of silence) and reconnects', async () => {
    const { link, ws } = await hosted(true);
    await vi.advanceTimersByTimeAsync(9000);
    ws.fromRelay(KEEPALIVE_PONG); // still alive at 9 s
    await vi.advanceTimersByTimeAsync(9000);
    expect(link.status).toBe('connected');
    await vi.advanceTimersByTimeAsync(4000); // silent since 9 s → dead by 20 s
    expect(link.status).toBe('reconnecting');
    expect(ws.closedWith).toBe(4100);
  });
});
