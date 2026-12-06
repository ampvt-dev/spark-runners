import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeLinkGroup, makeLinkPair } from '../../src/net/fakeLink';
import type { LinkStatus } from '../../src/net/link';

type Msg = { type: 'hello'; n: number } | { type: 'ship'; x: number };

/** Random numbers from a list, so jitter is the same every run. */
function scripted(values: number[]) {
  let i = 0;
  return () => values[i++ % values.length]!;
}

beforeEach(() => vi.useFakeTimers({ now: 0 })); // the clock starts at 0 ms
afterEach(() => vi.useRealTimers());

describe('fake link pair', () => {
  it('starts with both players connected', () => {
    const [host, guest] = makeLinkPair<Msg>();
    expect(host.role).toBe('host');
    expect(guest.role).toBe('guest');
    expect(host.status).toBe('connected');
    expect(guest.status).toBe('connected');
    expect(host.code).toBe(guest.code);
  });

  it('delivers messages in order, after the latency, even with jitter', () => {
    // The first two random numbers go to the pings sent on connecting. Then:
    // message 1 gets no extra (50 ms), message 2 the full extra (90 ms), and
    // message 3 none (50 ms), which would overtake message 2. The wire keeps the order.
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 50, jitterMs: 40, random: scripted([0, 0, 0, 1, 0]) });
    const got: number[] = [];
    guest.onMessage((msg) => {
      if (msg.type === 'hello') got.push(msg.n);
    });
    for (let n = 1; n <= 3; n++) host.send({ type: 'hello', n });
    vi.advanceTimersByTime(49);
    expect(got).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(got).toEqual([1]);
    vi.advanceTimersByTime(39);
    expect(got).toEqual([1]); // message 3 waits for message 2
    vi.advanceTimersByTime(1);
    expect(got).toEqual([1, 2, 3]);
  });

  it('works both ways', () => {
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 10 });
    const atHost: Msg[] = [];
    host.onMessage((msg) => atHost.push(msg));
    guest.send({ type: 'ship', x: 300 });
    vi.advanceTimersByTime(10);
    expect(atHost).toEqual([{ type: 'ship', x: 300 }]);
  });

  it('never passes pings, pongs or relay messages to the game', () => {
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 20 });
    const atHost: Msg[] = [];
    const atGuest: Msg[] = [];
    host.onMessage((msg) => atHost.push(msg));
    guest.onMessage((msg) => atGuest.push(msg));
    vi.advanceTimersByTime(10_000); // 5 rounds of pings each way
    expect(atHost).toEqual([]);
    expect(atGuest).toEqual([]);
    expect(host.rttMs).toBeGreaterThan(0); // ...but pings did happen
  });

  it('measures the round trip (rttMs)', () => {
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 40 });
    expect(host.rttMs).toBe(0); // not measured yet
    vi.advanceTimersByTime(80); // the first ping (sent on connecting) comes back
    expect(host.rttMs).toBe(80);
    expect(guest.rttMs).toBe(80);
  });

  it('smooths the round trip so one slow message does not make it jump', () => {
    // Every message takes 40 ms, except the pings sent at 2 seconds: 100 ms slower
    const slowAtTwoSeconds = () => (Date.now() === 2000 ? 1 : 0);
    const [host] = makeLinkPair<Msg>({ latencyMs: 40, jitterMs: 100, random: slowAtTwoSeconds });
    vi.advanceTimersByTime(100);
    expect(host.rttMs).toBe(80);
    vi.advanceTimersByTime(2100); // the slow round trip (180 ms) is in
    expect(host.rttMs).toBe(105); // moved only a quarter of the way from 80 towards 180
  });

  it('tells the other player when someone hangs up', () => {
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 30 });
    const hostStatuses: LinkStatus[] = [];
    host.onStatus((s) => hostStatuses.push(s));
    guest.close();
    expect(guest.status).toBe('closed');
    vi.advanceTimersByTime(30);
    expect(host.status).toBe('partner-left');
    expect(hostStatuses).toEqual(['partner-left']);
    expect(() => host.send({ type: 'hello', n: 1 })).not.toThrow(); // sending to nobody is fine
  });

  it('delivers messages sent just before hanging up, then partner-left', () => {
    const [host, guest] = makeLinkPair<Msg>({ latencyMs: 30 });
    const events: string[] = [];
    host.onMessage((msg) => events.push(msg.type));
    host.onStatus((s) => events.push(s));
    guest.send({ type: 'hello', n: 1 });
    guest.close();
    vi.advanceTimersByTime(30);
    expect(events).toEqual(['hello', 'partner-left']);
  });

  it('stops calling a listener after unsubscribing', () => {
    const [host, guest] = makeLinkPair<Msg>();
    const got: Msg[] = [];
    const stop = guest.onMessage((msg) => got.push(msg));
    host.send({ type: 'hello', n: 1 });
    vi.advanceTimersByTime(1);
    stop();
    host.send({ type: 'hello', n: 2 });
    vi.advanceTimersByTime(1);
    expect(got).toEqual([{ type: 'hello', n: 1 }]);
  });

  it('refuses game messages whose type starts with "_"', () => {
    const [host] = makeLinkPair<{ type: string }>();
    expect(() => host.send({ type: '_ping' })).toThrow();
  });

  it('keeps going when one listener crashes', () => {
    const [host, guest] = makeLinkPair<Msg>();
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const got: Msg[] = [];
    guest.onMessage(() => {
      throw new Error('oops');
    });
    guest.onMessage((msg) => got.push(msg));
    host.send({ type: 'hello', n: 1 });
    vi.advanceTimersByTime(1);
    expect(got).toHaveLength(1);
    quiet.mockRestore();
  });
});

describe('fake link group (up to four players)', () => {
  it('seats the host at 0 and the guests after, each knowing the others', () => {
    const links = makeLinkGroup<Msg>(4);
    expect(links.map((l) => l.seat)).toEqual([0, 1, 2, 3]);
    expect(links.map((l) => l.role)).toEqual(['host', 'guest', 'guest', 'guest']);
    expect(links[2]!.peers).toEqual([0, 1, 3]);
    expect(links.every((l) => l.status === 'connected')).toBe(true);
  });

  it('sends every message to everyone else, with the seat it came from', () => {
    const links = makeLinkGroup<Msg>(4, { latencyMs: 10 });
    const got: string[] = [];
    links.forEach((link) => link.onMessage((msg, from) => got.push(`${link.seat}<-${from}:${msg.type}`)));
    links[2]!.send({ type: 'ship', x: 1 });
    vi.advanceTimersByTime(10);
    expect(got.sort()).toEqual(['0<-2:ship', '1<-2:ship', '3<-2:ship']);
  });

  it('tells everyone which seat left, and stays connected while others remain', () => {
    const links = makeLinkGroup<Msg>(3, { latencyMs: 10 });
    const left: string[] = [];
    links.forEach((link) => link.onPeer((seat, here) => !here && left.push(`${link.seat} heard ${seat} left`)));
    links[1]!.close();
    vi.advanceTimersByTime(10);
    expect(left.sort()).toEqual(['0 heard 1 left', '2 heard 1 left']);
    expect(links[0]!.status).toBe('connected');
    expect(links[0]!.peers).toEqual([2]);
    links[2]!.close();
    vi.advanceTimersByTime(10);
    expect(links[0]!.status).toBe('partner-left'); // everyone else is gone
  });
});
