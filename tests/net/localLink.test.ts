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

describe('local (two-tab) link', () => {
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

  it('says full to a third tab', async () => {
    await hostLocal<Msg>('BCD9', options);
    await joinLocal<Msg>('BCD9', options);
    expect(await reasonOf(joinLocal<Msg>('BCD9', options))).toBe('full');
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

  it('keeps rooms with different codes apart', async () => {
    await hostLocal<Msg>('BCD9', options);
    const result = reasonOf(joinLocal<Msg>('BCDF', options));
    await vi.advanceTimersByTimeAsync(1000);
    expect(await result).toBe('no-room');
  });
});
