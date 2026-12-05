/**
 * NET LINK: the game's phone line to the other player in a co-op game.
 *
 * The game only ever talks to a NetLink. It doesn't care whether the messages
 * travel over the internet (relayLink.ts), between two tabs in one browser
 * (localLink.ts), or through a pretend line inside a test (fakeLink.ts).
 *
 *   link.send({ type: 'ship', x: 300, y: 800 })     → the other player gets it
 *   link.onMessage((msg) => ...)                    → messages from the other player
 *   link.onStatus((status) => ...)                  → "waiting", "connected", ...
 *   link.close()                                    → hang up
 *
 * Game messages are plain objects with a string `type`. Types starting with
 * "_" are kept for the link itself (pings and relay messages), so the game
 * never sees them and can't send them.
 *
 * Messages arrive in the order they were sent. Messages sent while the
 * partner is away are lost, so when the status goes back to 'connected' the
 * game should send whatever the partner needs to catch up.
 */
import type { Role } from './protocol';

export type { Role } from './protocol';

/** Any game message: a plain object with a string `type`, like { type: 'ship', x: 1 }. */
export interface GameMessage {
  type: string;
}

/**
 * Where the link is up to:
 *   connecting    – opening the line
 *   waiting       – we're in the room, the partner isn't here yet
 *   connected     – both players are here; messages flow
 *   reconnecting  – our connection dropped; trying to get back (up to 15 s)
 *   partner-left  – the partner left or dropped out (they may come back → 'connected')
 *   lost          – we couldn't get back. The link is finished.
 *   closed        – we hung up with close(). The link is finished.
 */
export type LinkStatus = 'connecting' | 'waiting' | 'connected' | 'reconnecting' | 'partner-left' | 'lost' | 'closed';

export interface NetLink<M extends GameMessage> {
  /** Our seat. The host is the player who made the room. */
  readonly role: Role;
  /** The room code (like K7QD). */
  readonly code: string;
  readonly status: LinkStatus;
  /**
   * How long a message takes to go to the partner and back, in milliseconds,
   * smoothed so one slow message doesn't make it jump. 0 until it's measured
   * (a couple of seconds after the partner arrives).
   */
  readonly rttMs: number;
  /** Sends a message to the partner. */
  send(msg: M): void;
  /** Calls `fn` with every message from the partner. Returns a function that stops it. */
  onMessage(fn: (msg: M) => void): () => void;
  /** Calls `fn` whenever the status changes. Returns a function that stops it. */
  onStatus(fn: (status: LinkStatus) => void): () => void;
  /** Hangs up. The partner sees 'partner-left'. */
  close(): void;
}

/** Statuses a link never leaves. */
export function isFinished(status: LinkStatus): boolean {
  return status === 'lost' || status === 'closed';
}

/**
 * Why joining (or hosting) a game didn't work:
 *   no-room  – nobody made a room with that code (or it's too old)
 *   full     – two players are already in it
 *   offline  – couldn't reach the relay (no internet, or the relay is down)
 */
export type JoinFailure = 'no-room' | 'full' | 'offline';

/** Friendly words for each failure. The game can show these or use its own. */
export const JOIN_FAILURE_TEXT: Record<JoinFailure, string> = {
  'no-room': "There's no game with that code. Check it and try again!",
  full: 'That game already has two players.',
  offline: "Couldn't reach the game server. Is the Wi-Fi on?",
};

/** What hostGame/joinGame (and the local versions) reject with. Check `reason`. */
export class JoinError extends Error {
  readonly reason: JoinFailure;

  constructor(reason: JoinFailure) {
    super(JOIN_FAILURE_TEXT[reason]);
    this.name = 'JoinError';
    this.reason = reason;
  }
}
