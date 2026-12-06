/**
 * NET LINK: the game's phone line to the other players in a co-op game.
 *
 * The game only ever talks to a NetLink. It doesn't care whether the messages
 * travel over the internet (relayLink.ts), between tabs in one browser
 * (localLink.ts), or through a pretend line inside a test (fakeLink.ts).
 *
 *   link.send({ type: 'ship', x: 300, y: 800 })     → every other player gets it
 *   link.onMessage((msg, from) => ...)              → messages from the others (`from` is their seat)
 *   link.onPeer((seat, here) => ...)                → someone arrived (here = true) or left
 *   link.onStatus((status) => ...)                  → "waiting", "connected", ...
 *   link.close()                                    → hang up
 *
 * A room has up to four seats. Seat 0 is the host (the player who made the
 * room); seats 1 to 3 are guests. Every message goes to everyone else in the
 * room, and arrives with the seat it came from.
 *
 * Game messages are plain objects with a string `type`. Types starting with
 * "_" are kept for the link itself (pings and relay messages), so the game
 * never sees them and can't send them.
 *
 * Messages from one player arrive in the order they were sent. Messages sent
 * while someone is away are lost, so when they come back the game should send
 * whatever they need to catch up.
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
 *   waiting       – we're in the room, nobody else is here yet
 *   connected     – at least one other player is here; messages flow
 *   reconnecting  – our connection dropped; trying to get back (up to 15 s)
 *   partner-left  – everyone else left or dropped out (they may come back → 'connected')
 *   lost          – we couldn't get back. The link is finished.
 *   closed        – we hung up with close(). The link is finished.
 */
export type LinkStatus = 'connecting' | 'waiting' | 'connected' | 'reconnecting' | 'partner-left' | 'lost' | 'closed';

export interface NetLink<M extends GameMessage> {
  /** Our role. The host is the player who made the room. */
  readonly role: Role;
  /** Our seat: 0 for the host, 1 to 3 for guests (-1 until we're in). */
  readonly seat: number;
  /** The seats of the other players here right now, smallest first. */
  readonly peers: readonly number[];
  /** The room code (like K7QD). */
  readonly code: string;
  readonly status: LinkStatus;
  /**
   * How long a message takes to go to the host and back, in milliseconds
   * (for the host: to the slowest guest), smoothed so one slow message doesn't
   * make it jump. 0 until it's measured (a couple of seconds after connecting).
   */
  readonly rttMs: number;
  /** Sends a message to every other player. */
  send(msg: M): void;
  /** Calls `fn` with every message from the others, and the seat it came from. Returns a function that stops it. */
  onMessage(fn: (msg: M, from: number) => void): () => void;
  /** Calls `fn` whenever the status changes. Returns a function that stops it. */
  onStatus(fn: (status: LinkStatus) => void): () => void;
  /** Calls `fn` when a player arrives (here = true) or leaves. Returns a function that stops it. */
  onPeer(fn: (seat: number, here: boolean) => void): () => void;
  /** Hangs up. The others hear that our seat left. */
  close(): void;
}

/** Statuses a link never leaves. */
export function isFinished(status: LinkStatus): boolean {
  return status === 'lost' || status === 'closed';
}

/**
 * Why joining (or hosting) a game didn't work:
 *   no-room   – nobody made a room with that code (or it's too old)
 *   full      – four players are already in it
 *   old-game  – our game is too old for the relay or the host: update it
 *   old-host  – the host's game is older than ours: the host should update
 *   offline   – couldn't reach the relay (no internet, or the relay is down)
 */
export type JoinFailure = 'no-room' | 'full' | 'old-game' | 'old-host' | 'offline';

/** Friendly words for each failure. The game can show these or use its own. */
export const JOIN_FAILURE_TEXT: Record<JoinFailure, string> = {
  'no-room': "There's no game with that code. Check it and try again!",
  full: 'That game already has four players.',
  'old-game': 'Your game needs an update first.',
  'old-host': "The host's game needs an update first.",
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
