/**
 * LOCAL LINK: a NetLink between two tabs of the same browser, with no relay
 * and no internet. It's for testing co-op on one computer:
 *
 *   tab 1:  const link = await hostLocal();         // link.code is, say, K7QD
 *   tab 2:  const link = await joinLocal('K7QD');
 *
 * It uses BroadcastChannel, which lets tabs of the same website pass each
 * other messages. It behaves like the relay: the host waits, a guest joins, a
 * third tab is told the room is full ('full'), and joining a code nobody is
 * hosting fails with 'no-room'.
 *
 * A tab that's closed can't always say goodbye, so both tabs send a heartbeat
 * every 2 seconds. If the partner is silent for 6 seconds, they count as gone
 * ('partner-left'). There's no reconnecting: a closed tab is gone for good.
 * Only host each code in one tab at a time (two hosts on one code get muddled).
 */
import { LinkCore } from './linkCore';
import { JoinError, isFinished, type GameMessage, type JoinFailure, type NetLink, type Role } from './link';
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
}

/** How long a joining tab waits for the host to answer. */
const JOIN_WAIT_MS = 1000;
/** A partner silent for this long has closed their tab (or it froze). */
const SILENCE_LIMIT_MS = 6000;

/** What tabs say to each other on the channel. `from`/`to` are each tab's random id. */
type Post =
  | { kind: 'join'; from: string }
  | { kind: 'welcome'; from: string; to: string }
  | { kind: 'full'; to: string }
  | { kind: 'beat'; from: string }
  | { kind: 'bye'; from: string }
  | { kind: 'msg'; from: string; to: string; text: string };

/** Hosts a game in this tab. With no code, a random one is made. */
export function hostLocal<M extends GameMessage>(code?: string, options: LocalOptions = {}): Promise<NetLink<M>> {
  const clean = cleanRoomCode(code ?? makeRoomCode());
  if (!isRoomCode(clean)) return Promise.reject(new JoinError('no-room'));
  return Promise.resolve(new LocalLink<M>('host', clean, channelMaker(options), null));
}

/** Joins a game another tab is hosting. */
export function joinLocal<M extends GameMessage>(code: string, options: LocalOptions = {}): Promise<NetLink<M>> {
  const clean = cleanRoomCode(code);
  if (!isRoomCode(clean)) return Promise.reject(new JoinError('no-room'));
  return new Promise((resolve, reject) => {
    const link: LocalLink<M> = new LocalLink<M>('guest', clean, channelMaker(options), (failure) => {
      if (failure) reject(new JoinError(failure));
      else resolve(link);
    });
  });
}

function channelMaker(options: LocalOptions): ChannelMaker {
  return options.BroadcastChannel ?? (globalThis.BroadcastChannel as unknown as ChannelMaker);
}

class LocalLink<M extends GameMessage> extends LinkCore<M> {
  /** This tab's random id, so tabs can tell each other apart. */
  private readonly me = Math.random().toString(36).slice(2);
  private partner: string | null = null;
  private lastHeard = 0;
  private channel: ChannelLike;
  private joinTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    role: Role,
    code: string,
    Channel: ChannelMaker,
    /** For a joining tab: tells joinLocal() how it went (null = in). */
    private settle: ((failure: JoinFailure | null) => void) | null,
  ) {
    super(role, code, 'connecting');
    this.channel = new Channel(`spark-runners-${code}`);
    this.channel.onmessage = (event) => this.heard(event.data as Post);
    if (role === 'host') {
      this.handleSys({ type: '_sys', event: 'welcome', role: 'host', partner: false });
    } else {
      this.post({ kind: 'join', from: this.me });
      this.joinTimer = setTimeout(() => this.failJoin('no-room'), JOIN_WAIT_MS);
    }
  }

  protected transmit(text: string): boolean {
    if (!this.partner) return false;
    this.post({ kind: 'msg', from: this.me, to: this.partner, text });
    return true;
  }

  protected hangUp(): void {
    this.post({ kind: 'bye', from: this.me });
    this.shutDown();
  }

  /** Every 2 seconds: our heartbeat, and a check that the partner's is still going. */
  protected onTick(): void {
    this.post({ kind: 'beat', from: this.me });
    if (this.partner && Date.now() - this.lastHeard > SILENCE_LIMIT_MS) this.partnerGone();
  }

  /** Something arrived on the channel from another tab. */
  private heard(post: Post): void {
    if (isFinished(this.status) || typeof post !== 'object' || post === null) return;
    if ('to' in post && post.to !== this.me) return; // meant for another tab
    const fromPartner = 'from' in post && post.from === this.partner;
    if (fromPartner) this.lastHeard = Date.now();

    switch (post.kind) {
      case 'join':
        if (this.role === 'host') this.someoneJoining(post.from);
        break;
      case 'welcome':
        if (!this.settle) break; // we're not waiting to join
        this.partner = post.from;
        this.lastHeard = Date.now();
        this.clearJoinTimer();
        this.settle(null);
        this.settle = null;
        this.handleSys({ type: '_sys', event: 'welcome', role: 'guest', partner: true });
        break;
      case 'full':
        if (this.settle) this.failJoin('full');
        break;
      case 'msg':
        if (fromPartner) this.receive(post.text);
        break;
      case 'bye':
        if (fromPartner) this.partnerGone();
        break;
      case 'beat':
        break; // already counted above
    }
  }

  /** (Host only) A tab wants to join. Let them in if the seat is free. */
  private someoneJoining(id: string): void {
    if (this.partner && this.partner !== id) {
      this.post({ kind: 'full', to: id });
      return;
    }
    this.partner = id;
    this.lastHeard = Date.now();
    this.post({ kind: 'welcome', from: this.me, to: id });
    this.handleSys({ type: '_sys', event: 'partner-joined' });
  }

  private partnerGone(): void {
    this.partner = null; // the host's guest seat is free again
    this.handleSys({ type: '_sys', event: 'partner-left' });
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
