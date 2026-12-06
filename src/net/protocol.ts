/**
 * NET PROTOCOL: the numbers and words the game and the co-op relay agree on.
 *
 * The relay (in relay/, a separate Cloudflare project) has its own copy in
 * relay/src/protocol.ts. tests/net/protocol.test.ts checks the two match, so
 * if you change something here, change it there too.
 */

/** Close codes the relay uses when it shuts a connection. */
export const CLOSE = {
  /** A normal goodbye. The relay frees our seat straight away. */
  LEAVING: 1000,
  /** Our seat's ticket was used by a newer connection (so this one is old). */
  REPLACED: 4000,
  /** All four seats are taken. */
  FULL: 4001,
  /** Our game is too old (for the relay, or for the host's game): update it. */
  OLD_GAME: 4002,
  /** The host's game is older than ours: the host should update. */
  OLD_HOST: 4003,
  /** Nobody made a room with that code (or it expired). */
  NO_ROOM: 4004,
} as const;

/** "Are you there?" and its answer, between the game and the relay. Must match exactly. */
export const KEEPALIVE_PING = '{"type":"_sys","event":"ping"}';
export const KEEPALIVE_PONG = '{"type":"_sys","event":"pong"}';

/** The most players in one room: the host and three guests. */
export const MAX_PLAYERS = 4;

/** Seat 0 is the host's. Seats 1, 2 and 3 are for guests. */
export const HOST_SEAT = 0;

/** The host made the room; everyone else is a guest. */
export type Role = 'host' | 'guest';

/**
 * Messages from the relay itself (never passed to the game):
 *   welcome        – you're in: your seat (0 = host), the seats of the players
 *                    already here, and the ticket that gets your seat back
 *                    after a drop
 *   player-joined  – someone sat down in that seat (or came back to it)
 *   player-left    – the player in that seat left or dropped out
 *   bye            – the relay is about to close your connection, and why
 *
 * An older two-seat relay sent `partner` in its welcome instead of `seat` and
 * `peers`, and 'partner-joined' / 'partner-left' with no seat. The game still
 * understands those, so it keeps working (with two players) until the new
 * relay is deployed.
 */
export type SysMessage =
  | { type: '_sys'; event: 'welcome'; role: Role; seat?: number; peers?: number[]; partner?: boolean; ticket?: string }
  | { type: '_sys'; event: 'player-joined'; seat: number }
  | { type: '_sys'; event: 'player-left'; seat: number }
  | { type: '_sys'; event: 'partner-joined' }
  | { type: '_sys'; event: 'partner-left' }
  | { type: '_sys'; event: 'bye'; code: number; reason?: string };

/** The biggest message the relay passes on (bigger ones are dropped). */
export const MAX_MESSAGE_CHARS = 8 * 1024;
