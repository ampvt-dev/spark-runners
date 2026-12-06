import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { JoinError } from '../../src/net/link';
import { hostLocal, joinLocal, type ChannelLike } from '../../src/net/localLink';

type Msg = { type: 'hello'; n: number };

/**
 * A pretend BroadcastChannel: every channel with the same name hears the
 * others' posts (not its own), a moment later, like the real one.
 * `muted` makes a channel go silent, like a frozen or closed tab.
 */
class FakeChannel implements ChannelLike {
  static made: FakeChannel[] = [];
  onmessage: ((event: { data: unknown }) => void) | null = null;
  muted = false;
  private open = true;

  constructor(readonly name: string) {
    FakeChannel.made.push(this);
  }
  postMessage(data: unknown): void {
    if (!this.open) throw new Error('closed');
    if (this.muted) return;
    const copy = structuredClone(data);
    for (const other of FakeChannel.made) {
      if (other !== this && other.open && other.name === this.name) queueMicrotask(() => other.onmessage?.({ data: copy }));
    }
  }
  close(): void {
    this.open = false;
  }
}

const options = { BroadcastChannel: FakeChannel };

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
  FakeChannel.made = [];
});
afterEach(() => vi.useRealTimers());

describe('local (tab-to-tab) link', () => {
  it('lets a second tab join the first, and messages flow both ways', async () => {
    const host = await hostLocal<Msg>('k7qd', options);
    expect(host.code).toBe('K7QD');
    expect(host.status).toBe('waiting');
    const guest = await joinLocal<Msg>('K7QD', options);
    expect(guest.role).toBe('guest');
    expect(guest.status).toBe('connected');
    expect(host.status).toBe('connected');

    const atHost: Msg[] = [];
    const atGuest: Msg[] = [];
    host.onMessage((m) => atHost.push(m));
    guest.onMessage((m) => atGuest.push(m));
    host.send({ type: 'hello', n: 1 });
    guest.send({ type: 'hello', n: 2 });
    await vi.advanceTimersByTimeAsync(5000); // pings flow too, but never reach the game
    expect(atGuest).toEqual([{ type: 'hello', n: 1 }]);
    expect(atHost).toEqual([{ type: 'hello', n: 2 }]);
  });

  it('makes up a code when the host does not give one', async () => {
    const host = await hostLocal<Msg>(undefined, options);
    expect(host.code).toMatch(/^[BCDFGHJKMNPQRSTVWXZ2-9]{4}$/);
  });

  it('says no-room when nobody is hosting that code', async () => {
    const result = reasonOf(joinLocal<Msg>('BCD9', options));
    await vi.advanceTimersByTimeAsync(1000);
    expect(await result).toBe('no-room');
  });

  it('seats up to four tabs, and says full to a fifth', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    const a = await joinLocal<Msg>('BCD9', options);
    const b = await joinLocal<Msg>('BCD9', options);
    const c = await joinLocal<Msg>('BCD9', options);
    expect([host.seat, a.seat, b.seat, c.seat]).toEqual([0, 1, 2, 3]);
    expect(await reasonOf(joinLocal<Msg>('BCD9', options))).toBe('full');
    await vi.advanceTimersByTimeAsync(0);
    expect(host.peers).toEqual([1, 2, 3]);
    expect(a.peers).toEqual([0, 2, 3]); // a heard about b and c arriving after it
    expect(c.peers).toEqual([0, 1, 2]); // c was told who was already here
  });

  it('sends every message to everyone else, with the seat it came from', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    const a = await joinLocal<Msg>('BCD9', options);
    const b = await joinLocal<Msg>('BCD9', options);
    const got: Record<string, [Msg, number][]> = { host: [], a: [], b: [] };
    host.onMessage((m, from) => got.host!.push([m, from]));
    a.onMessage((m, from) => got.a!.push([m, from]));
    b.onMessage((m, from) => got.b!.push([m, from]));
    b.send({ type: 'hello', n: 2 });
    await vi.advanceTimersByTimeAsync(0);
    expect(got.host).toEqual([[{ type: 'hello', n: 2 }, 2]]);
    expect(got.a).toEqual([[{ type: 'hello', n: 2 }, 2]]);
    expect(got.b).toEqual([]); // not back to yourself
  });

  it('tells everyone when a guest leaves, and gives the seat to the next tab', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    const a = await joinLocal<Msg>('BCD9', options);
    const b = await joinLocal<Msg>('BCD9', options);
    const heard: [number, boolean][] = [];
    b.onPeer((seat, here) => heard.push([seat, here]));
    a.close();
    await vi.advanceTimersByTimeAsync(0);
    expect(host.peers).toEqual([2]);
    expect(b.peers).toEqual([0]);
    expect(heard).toEqual([[1, false]]);
    expect(b.status).toBe('connected'); // the host is still here
    const d = await joinLocal<Msg>('BCD9', options);
    expect(d.seat).toBe(1);
  });

  it('tells the guests when the host leaves', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    const a = await joinLocal<Msg>('BCD9', options);
    const heard: [number, boolean][] = [];
    a.onPeer((seat, here) => heard.push([seat, here]));
    host.close();
    await vi.advanceTimersByTimeAsync(0);
    expect(heard).toEqual([[0, false]]);
    expect(a.status).toBe('partner-left');
  });

  it('turns away a tab whose game is a different version', async () => {
    await hostLocal<Msg>('BCD9', { ...options, version: 3 });
    expect(await reasonOf(joinLocal<Msg>('BCD9', { ...options, version: 2 }))).toBe('old-game');
    expect(await reasonOf(joinLocal<Msg>('BCD9', options))).toBe('old-game'); // too old to say
    expect(await reasonOf(joinLocal<Msg>('BCD9', { ...options, version: 4 }))).toBe('old-host');
    expect(await reasonOf(joinLocal<Msg>('BCD9', { ...options, version: 3 }))).toBe('resolved');
  });

  it('tells the host straight away when the guest hangs up, and frees the seat', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    const guest = await joinLocal<Msg>('BCD9', options);
    guest.close();
    await vi.advanceTimersByTimeAsync(0);
    expect(host.status).toBe('partner-left');
    const again = await joinLocal<Msg>('BCD9', options);
    expect(again.status).toBe('connected');
    expect(host.status).toBe('connected');
  });

  it('notices a tab that vanished without saying goodbye (heartbeat)', async () => {
    const host = await hostLocal<Msg>('BCD9', options);
    await joinLocal<Msg>('BCD9', options);
    FakeChannel.made[1]!.muted = true; // the guest's tab freezes
    await vi.advanceTimersByTimeAsync(4000);
    expect(host.status).toBe('connected'); // a little silence is fine
    await vi.advanceTimersByTimeAsync(4000);
    expect(host.status).toBe('partner-left');
  });

  it('tells the other guests about a guest that went silent', async () => {
    await hostLocal<Msg>('BCD9', options);
    await joinLocal<Msg>('BCD9', options);
    const b = await joinLocal<Msg>('BCD9', options);
    FakeChannel.made[1]!.muted = true; // the first guest's tab freezes
    await vi.advanceTimersByTimeAsync(8000);
    expect(b.peers).toEqual([0]);
    expect(b.status).toBe('connected');
  });

  it('keeps rooms with different codes apart', async () => {
    await hostLocal<Msg>('BCD9', options);
    const result = reasonOf(joinLocal<Msg>('BCDF', options));
    await vi.advanceTimersByTimeAsync(1000);
    expect(await result).toBe('no-room');
  });
});
