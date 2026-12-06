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
  /** Game messages the link sent (no pings or keep-alives), without the sender's seat. */
  gameSent(): unknown[] {
    return this.signedSent().map(({ _from, ...msg }) => msg);
  }
  /** Game messages the link sent, with the seat it signed them with (`_from`). */
  signedSent(): Record<string, unknown>[] {
    return this.sent.filter((t) => t !== KEEPALIVE_PING).map((t) => JSON.parse(t)).filter((m) => !m.type.startsWith('_'));
  }
}

const latest = () => FakeSocket.made[FakeSocket.made.length - 1]!;
/** The relay's welcome: our seat (0 = host), who's here already, and our ticket. */
const welcome = (seat: number, peers: number[], ticket = 'T1') => ({ type: '_sys', event: 'welcome', role: seat === 0 ? 'host' : 'guest', seat, peers, ticket });
const joined = (seat: number) => ({ type: '_sys', event: 'player-joined', seat });
const left = (seat: number) => ({ type: '_sys', event: 'player-left', seat });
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


/** Hosts a game and lets the relay welcome us (with these guests already here). */
async function hosted(peers: number[] = [], version?: number) {
  const fetch = roomMaker();
  const promise = hostGame<Msg>(RELAY, { WebSocket: FakeSocket, fetch, version });
  await vi.advanceTimersByTimeAsync(0); // let the POST finish
  const ws = latest().open();
  ws.fromRelay(welcome(0, peers));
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
  it('hosts: makes a room, connects to it, and waits for co-pilots', async () => {
    const { link, ws, fetch } = await hosted();
    expect(fetch.calls).toEqual(['POST http://relay.test/rooms']);
    expect(ws.url).toBe('ws://relay.test/rooms/BCD9');
    expect(link.code).toBe('BCD9');
    expect(link.role).toBe('host');
    expect(link.seat).toBe(0);
    expect(link.status).toBe('waiting');
  });

  it('tells the relay its game version', async () => {
    const { ws } = await hosted([], 3);
    expect(ws.url).toBe('ws://relay.test/rooms/BCD9?v=3');
  });

  it('uses wss:// for an https relay', async () => {
    const promise = joinGame<Msg>('https://relay.example.dev', 'BCD9', { WebSocket: FakeSocket });
    expect(latest().url).toBe('wss://relay.example.dev/rooms/BCD9');
    latest().open().fromRelay(welcome(1, [0]));
    expect((await promise).status).toBe('connected');
  });

  it('joins: cleans the code, takes the seat the relay gives, and knows who is here', async () => {
    const promise = joinGame<Msg>(RELAY, ' bc-d9 ', { WebSocket: FakeSocket });
    expect(latest().url).toBe('ws://relay.test/rooms/BCD9');
    latest().open().fromRelay(welcome(2, [0, 1]));
    const link = await promise;
    expect(link.role).toBe('guest');
    expect(link.seat).toBe(2);
    expect(link.peers).toEqual([0, 1]);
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

  it('says which game needs an update when the versions do not match', async () => {
    const mine = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket, version: 3 });
    expect(latest().url).toBe('ws://relay.test/rooms/BCD9?v=3');
    latest().open().fromRelay({ type: '_sys', event: 'bye', code: 4002, reason: 'update the game' });
    expect(await reasonOf(mine)).toBe('old-game');

    const theirs = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket, version: 3 });
    latest().open().drop(4003);
    expect(await reasonOf(theirs)).toBe('old-host');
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
  it('goes connected when someone arrives, and partner-left only when everyone has gone', async () => {
    const { link, ws } = await hosted();
    const seen = statuses(link);
    ws.fromRelay(joined(1));
    ws.fromRelay(joined(2));
    ws.fromRelay(left(1));
    expect(link.status).toBe('connected'); // seat 2 is still here
    ws.fromRelay(left(2));
    ws.fromRelay(joined(1));
    expect(seen).toEqual(['connected', 'partner-left', 'connected']);
  });

  it('tells the game who arrived and who left, by seat', async () => {
    const { link, ws } = await hosted([1]);
    const heard: [number, boolean][] = [];
    link.onPeer((seat, here) => heard.push([seat, here]));
    ws.fromRelay(joined(3));
    ws.fromRelay(joined(3)); // said twice: told once
    ws.fromRelay(left(1));
    expect(heard).toEqual([
      [3, true],
      [1, false],
    ]);
    expect(link.peers).toEqual([3]);
  });

  it('signs game messages with its seat, and passes others’ to the game with theirs', async () => {
    const { link, ws } = await hosted([1, 2]);
    const got: [Msg, number][] = [];
    link.onMessage((m, from) => got.push([m, from]));
    link.send({ type: 'ship', x: 12 });
    expect(ws.signedSent()).toEqual([{ type: 'ship', x: 12, _from: 0 }]);
    ws.fromRelay({ type: 'hello', n: 7, _from: 2 });
    ws.fromRelay({ type: 'hello', n: 8, _from: 1 });
    expect(got).toEqual([
      [{ type: 'hello', n: 7 }, 2],
      [{ type: 'hello', n: 8 }, 1],
    ]);
  });

  it('never passes pings, pongs, keep-alives or relay messages to the game', async () => {
    const { link, ws } = await hosted([1]);
    const got: Msg[] = [];
    link.onMessage((m) => got.push(m));
    ws.fromRelay({ type: '_ping', t: 5, _from: 1 });
    ws.fromRelay({ type: '_pong', t: 0, to: 0, _from: 1 });
    ws.fromRelay(KEEPALIVE_PONG);
    ws.fromRelay(joined(2));
    ws.fromRelay({ type: '_something-new' });
    ws.fromRelay('not json at all');
    ws.fromRelay({ noType: true });
    expect(got).toEqual([]);
    // ...and the ping was answered, addressed to whoever sent it
    expect(ws.sent).toContain('{"type":"_pong","t":5,"to":1,"_from":0}');
  });

  it("measures a guest's round trip to the host, ignoring pongs meant for others", async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    const ws = latest().open();
    ws.fromRelay(welcome(2, [0, 1])); // connected: a ping goes out straight away
    const link = await promise;
    const ping = ws.sent.map((t) => JSON.parse(t)).find((m) => m.type === '_ping');
    expect(ping).toEqual({ type: '_ping', t: 0, _from: 2 });
    vi.advanceTimersByTime(120);
    ws.fromRelay({ type: '_pong', t: 0, to: 1, _from: 0 }); // the host answering seat 1: not ours
    expect(link.rttMs).toBe(0);
    ws.fromRelay({ type: '_pong', t: 50, to: 2, _from: 1 }); // another guest answering us
    expect(link.rttMs).toBe(0); // (a guest's round trip is to the host)
    ws.fromRelay({ type: '_pong', t: ping.t, to: 2, _from: 0 }); // the host answering us
    expect(link.rttMs).toBe(120);
  });

  it("gives the host its slowest guest's round trip", async () => {
    const { link, ws } = await hosted([1, 2]);
    vi.advanceTimersByTime(200);
    ws.fromRelay({ type: '_pong', t: 100, to: 0, _from: 1 });
    ws.fromRelay({ type: '_pong', t: 20, to: 0, _from: 2 });
    expect(link.rttMs).toBe(180);
    ws.fromRelay(left(2)); // the slow one left
    expect(link.rttMs).toBe(100);
  });

  it('sends the relay a keep-alive every 2 seconds', async () => {
    const { ws } = await hosted();
    await vi.advanceTimersByTimeAsync(6000);
    expect(ws.sent.filter((t) => t === KEEPALIVE_PING)).toHaveLength(3);
  });

  it('hangs up with a normal goodbye', async () => {
    const { link, ws } = await hosted([1]);
    const seen = statuses(link);
    link.close();
    expect(seen).toEqual(['closed']);
    expect(ws.closedWith).toBe(1000);
    ws.fromRelay({ type: 'hello', n: 1, _from: 1 }); // anything late is ignored
    link.send({ type: 'hello', n: 2 });
    expect(ws.gameSent()).toEqual([]);
  });
});

describe('dropping out and coming back', () => {
  it('reconnects with its version and ticket, then sends what it queued', async () => {
    const { link, ws } = await hosted([1], 3);
    const seen = statuses(link);
    ws.drop(1006);
    expect(link.status).toBe('reconnecting');

    link.send({ type: 'hello', n: 1 }); // queued while away
    link.send({ type: 'hello', n: 2 });
    await vi.advanceTimersByTimeAsync(250); // first retry
    const ws2 = latest();
    expect(ws2).not.toBe(ws);
    expect(ws2.url).toBe('ws://relay.test/rooms/BCD9?v=3&ticket=T1');

    ws2.open().fromRelay(welcome(0, [1]));
    expect(link.status).toBe('connected');
    expect(ws2.gameSent()).toEqual([
      { type: 'hello', n: 1 },
      { type: 'hello', n: 2 },
    ]);
    expect(seen).toEqual(['reconnecting', 'connected']);
  });

  it('hears who came and went while it was away', async () => {
    const { link, ws } = await hosted([1, 2]);
    const heard: [number, boolean][] = [];
    link.onPeer((seat, here) => heard.push([seat, here]));
    ws.drop();
    await vi.advanceTimersByTimeAsync(250);
    latest().open().fromRelay(welcome(0, [2, 3]));
    expect(heard).toEqual([
      [1, false],
      [3, true],
    ]);
    expect(link.peers).toEqual([2, 3]);
  });

  it('comes back to partner-left if everyone went while we were away', async () => {
    const { link, ws } = await hosted([1]);
    ws.drop();
    await vi.advanceTimersByTimeAsync(250);
    latest().open().fromRelay(welcome(0, []));
    expect(link.status).toBe('partner-left');
  });

  it('keeps trying with backoff, then gives up after 15 seconds', async () => {
    const { link, ws } = await hosted([1]);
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
    const { link, ws } = await hosted([1]);
    ws.drop();
    await vi.advanceTimersByTimeAsync(15_000); // tries open but nothing ever answers
    expect(link.status).toBe('lost');
  });

  it('gives up at once if the seat is gone', async () => {
    const { link, ws } = await hosted([1]);
    ws.drop();
    await vi.advanceTimersByTimeAsync(250);
    latest().open().fromRelay({ type: '_sys', event: 'bye', code: 4001, reason: 'room full' });
    expect(link.status).toBe('lost');
  });

  it('is lost if a newer connection took its seat', async () => {
    const { link, ws } = await hosted([1]);
    ws.fromRelay({ type: '_sys', event: 'bye', code: 4000, reason: 'replaced' });
    expect(link.status).toBe('lost');
  });

  it('keeps at most 120 queued messages, dropping the oldest', async () => {
    const { link, ws } = await hosted([1]);
    ws.drop();
    for (let n = 1; n <= 200; n++) link.send({ type: 'hello', n });
    await vi.advanceTimersByTimeAsync(250);
    const ws2 = latest().open();
    ws2.fromRelay(welcome(0, [1]));
    const sent = ws2.gameSent() as { n: number }[];
    expect(sent).toHaveLength(120);
    expect(sent[0]!.n).toBe(81);
    expect(sent[119]!.n).toBe(200);
  });

  it('notices a dead line (10 seconds of silence) and reconnects', async () => {
    const { link, ws } = await hosted([1]);
    await vi.advanceTimersByTimeAsync(9000);
    ws.fromRelay(KEEPALIVE_PONG); // still alive at 9 s
    await vi.advanceTimersByTimeAsync(9000);
    expect(link.status).toBe('connected');
    await vi.advanceTimersByTimeAsync(4000); // silent since 9 s → dead by 20 s
    expect(link.status).toBe('reconnecting');
    expect(ws.closedWith).toBe(4100);
  });
});

/**
 * Until the new relay is deployed, the game may meet the old two-seat relay.
 * It sends `partner` instead of seats, and partner-joined / partner-left, and
 * doesn't sign messages. Two players must still work.
 */
describe('an old two-seat relay', () => {
  const oldWelcome = (role: 'host' | 'guest', partner: boolean) => ({ type: '_sys', event: 'welcome', role, partner, ticket: 'T1' });

  it('seats the host at 0 and the guest at 1', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    latest().open().fromRelay(oldWelcome('guest', true));
    const link = await promise;
    expect(link.seat).toBe(1);
    expect(link.peers).toEqual([0]);
    expect(link.status).toBe('connected');
  });

  it('understands partner-joined and partner-left', async () => {
    const fetch = roomMaker();
    const promise = hostGame<Msg>(RELAY, { WebSocket: FakeSocket, fetch });
    await vi.advanceTimersByTimeAsync(0);
    const ws = latest().open();
    ws.fromRelay(oldWelcome('host', false));
    const link = await promise;
    const heard: [number, boolean][] = [];
    link.onPeer((seat, here) => heard.push([seat, here]));
    ws.fromRelay({ type: '_sys', event: 'partner-joined' });
    ws.fromRelay({ type: '_sys', event: 'partner-left' });
    expect(heard).toEqual([
      [1, true],
      [1, false],
    ]);
    expect(link.status).toBe('partner-left');
  });

  it('treats unsigned messages as coming from the other player', async () => {
    const promise = joinGame<Msg>(RELAY, 'BCD9', { WebSocket: FakeSocket });
    const ws = latest().open();
    ws.fromRelay(oldWelcome('guest', true));
    const link = await promise;
    const got: [Msg, number][] = [];
    link.onMessage((m, from) => got.push([m, from]));
    ws.fromRelay({ type: 'hello', n: 1 });
    expect(got).toEqual([[{ type: 'hello', n: 1 }, 0]]);
  });
});
