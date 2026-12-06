/**
 * LINK CORE: the parts every kind of NetLink shares, so each kind only has to
 * say how to put text on its line.
 *
 * It looks after:
 *   - the listeners (onMessage, onStatus, onPeer) and the status
 *   - who's in the room: our seat, and the other players' seats (`peers`)
 *   - signing every message we send with our seat (`_from`), so the others
 *     know who it came from. The relay passes it on without reading it.
 *   - pings: every 2 seconds we send everyone { type: '_ping', t: <time> }.
 *     Each player sends it straight back as '_pong', addressed to us (`to`),
 *     and the time it took is the round trip (rttMs)
 *   - relay messages ('_sys'): welcome, player-joined, player-left, bye
 *   - keeping all of that away from the game: only real game messages are
 *     passed on
 *
 * A kind of link (relayLink.ts, localLink.ts, fakeLink.ts) extends this class
 * and fills in transmit() and hangUp().
 */
import { isFinished, type GameMessage, type LinkStatus, type NetLink, type Role } from './link';
import { HOST_SEAT, type SysMessage } from './protocol';

/** How often we ping the others, and how often tick() runs. */
export const PING_EVERY_MS = 2000;

/** How far each new round-trip measurement moves the average (a quarter of the way). */
const RTT_SMOOTHING = 0.25;

export abstract class LinkCore<M extends GameMessage> implements NetLink<M> {
  role: Role;
  /** Our seat: 0 for the host, 1 to 3 for guests, -1 until we're welcomed. */
  seat: number;
  readonly code: string;
  status: LinkStatus;

  /** The other players' seats. */
  private here = new Set<number>();
  /** The round trip to each other player, by seat (smoothed). */
  private rtts = new Map<number, number>();
  private messageFns = new Set<(msg: M, from: number) => void>();
  private statusFns = new Set<(status: LinkStatus) => void>();
  private peerFns = new Set<(seat: number, here: boolean) => void>();
  private ticker: ReturnType<typeof setInterval> | null;
  /** Once someone has been here, being alone means they left (not that they're late). */
  private hadPartner = false;

  constructor(role: Role, code: string, status: LinkStatus) {
    this.role = role;
    this.seat = role === 'host' ? HOST_SEAT : -1;
    this.code = code;
    this.status = status;
    this.ticker = setInterval(() => this.tick(), PING_EVERY_MS);
  }

  // --- For the game ------------------------------------------------------------

  get peers(): readonly number[] {
    return [...this.here].sort((a, b) => a - b);
  }

  /** A guest's round trip to the host. The host's is to its slowest guest. */
  get rttMs(): number {
    if (this.seat !== HOST_SEAT) return this.rtts.get(HOST_SEAT) ?? 0;
    return Math.max(0, ...this.rtts.values());
  }

  send(msg: M): void {
    if (typeof msg?.type !== 'string' || msg.type.startsWith('_')) {
      throw new Error(`A game message needs a "type" that doesn't start with "_" (got ${String(msg?.type)})`);
    }
    if (isFinished(this.status)) return;
    this.deliver(this.signed(msg));
  }

  onMessage(fn: (msg: M, from: number) => void): () => void {
    this.messageFns.add(fn);
    return () => {
      this.messageFns.delete(fn);
    };
  }

  onStatus(fn: (status: LinkStatus) => void): () => void {
    this.statusFns.add(fn);
    return () => {
      this.statusFns.delete(fn);
    };
  }

  onPeer(fn: (seat: number, here: boolean) => void): () => void {
    this.peerFns.add(fn);
    return () => {
      this.peerFns.delete(fn);
    };
  }

  close(): void {
    if (isFinished(this.status)) return;
    this.hangUp();
    this.finish('closed');
  }

  // --- For each kind of link to fill in ----------------------------------------------

  /** Puts text on the line now. Returns false if the line isn't open. */
  protected abstract transmit(text: string): boolean;

  /** Closes the line. Called once, by close(). */
  protected abstract hangUp(): void;

  /** How a game message goes out. The relay link changes this to queue messages while reconnecting. */
  protected deliver(text: string): void {
    this.transmit(text);
  }

  /** Runs every PING_EVERY_MS, for keep-alives and heartbeats. */
  protected onTick(): void {}

  /** The relay welcomed us (the relay link keeps the ticket from it). */
  protected onWelcome(_sys: Extract<SysMessage, { event: 'welcome' }>): void {}

  /** The relay is about to close our connection, with this close code. */
  protected onBye(_code: number): void {}

  // --- Shared machinery ---------------------------------------------------------------

  /** Text arrived on the line. Link messages are handled here; game messages go to the game. */
  protected receive(text: string): void {
    const msg = parseMessage(text);
    if (!msg) return;
    // Who sent it. (An old two-seat relay's messages from the other player aren't signed.)
    const from = typeof msg._from === 'number' ? msg._from : this.onlyPartner();
    if (msg.type === '_ping') {
      this.transmit(this.signed({ type: '_pong', t: msg.t, to: from }));
    } else if (msg.type === '_pong') {
      const forUs = msg.to === undefined || msg.to === this.seat; // pongs to other players' pings aren't ours
      if (forUs && typeof msg.t === 'number') this.measured(from, Date.now() - msg.t);
    } else if (msg.type === '_sys') {
      this.handleSys(msg as unknown as SysMessage);
    } else if (!msg.type.startsWith('_')) {
      delete msg._from;
      for (const fn of [...this.messageFns]) safely(() => fn(msg as unknown as M, from));
    }
  }

  /** A relay message (or the same thing made up by a local or fake link). */
  protected handleSys(sys: SysMessage): void {
    switch (sys.event) {
      case 'welcome':
        this.role = sys.role;
        // An old two-seat relay doesn't send seats: the host is 0 and the guest is 1
        this.seat = sys.seat ?? (sys.role === 'host' ? HOST_SEAT : 1);
        this.onWelcome(sys);
        this.setPeers(sys.peers ?? (sys.partner ? [this.onlyPartner()] : []));
        break;
      case 'player-joined':
        this.peerHere(sys.seat);
        break;
      case 'player-left':
        this.peerGone(sys.seat);
        break;
      case 'partner-joined': // (an old two-seat relay)
        this.peerHere(this.onlyPartner());
        break;
      case 'partner-left': // (an old two-seat relay)
        this.peerGone(this.onlyPartner());
        break;
      case 'bye':
        this.onBye(sys.code);
        break;
    }
  }

  protected setStatus(status: LinkStatus): void {
    if (isFinished(this.status) || status === this.status) return;
    this.status = status;
    if (status === 'connected') this.ping(); // measure the round trip straight away
    for (const fn of [...this.statusFns]) safely(() => fn(status));
  }

  /** Ends the link for good: stops the timer, tells the listeners, forgets them. */
  protected finish(status: 'lost' | 'closed'): void {
    if (this.ticker !== null) clearInterval(this.ticker);
    this.ticker = null;
    this.setStatus(status);
    this.here.clear();
    this.messageFns.clear();
    this.statusFns.clear();
    this.peerFns.clear();
  }

  /** Someone sat down in that seat. */
  protected peerHere(seat: number): void {
    if (seat === this.seat || isFinished(this.status)) return;
    if (!this.here.has(seat)) {
      this.here.add(seat);
      this.tellPeer(seat, true);
      if (this.status === 'connected') this.ping(); // (otherwise setStatus pings)
    }
    this.statusFromPeers();
  }

  /** The player in that seat left. */
  protected peerGone(seat: number): void {
    if (isFinished(this.status)) return;
    if (this.here.delete(seat)) {
      this.rtts.delete(seat);
      this.tellPeer(seat, false);
    }
    this.statusFromPeers();
  }

  /** After a welcome: who's here now. Anyone who came or went while we were away is told about. */
  private setPeers(seats: number[]): void {
    for (const seat of [...this.here]) {
      if (!seats.includes(seat)) {
        this.here.delete(seat);
        this.tellPeer(seat, false);
      }
    }
    for (const seat of seats) {
      if (seat === this.seat || this.here.has(seat)) continue;
      this.here.add(seat);
      this.tellPeer(seat, true);
    }
    this.statusFromPeers();
  }

  /** Connected if anyone else is here; otherwise waiting (or, once someone has been, partner-left). */
  private statusFromPeers(): void {
    if (this.here.size > 0) {
      this.hadPartner = true;
      this.setStatus('connected');
    } else {
      this.setStatus(this.hadPartner ? 'partner-left' : 'waiting');
    }
  }

  private tellPeer(seat: number, here: boolean): void {
    for (const fn of [...this.peerFns]) safely(() => fn(seat, here));
  }

  /** The other seat, in a two-seat room (an old relay): the host is 0 and the guest is 1. */
  private onlyPartner(): number {
    return this.seat === HOST_SEAT ? 1 : HOST_SEAT;
  }

  /** A message as text, signed with our seat. */
  private signed(msg: object): string {
    return JSON.stringify({ ...msg, _from: this.seat });
  }

  private tick(): void {
    if (this.status === 'connected') this.ping();
    this.onTick();
  }

  private ping(): void {
    this.transmit(this.signed({ type: '_ping', t: Date.now() }));
  }

  /** Mixes a new round-trip time to one player into their smoothed average. */
  private measured(seat: number, sample: number): void {
    if (!(sample >= 0)) return; // clock went backwards or the pong was broken
    const old = this.rtts.get(seat) ?? 0;
    this.rtts.set(seat, old === 0 ? sample : old + (sample - old) * RTT_SMOOTHING);
  }
}

/** Reads text as a message: a JSON object with a string `type`. Anything else is null. */
function parseMessage(text: string): (GameMessage & Record<string, unknown>) | null {
  try {
    const value: unknown = JSON.parse(text);
    if (typeof value === 'object' && value !== null && typeof (value as GameMessage).type === 'string') {
      return value as GameMessage & Record<string, unknown>;
    }
  } catch {
    // Not JSON: ignore it
  }
  return null;
}

/** Calls a listener, so one crashing listener can't break the link for the others. */
function safely(fn: () => void): void {
  try {
    fn();
  } catch (err) {
    console.error('A co-op listener crashed:', err);
  }
}
