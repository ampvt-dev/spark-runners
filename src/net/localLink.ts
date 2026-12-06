/**
 * LOCAL LINK: a NetLink between tabs of the same browser, with no relay and
 * no internet. It's for testing co-op on one computer:
 *
 *   tab 1:  const link = await hostLocal();         // link.code is, say, K7QD
 *   tab 2:  const link = await joinLocal('K7QD');
 *   tab 3, tab 4: the same (up to four tabs in a game)
 *
 * It uses BroadcastChannel, which lets tabs of the same website pass each
 * other messages. The host's tab plays the relay: it hands out seats (0 is
 * the host, 1 to 3 are guests), tells everyone who arrives and leaves, and
 * turns away a fifth tab ('full') and a tab whose game is a different
 * version ('old-game' or 'old-host'). Joining a code nobody is hosting fails
 * with 'no-room'.
 *
 * A closed tab can't always say goodbye, so every tab sends a heartbeat every
 * 2 seconds. The host counts a guest that's silent for 6 seconds as gone (and
 * tells the other guests); each guest watches the host the same way. There's
 * no reconnecting: a closed tab is gone for good. Only host each code in one
 * tab at a time (two hosts on one code get muddled).
 */
import { LinkCore } from './linkCore';
import { JoinError, isFinished, type GameMessage, type JoinFailure, type NetLink, type Role } from './link';
import { HOST_SEAT, MAX_PLAYERS } from './protocol';
import { cleanRoomCode, isRoomCode, makeRoomCode } from './roomCode';

/** The parts of BroadcastChannel we use. Tests pass in a pretend one. */
export interface ChannelLike {
  onmessage: ((event: { data: unknown }) => void) | null;
  postMessage(data: unknown): void;
  close(): void;
}
export type ChannelMaker = new (name: string) => ChannelLike;

export interface LocalOptions {
  BroadcastChannel?: ChannelMaker;
  /** The game's co-op version. The host turns away tabs with a different one. */
  version?: number;
}

/** How long a joining tab waits for the host to answer. */
const JOIN_WAIT_MS = 1000;
/** A tab silent for this long has been closed (or it froze). */
const SILENCE_LIMIT_MS = 6000;

/**
 * What tabs say to each other on the channel. `from`/`to` are each tab's
 * random id. Only the host sends welcome, refuse, joined and left.
 */
type Post =
  | { kind: 'join'; from: string; v?: number }
  | { kind: 'welcome'; from: string; to: string; seat: number; peers: number[] }
  | { kind: 'refuse'; to: string; reason: JoinFailure }
  | { kind: 'joined'; seat: number }
  | { kind: 'left'; seat: number }
  | { kind: 'beat'; from: string }
  | { kind: 'bye'; from: string }
  | { kind: 'msg'; from: string; text: string };

/** Hosts a game in this tab. With no code, a random one is made. */
export function hostLocal<M extends GameMessage>(code?: string, options: LocalOptions = {}): Promise<NetLink<M>> {
  const clean = cleanRoomCode(code ?? makeRoomCode());
  if (!isRoomCode(clean)) return Promise.reject(new JoinError('no-room'));
  return Promise.resolve(new LocalLink<M>('host', clean, channelMaker(options), options.version ?? null, null));
}

/** Joins a game another tab is hosting. */
export function joinLocal<M extends GameMessage>(code: string, options: LocalOptions = {}): Promise<NetLink<M>> {
  const clean = cleanRoomCode(code);
  if (!isRoomCode(clean)) return Promise.reject(new JoinError('no-room'));
  return new Promise((resolve, reject) => {
    const link: LocalLink<M> = new LocalLink<M>('guest', clean, channelMaker(options), options.version ?? null, (failure) => {
      if (failure) reject(new JoinError(failure));
      else resolve(link);
    });
  });
}

function channelMaker(options: LocalOptions): ChannelMaker {
  return options.BroadcastChannel ?? (globalThis.BroadcastChannel as unknown as ChannelMaker);
}

/**
 * Can a tab with game version `theirs` join a host with version `mine`?
 * (A host with no version lets anyone in.) Same rule as the relay's.
 */
export function joinVersionProblem(theirs: number | undefined, mine: number | null): JoinFailure | null {
  if (mine === null || theirs === mine) return null;
  return theirs === undefined || theirs < mine ? 'old-game' : 'old-host';
}

class LocalLink<M extends GameMessage> extends LinkCore<M> {
  /** This tab's random id, so tabs can tell each other apart. */
  private readonly me = Math.random().toString(36).slice(2);
  /** Host only: which tab sits in each guest seat. */
  private guests = new Map<number, string>();
  /** Guest only: the host's tab. */
  private hostId: string | null = null;
  /** When we last heard from each tab we watch (the host watches guests; guests watch the host). */
  private lastHeard = new Map<string, number>();
  private channel: ChannelLike;
  private joinTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    role: Role,
    code: string,
    Channel: ChannelMaker,
    private readonly version: number | null,
    /** For a joining tab: tells joinLocal() how it went (null = in). */
    private settle: ((failure: JoinFailure | null) => void) | null,
  ) {
    super(role, code, 'connecting');
    this.channel = new Channel(`spark-runners-${code}`);
    this.channel.onmessage = (event) => this.heard(event.data as Post);
    if (role === 'host') {
      this.handleSys({ type: '_sys', event: 'welcome', role: 'host', seat: HOST_SEAT, peers: [] });
    } else {
      this.post(version === null ? { kind: 'join', from: this.me } : { kind: 'join', from: this.me, v: version });
      this.joinTimer = setTimeout(() => this.failJoin('no-room'), JOIN_WAIT_MS);
    }
  }

  protected transmit(text: string): boolean {
    if (this.status === 'connecting') return false; // not in the room yet
    this.post({ kind: 'msg', from: this.me, text });
    return true;
  }

  protected hangUp(): void {
    this.post({ kind: 'bye', from: this.me });
    this.shutDown();
  }

  /** Every 2 seconds: our heartbeat, and a check on the tabs we watch. */
  protected onTick(): void {
    this.post({ kind: 'beat', from: this.me });
    const now = Date.now();
    const silent = (id: string) => now - (this.lastHeard.get(id) ?? 0) > SILENCE_LIMIT_MS;
    for (const [seat, id] of [...this.guests]) if (silent(id)) this.guestGone(seat);
    if (this.hostId && silent(this.hostId)) this.hostGone();
  }

  /** Something arrived on the channel from another tab. */
  private heard(post: Post): void {
    if (isFinished(this.status) || typeof post !== 'object' || post === null) return;
    if ('to' in post && post.to !== this.me) return; // meant for another tab
    if ('from' in post && this.lastHeard.has(post.from)) this.lastHeard.set(post.from, Date.now());
    const inRoom = this.status !== 'connecting';

    switch (post.kind) {
      case 'join':
        if (this.role === 'host') this.someoneJoining(post.from, post.v);
        break;
      case 'welcome':
        if (!this.settle) break; // we're not waiting to join
        this.hostId = post.from;
        this.lastHeard.set(post.from, Date.now());
        this.clearJoinTimer();
        this.settle(null);
        this.settle = null;
        this.handleSys({ type: '_sys', event: 'welcome', role: 'guest', seat: post.seat, peers: post.peers });
        break;
      case 'refuse':
        if (this.settle) this.failJoin(post.reason);
        break;
      case 'joined':
        if (this.role === 'guest' && inRoom) this.handleSys({ type: '_sys', event: 'player-joined', seat: post.seat });
        break;
      case 'left':
        if (this.role !== 'guest' || !inRoom) break;
        if (post.seat === this.seat) this.lostSeat(); // the host thought we'd gone
        else this.handleSys({ type: '_sys', event: 'player-left', seat: post.seat });
        break;
      case 'msg':
        if (inRoom) this.receive(post.text);
        break;
      case 'bye':
        if (this.role === 'host') {
          const seat = this.seatOf(post.from);
          if (seat !== null) this.guestGone(seat);
        } else if (post.from === this.hostId) {
          this.hostGone();
        }
        break;
      case 'beat':
        break; // already counted above
    }
  }

  /** (Host only) A tab wants to join. Let them in if there's a free seat and their game matches ours. */
  private someoneJoining(id: string, version: number | undefined): void {
    const problem = joinVersionProblem(version, this.version);
    if (problem) return this.post({ kind: 'refuse', to: id, reason: problem });
    let seat = this.seatOf(id); // (asked twice? same seat)
    if (seat === null) {
      for (let n = 1; n < MAX_PLAYERS && seat === null; n++) if (!this.guests.has(n)) seat = n;
    }
    if (seat === null) return this.post({ kind: 'refuse', to: id, reason: 'full' });
    this.guests.set(seat, id);
    this.lastHeard.set(id, Date.now());
    const peers = [HOST_SEAT, ...[...this.guests.keys()].filter((n) => n !== seat)].sort((a, b) => a - b);
    this.post({ kind: 'welcome', from: this.me, to: id, seat, peers });
    this.post({ kind: 'joined', seat });
    this.handleSys({ type: '_sys', event: 'player-joined', seat });
  }

  /** (Host only) A guest left or went silent: free their seat and tell everyone. */
  private guestGone(seat: number): void {
    const id = this.guests.get(seat);
    if (id !== undefined) this.lastHeard.delete(id);
    this.guests.delete(seat);
    this.post({ kind: 'left', seat });
    this.handleSys({ type: '_sys', event: 'player-left', seat });
  }

  /** (Guest only) The host left or went silent. */
  private hostGone(): void {
    if (this.hostId) this.lastHeard.delete(this.hostId);
    this.hostId = null;
    this.handleSys({ type: '_sys', event: 'player-left', seat: HOST_SEAT });
  }

  /** (Guest only) The host gave our seat away: we can't get back in. */
  private lostSeat(): void {
    this.shutDown();
    this.finish('lost');
  }

  private seatOf(id: string): number | null {
    for (const [seat, guest] of this.guests) if (guest === id) return seat;
    return null;
  }

  private failJoin(reason: JoinFailure): void {
    this.settle?.(reason);
    this.settle = null;
    this.shutDown();
    this.finish('closed');
  }

  private shutDown(): void {
    this.clearJoinTimer();
    this.channel.onmessage = null;
    this.channel.close();
  }

  private clearJoinTimer(): void {
    if (this.joinTimer !== null) clearTimeout(this.joinTimer);
    this.joinTimer = null;
  }

  private post(post: Post): void {
    try {
      this.channel.postMessage(post);
    } catch {
      // The channel is closed: nothing to do
    }
  }
}
