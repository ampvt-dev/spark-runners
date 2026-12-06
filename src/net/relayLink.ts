/**
 * RELAY LINK: a NetLink over the internet, through our Cloudflare relay (relay/).
 *
 *   const link = await hostGame(RELAY_URL);          // makes a room: show link.code to your friend
 *   const link = await joinGame(RELAY_URL, 'K7QD');  // joins a friend's room
 *
 * If it doesn't work, the promise rejects with a JoinError whose `reason` is
 * 'no-room', 'full', 'old-game', 'old-host' or 'offline' (see link.ts).
 *
 * Pass `version` (the game's co-op version) and the link tells the relay
 * (`?v=3`). The relay turns away games that are too old, or a different
 * version from the host's, so mismatched games never meet.
 *
 * When the promise resolves, the link is 'waiting' (host, friends not here yet)
 * or 'connected'. Listen with onStatus and onPeer for what happens next.
 *
 * Dropping out mid-game: iPads lose Wi-Fi for a moment, or the app goes to the
 * background. Then the link says 'reconnecting' and quietly tries to get back
 * into the same seat (showing the relay the "ticket" it gave us), for up to
 * 15 seconds. After that it says 'lost'. Messages sent while reconnecting wait
 * in a queue and go out once we're back.
 *
 * Noticing a dead line: a connection can die without telling anyone. So every
 * 2 seconds we send the relay a tiny keep-alive, which it answers. If we hear
 * nothing at all for 10 seconds, we treat the line as dropped and reconnect.
 */
import { LinkCore } from './linkCore';
import { JoinError, isFinished, type GameMessage, type JoinFailure, type NetLink } from './link';
import { CLOSE, KEEPALIVE_PING, KEEPALIVE_PONG, MAX_MESSAGE_CHARS, type SysMessage } from './protocol';
import { cleanRoomCode, isRoomCode } from './roomCode';

/** The parts of a browser WebSocket we use. Tests pass in a pretend one. */
export interface SocketLike {
  readonly readyState: number;
  onmessage: ((event: { data: unknown }) => void) | null;
  onclose: ((event: { code: number }) => void) | null;
  send(text: string): void;
  close(code?: number, reason?: string): void;
}
export type SocketMaker = new (url: string) => SocketLike;

/** The parts of fetch() we use. Tests pass in a pretend one. */
export type FetchLike = (
  url: string,
  init: { method: string; signal?: AbortSignal },
) => Promise<{ ok: boolean; json(): Promise<unknown> }>;

/** Swap in pretend networking (for tests). The real browser ones are used otherwise. */
export interface RelayOptions {
  WebSocket?: SocketMaker;
  fetch?: FetchLike;
  /** The game's co-op version, sent to the relay as `?v=`. */
  version?: number;
}

/** How long to wait for the relay when making or joining a room. */
const JOIN_TIMEOUT_MS = 10_000;
/** How long to keep trying to reconnect before giving up ('lost'). */
const GIVE_UP_MS = 15_000;
/** Waits between reconnect tries: quick at first, then slower. */
const RETRY_DELAYS_MS = [250, 500, 1000, 2000, 3000];
/** A reconnect try that hasn't been welcomed after this long is probably stuck. */
const ATTEMPT_TIMEOUT_MS = 4000;
/** Hearing nothing for this long means the line is dead. */
const SILENCE_LIMIT_MS = 10_000;
/** The most messages kept while reconnecting. When it's full, the oldest are dropped. */
const MAX_QUEUE = 120;
/** Our close code for "this line looks dead, I'm reconnecting" (so the relay keeps our seat). */
const CLOSE_RECONNECTING = 4100;
/** WebSocket.readyState when it can send. */
const OPEN = 1;

type Timer = ReturnType<typeof setTimeout>;

/** Makes a room on the relay and joins it as the host. */
export async function hostGame<M extends GameMessage>(relayUrl: string, options: RelayOptions = {}): Promise<NetLink<M>> {
  const code = await createRoom(relayUrl, options.fetch ?? ((url, init) => fetch(url, init)));
  return connect<M>(relayUrl, code, options);
}

/** Joins a friend's room by its code. Capitals, spaces and dashes don't matter. */
export function joinGame<M extends GameMessage>(relayUrl: string, code: string, options: RelayOptions = {}): Promise<NetLink<M>> {
  const clean = cleanRoomCode(code);
  if (!isRoomCode(clean)) return Promise.reject(new JoinError('no-room'));
  return connect<M>(relayUrl, clean, options);
}

/** POST /rooms → { code }. Anything going wrong counts as 'offline'. */
async function createRoom(relayUrl: string, doFetch: FetchLike): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), JOIN_TIMEOUT_MS);
  try {
    const res = await doFetch(`${httpBase(relayUrl)}/rooms`, { method: 'POST', signal: controller.signal });
    const body = res.ok ? ((await res.json()) as { code?: unknown } | null) : null;
    if (typeof body?.code === 'string' && isRoomCode(body.code)) return body.code;
  } catch {
    // No internet, relay down, or a strange answer: all 'offline' below
  } finally {
    clearTimeout(timer);
  }
  throw new JoinError('offline');
}

/** Opens the link, and settles the promise once the relay welcomes us (or says no). */
function connect<M extends GameMessage>(relayUrl: string, code: string, options: RelayOptions): Promise<NetLink<M>> {
  const Socket = options.WebSocket ?? (globalThis.WebSocket as unknown as SocketMaker);
  return new Promise((resolve, reject) => {
    const link: RelayLink<M> = new RelayLink<M>(socketUrl(relayUrl, code), code, Socket, options.version ?? null, (failure) => {
      if (failure) reject(new JoinError(failure));
      else resolve(link);
    });
  });
}

class RelayLink<M extends GameMessage> extends LinkCore<M> {
  private socket: SocketLike | null = null;
  /** Shown to the relay when reconnecting, to get our seat back. */
  private ticket: string | null = null;
  private queue: string[] = [];
  /** Has the relay welcomed us yet? Before that, a failure means "couldn't join". */
  private welcomed = false;
  private lastHeard = 0;
  private attemptStarted = 0;
  private retries = 0;
  private joinTimer: Timer | null = null;
  private retryTimer: Timer | null = null;
  private giveUpTimer: Timer | null = null;

  constructor(
    private readonly url: string,
    code: string,
    private readonly Socket: SocketMaker,
    /** The game's co-op version, for the relay (null: don't send one). */
    private readonly version: number | null,
    /** Tells connect() how joining went: null = welcomed, otherwise why not. */
    private settle: ((failure: JoinFailure | null) => void) | null,
  ) {
    super('host', code, 'connecting'); // the real role comes in the welcome
    this.joinTimer = setTimeout(() => this.failJoin('offline'), JOIN_TIMEOUT_MS);
    this.openSocket();
  }

  // --- Sending ---------------------------------------------------------------------

  protected transmit(text: string): boolean {
    const ws = this.socket;
    if (!ws || ws.readyState !== OPEN) return false;
    try {
      ws.send(text);
      return true;
    } catch {
      return false;
    }
  }

  /** Game messages: sent now, or queued if we're between connections. */
  protected deliver(text: string): void {
    if (text.length > MAX_MESSAGE_CHARS) {
      console.warn(`Co-op message too big for the relay (${text.length} characters, max ${MAX_MESSAGE_CHARS}). Not sent.`);
      return;
    }
    const between = this.status === 'connecting' || this.status === 'reconnecting';
    if (between || !this.transmit(text)) {
      this.queue.push(text);
      if (this.queue.length > MAX_QUEUE) this.queue.shift();
    }
  }

  // --- Relay messages ------------------------------------------------------------------

  protected onWelcome(sys: Extract<SysMessage, { event: 'welcome' }>): void {
    if (sys.ticket) this.ticket = sys.ticket;
    this.stopTimers();
    // Send what piled up while we were away
    for (const text of this.queue.splice(0)) this.transmit(text);
    if (!this.welcomed) {
      this.welcomed = true;
      this.settle?.(null);
      this.settle = null;
    }
  }

  /** The relay is closing us on purpose. Act now instead of waiting for the close. */
  protected onBye(code: number): void {
    this.dropSocket(CLOSE.LEAVING);
    this.socketEnded(code);
  }

  // --- Connecting and reconnecting ------------------------------------------------------

  private openSocket(): void {
    // Our version (so the relay can turn away mismatched games), and our ticket when coming back
    const params: string[] = [];
    if (this.version !== null) params.push(`v=${this.version}`);
    if (this.ticket) params.push(`ticket=${encodeURIComponent(this.ticket)}`);
    const url = params.length > 0 ? `${this.url}?${params.join('&')}` : this.url;
    let ws: SocketLike;
    try {
      ws = new this.Socket(url);
    } catch {
      this.socketEnded(0); // no WebSocket at all, or a bad address
      return;
    }
    this.socket = ws;
    this.attemptStarted = this.lastHeard = Date.now();
    ws.onmessage = (event) => {
      if (ws !== this.socket || typeof event.data !== 'string') return;
      this.lastHeard = Date.now();
      if (event.data !== KEEPALIVE_PONG) this.receive(event.data);
    };
    ws.onclose = (event) => {
      if (ws !== this.socket) return;
      this.socket = null;
      this.socketEnded(event.code);
    };
  }

  /** The connection ended (closed, refused, or we gave up on it). Decide what's next. */
  private socketEnded(code: number): void {
    if (isFinished(this.status)) return;
    if (!this.welcomed) return this.failJoin(failureFor(code));
    // Our seat is gone (room expired, someone else took it): no point retrying
    const seatGone = [CLOSE.FULL, CLOSE.NO_ROOM, CLOSE.REPLACED, CLOSE.OLD_GAME, CLOSE.OLD_HOST] as number[];
    if (seatGone.includes(code)) return this.lose();
    if (this.status === 'reconnecting') return this.scheduleRetry();
    this.setStatus('reconnecting');
    this.retries = 0;
    this.giveUpTimer = setTimeout(() => this.lose(), GIVE_UP_MS);
    this.scheduleRetry();
  }

  private scheduleRetry(): void {
    const delay = RETRY_DELAYS_MS[Math.min(this.retries, RETRY_DELAYS_MS.length - 1)]!;
    this.retries++;
    if (this.retryTimer !== null) clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      this.openSocket();
    }, delay);
  }

  /** Every 2 seconds: keep-alives, and checks for dead or stuck connections. */
  protected onTick(): void {
    const now = Date.now();
    if (this.status === 'reconnecting') {
      if (this.socket && now - this.attemptStarted > ATTEMPT_TIMEOUT_MS) {
        this.dropSocket(CLOSE_RECONNECTING);
        this.scheduleRetry();
      }
      return;
    }
    if (!this.welcomed || !this.socket || isFinished(this.status)) return;
    if (now - this.lastHeard > SILENCE_LIMIT_MS) {
      this.dropSocket(CLOSE_RECONNECTING);
      this.socketEnded(CLOSE_RECONNECTING);
      return;
    }
    this.transmit(KEEPALIVE_PING);
  }

  // --- Endings ------------------------------------------------------------------------

  protected hangUp(): void {
    this.stopTimers();
    this.dropSocket(CLOSE.LEAVING);
    this.queue = [];
  }

  /** Couldn't get back in. */
  private lose(): void {
    this.stopTimers();
    this.dropSocket(CLOSE.LEAVING);
    this.queue = [];
    this.finish('lost');
  }

  /** Couldn't join in the first place: reject the promise. */
  private failJoin(reason: JoinFailure): void {
    this.stopTimers();
    this.dropSocket(CLOSE.LEAVING);
    this.settle?.(reason);
    this.settle = null;
    this.finish('closed');
  }

  /** Stops listening to the current socket and closes it. */
  private dropSocket(code: number): void {
    const ws = this.socket;
    this.socket = null;
    if (!ws) return;
    ws.onmessage = null;
    ws.onclose = null;
    try {
      ws.close(code);
    } catch {
      // Already closed
    }
  }

  private stopTimers(): void {
    for (const timer of [this.joinTimer, this.retryTimer, this.giveUpTimer]) if (timer !== null) clearTimeout(timer);
    this.joinTimer = this.retryTimer = this.giveUpTimer = null;
  }
}

/** What a close code means for someone trying to join. */
function failureFor(code: number): JoinFailure {
  if (code === CLOSE.NO_ROOM) return 'no-room';
  if (code === CLOSE.FULL) return 'full';
  if (code === CLOSE.OLD_GAME) return 'old-game';
  if (code === CLOSE.OLD_HOST) return 'old-host';
  return 'offline';
}

/** "http://host:8787/" → "http://host:8787" (and ws:// → http:// for fetch). */
function httpBase(relayUrl: string): string {
  return relayUrl.trim().replace(/\/+$/, '').replace(/^ws/i, 'http');
}

/** "https://relay.example" + K7QD → "wss://relay.example/rooms/K7QD". */
function socketUrl(relayUrl: string, code: string): string {
  return `${httpBase(relayUrl).replace(/^http/i, 'ws')}/rooms/${code}`;
}
