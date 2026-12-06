/**
 * PROTOCOL: the numbers and words the relay and the game agree on.
 *
 * The game keeps its own copy in src/net/protocol.ts (the two projects are
 * built separately). A game test checks the two copies still match, so if you
 * change something here, change it there too.
 *
 * Everything here is plain values with no Cloudflare code, so the tests can
 * read it in Node.
 */

/** Close codes the relay uses when it shuts a socket. 4000–4999 are free for apps to use. */
export const CLOSE = {
  /** The player left on purpose (a normal goodbye). Their seat is freed straight away. */
  LEAVING: 1000,
  /** Someone else showed this seat's ticket, so this older connection was replaced. */
  REPLACED: 4000,
  /** All four seats are taken. */
  FULL: 4001,
  /** This player's game is too old (for the relay, or for the host's game). Update it! */
  OLD_GAME: 4002,
  /** The host's game is older than this player's. The host should update. */
  OLD_HOST: 4003,
  /** Nobody made a room with that code (or it expired). */
  NO_ROOM: 4004,
} as const;

/**
 * The keep-alive "are you there?" message and its answer. The relay answers it
 * without waking the room up (Cloudflare's auto-response), so it's free to send
 * often. It must match exactly, letter for letter.
 */
export const KEEPALIVE_PING = '{"type":"_sys","event":"ping"}';
export const KEEPALIVE_PONG = '{"type":"_sys","event":"pong"}';

/** The most players in one room: the host and three guests. */
export const MAX_PLAYERS = 4;

/** Seat 0 is the host's. Seats 1, 2 and 3 are for guests. */
export const HOST_SEAT = 0;

/**
 * The oldest game the relay lets in. A game says its version when it
 * connects (`?v=3`). Version 3 is the first with four seats. Older games
 * don't send a version at all, so they're turned away with OLD_GAME.
 */
export const MIN_GAME_VERSION = 3;

/** The host made the room; everyone else is a guest. */
export type Role = 'host' | 'guest';

/**
 * Messages the relay itself sends (players never see these as game messages).
 *   welcome        – you're in. Your seat (0 = host), the seats of the players
 *                    already here, and the ticket that gets your seat back
 *                    after a drop.
 *   player-joined  – someone sat down in that seat (or came back to it).
 *   player-left    – the player in that seat left or dropped out.
 *   bye            – the relay is about to close your connection, and why
 *                    (a CLOSE code). Sent just before the close itself.
 */
export type SysMessage =
  | { type: '_sys'; event: 'welcome'; role: Role; seat: number; peers: number[]; ticket: string }
  | { type: '_sys'; event: 'player-joined'; seat: number }
  | { type: '_sys'; event: 'player-left'; seat: number }
  | { type: '_sys'; event: 'bye'; code: number; reason: string };

/** Biggest game message the relay passes on. Bigger ones are dropped. */
export const MAX_MESSAGE_CHARS = 8 * 1024;

/** How many messages a second one player may send before extras are dropped. */
export const MESSAGES_PER_SECOND = 60;

/** How long a dropped player's seat is kept for them to come back. */
export const REJOIN_MS = 30_000;

/** A room nobody is connected to is cleaned up after this long. */
export const ROOM_IDLE_MS = 2 * 60 * 60 * 1000;
