/**
 * FAKE LINK: NetLinks joined by a pretend wire, for unit tests.
 *
 *   vi.useFakeTimers();
 *   const [host, guest] = makeLinkPair<MyMessage>({ latencyMs: 50, jitterMs: 20 });
 *   guest.onMessage((msg, from) => got.push(msg));
 *   host.send({ type: 'hello' });
 *   vi.advanceTimersByTime(100);   // pretend 100 ms passed: the message has arrived
 *
 *   const [host, a, b, c] = makeLinkGroup<MyMessage>(4);   // a full room of four
 *
 * All the links start 'connected', in seats 0 (the host), 1, 2... A message
 * goes to everyone else and takes latencyMs to arrive, plus a random extra of
 * up to jitterMs, but messages from one player never overtake each other (a
 * real WebSocket keeps them in order too). Closing one link makes the others
 * hear that its seat left. Pings and round trips (rttMs) work like the real thing.
 *
 * Time is just setTimeout, so vitest's fake timers drive it. With real timers,
 * wait a little (even latencyMs 0 arrives on the next turn, not instantly).
 */
import { LinkCore } from './linkCore';
import { isFinished, type GameMessage, type NetLink } from './link';
import { HOST_SEAT } from './protocol';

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
  const [host, guest] = makeLinkGroup<M>(2, options);
  return [host!, guest!];
}

/** Makes `count` connected players: the host (seat 0) first, then the guests. */
export function makeLinkGroup<M extends GameMessage>(count: number, options: FakeLinkOptions = {}): NetLink<M>[] {
  const wire: Wire = {
    latencyMs: options.latencyMs ?? 0,
    jitterMs: options.jitterMs ?? 0,
    random: options.random ?? Math.random,
  };
  const code = options.code ?? 'TEST';
  const links = Array.from({ length: count }, (_, seat) => new FakeLink<M>(seat, code, wire));
  for (const link of links) link.connectTo(links.filter((other) => other !== link));
  return links;
}

interface Wire {
  latencyMs: number;
  jitterMs: number;
  random: () => number;
}

class FakeLink<M extends GameMessage> extends LinkCore<M> {
  private others: FakeLink<M>[] = [];
  /** When our last message arrives, so the next one can't arrive before it. */
  private lastArrival = 0;

  constructor(
    seat: number,
    code: string,
    private readonly wire: Wire,
  ) {
    super(seat === HOST_SEAT ? 'host' : 'guest', code, 'connecting');
    this.seat = seat;
  }

  connectTo(others: FakeLink<M>[]): void {
    this.others = others;
    this.handleSys({ type: '_sys', event: 'welcome', role: this.role, seat: this.seat, peers: others.map((o) => o.seat) });
  }

  /** Text from the other end of the wire. */
  arrive(text: string): void {
    if (!isFinished(this.status)) this.receive(text);
  }

  /** Someone hung up. */
  otherLeft(other: FakeLink<M>): void {
    this.others = this.others.filter((o) => o !== other);
    this.handleSys({ type: '_sys', event: 'player-left', seat: other.seat });
  }

  protected transmit(text: string): boolean {
    if (this.others.length === 0) return false;
    const to = [...this.others];
    this.later(() => {
      for (const other of to) other.arrive(text);
    });
    return true;
  }

  protected hangUp(): void {
    const to = this.others;
    this.others = [];
    this.later(() => {
      for (const other of to) other.otherLeft(this);
    });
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
