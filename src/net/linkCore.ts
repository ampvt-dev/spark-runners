/**
 * LINK CORE: the parts every kind of NetLink shares, so each kind only has to
 * say how to put text on its line.
 *
 * It looks after:
 *   - the listeners (onMessage, onStatus) and the status
 *   - pings: every 2 seconds we send the partner { type: '_ping', t: <time> }.
 *     They send it straight back as '_pong', and the time it took is the
 *     round trip (rttMs).
 *   - relay messages ('_sys'): welcome, partner-joined, partner-left, bye
 *   - keeping all of that away from the game: only real game messages are
 *     passed on
 *
 * A kind of link (relayLink.ts, localLink.ts, fakeLink.ts) extends this class
 * and fills in transmit() and hangUp().
 */
import { isFinished, type GameMessage, type LinkStatus, type NetLink, type Role } from './link';
import type { SysMessage } from './protocol';

/** How often we ping the partner, and how often tick() runs. */
export const PING_EVERY_MS = 2000;

/** How far each new round-trip measurement moves the average (a quarter of the way). */
const RTT_SMOOTHING = 0.25;

export abstract class LinkCore<M extends GameMessage> implements NetLink<M> {
  role: Role;
  readonly code: string;
  status: LinkStatus;
  rttMs = 0;

  private messageFns = new Set<(msg: M) => void>();
  private statusFns = new Set<(status: LinkStatus) => void>();
  private ticker: ReturnType<typeof setInterval> | null;
  /** Once a partner has been here, being alone means they left (not that they're late). */
  private hadPartner = false;

  constructor(role: Role, code: string, status: LinkStatus) {
    this.role = role;
    this.code = code;
    this.status = status;
    this.ticker = setInterval(() => this.tick(), PING_EVERY_MS);
  }

  // --- For the game ------------------------------------------------------------

  send(msg: M): void {
    if (typeof msg?.type !== 'string' || msg.type.startsWith('_')) {
      throw new Error(`A game message needs a "type" that doesn't start with "_" (got ${String(msg?.type)})`);
    }
    if (isFinished(this.status)) return;
    this.deliver(JSON.stringify(msg));
  }

  onMessage(fn: (msg: M) => void): () => void {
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
    if (msg.type === '_ping') {
      this.transmit(JSON.stringify({ type: '_pong', t: msg.t }));
    } else if (msg.type === '_pong') {
      if (typeof msg.t === 'number') this.measured(Date.now() - msg.t);
    } else if (msg.type === '_sys') {
      this.handleSys(msg as unknown as SysMessage);
    } else if (!msg.type.startsWith('_')) {
      for (const fn of [...this.messageFns]) safely(fn, msg as unknown as M);
    }
  }

  /** A relay message (or the same thing made up by a local or fake link). */
  protected handleSys(sys: SysMessage): void {
    switch (sys.event) {
      case 'welcome':
        this.role = sys.role;
        this.onWelcome(sys);
        if (sys.partner) this.partnerHere();
        else this.setStatus(this.hadPartner ? 'partner-left' : 'waiting');
        break;
      case 'partner-joined':
        this.partnerHere();
        break;
      case 'partner-left':
        this.setStatus('partner-left');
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
    for (const fn of [...this.statusFns]) safely(fn, status);
  }

  /** Ends the link for good: stops the timer, tells the listeners, forgets them. */
  protected finish(status: 'lost' | 'closed'): void {
    if (this.ticker !== null) clearInterval(this.ticker);
    this.ticker = null;
    this.setStatus(status);
    this.messageFns.clear();
    this.statusFns.clear();
  }

  private partnerHere(): void {
    this.hadPartner = true;
    this.setStatus('connected');
  }

  private tick(): void {
    if (this.status === 'connected') this.ping();
    this.onTick();
  }

  private ping(): void {
    this.transmit(JSON.stringify({ type: '_ping', t: Date.now() }));
  }

  /** Mixes a new round-trip time into the smoothed average. */
  private measured(sample: number): void {
    if (!(sample >= 0)) return; // clock went backwards or the pong was broken
    this.rttMs = this.rttMs === 0 ? sample : this.rttMs + (sample - this.rttMs) * RTT_SMOOTHING;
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
function safely<T>(fn: (value: T) => void, value: T): void {
  try {
    fn(value);
  } catch (err) {
    console.error('A co-op listener crashed:', err);
  }
}
