/**
 * FAKE LINK: two NetLinks joined by a pretend wire, for unit tests.
 *
 *   vi.useFakeTimers();
 *   const [host, guest] = makeLinkPair<MyMessage>({ latencyMs: 50, jitterMs: 20 });
 *   guest.onMessage((msg) => got.push(msg));
 *   host.send({ type: 'hello' });
 *   vi.advanceTimersByTime(100);   // pretend 100 ms passed: the message has arrived
 *
 * Both links start 'connected'. A message takes latencyMs to arrive, plus a
 * random extra of up to jitterMs, but messages never overtake each other
 * (a real WebSocket keeps them in order too). Closing one link makes the
 * other say 'partner-left'. Pings and round trips (rttMs) work like the real thing.
 *
 * Time is just setTimeout, so vitest's fake timers drive it. With real timers,
 * wait a little (even latencyMs 0 arrives on the next turn, not instantly).
 */
import { LinkCore } from './linkCore';
import { isFinished, type GameMessage, type NetLink, type Role } from './link';

export interface FakeLinkOptions {
  /** How long every message takes to arrive. Default 0. */
  latencyMs?: number;
  /** Up to this much extra, picked at random for each message. Default 0. */
  jitterMs?: number;
  /** The random number maker (0 to 1), so tests can be predictable. Default Math.random. */
  random?: () => number;
  /** The pretend room code. Default "TEST". */
  code?: string;
}

/** Makes a connected host and guest: [host, guest]. */
export function makeLinkPair<M extends GameMessage>(options: FakeLinkOptions = {}): [NetLink<M>, NetLink<M>] {
  const wire: Wire = {
    latencyMs: options.latencyMs ?? 0,
    jitterMs: options.jitterMs ?? 0,
    random: options.random ?? Math.random,
  };
  const code = options.code ?? 'TEST';
  const host = new FakeLink<M>('host', code, wire);
  const guest = new FakeLink<M>('guest', code, wire);
  host.connectTo(guest);
  guest.connectTo(host);
  return [host, guest];
}

interface Wire {
  latencyMs: number;
  jitterMs: number;
  random: () => number;
}

class FakeLink<M extends GameMessage> extends LinkCore<M> {
  private peer: FakeLink<M> | null = null;
  /** When our last message arrives, so the next one can't arrive before it. */
  private lastArrival = 0;

  constructor(
    role: Role,
    code: string,
    private readonly wire: Wire,
  ) {
    super(role, code, 'connecting');
  }

  connectTo(peer: FakeLink<M>): void {
    this.peer = peer;
    this.handleSys({ type: '_sys', event: 'welcome', role: this.role, partner: true });
  }

  /** Text from the other end of the wire. */
  arrive(text: string): void {
    if (!isFinished(this.status)) this.receive(text);
  }

  /** The other end hung up. */
  peerLeft(): void {
    this.peer = null;
    this.handleSys({ type: '_sys', event: 'partner-left' });
  }

  protected transmit(text: string): boolean {
    const peer = this.peer;
    if (!peer) return false;
    this.later(() => peer.arrive(text));
    return true;
  }

  protected hangUp(): void {
    const peer = this.peer;
    this.peer = null;
    if (peer) this.later(() => peer.peerLeft());
  }

  /** Runs `fn` after the wire's delay, never before something sent earlier. */
  private later(fn: () => void): void {
    const now = Date.now();
    const delay = this.wire.latencyMs + this.wire.random() * this.wire.jitterMs;
    const arrival = Math.max(now + delay, this.lastArrival);
    this.lastArrival = arrival;
    setTimeout(fn, arrival - now);
  }
}
