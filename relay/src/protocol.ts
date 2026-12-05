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
  /** Both seats are taken. */
  FULL: 4001,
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

/** The two seats in a room. The first player in is the host. */
export type Role = 'host' | 'guest';

/**
 * Messages the relay itself sends (players never see these as game messages).
 *   welcome         – you're in. Your seat, whether your partner is here, and
 *                     the ticket that gets your seat back after a drop.
 *   partner-joined  – your partner arrived (or came back).
 *   partner-left    – your partner left or dropped out.
 *   bye             – the relay is about to close your connection, and why
 *                     (a CLOSE code). Sent just before the close itself.
 */
export type SysMessage =
  | { type: '_sys'; event: 'welcome'; role: Role; partner: boolean; ticket: string }
  | { type: '_sys'; event: 'partner-joined' }
  | { type: '_sys'; event: 'partner-left' }
  | { type: '_sys'; event: 'bye'; code: number; reason: string };

/** Biggest game message the relay passes on. Bigger ones are dropped. */
export const MAX_MESSAGE_CHARS = 8 * 1024;

/** How many messages a second one player may send before extras are dropped. */
export const MESSAGES_PER_SECOND = 60;

/** How long a dropped player's seat is kept for them to come back. */
export const REJOIN_MS = 30_000;

/** A room nobody is connected to is cleaned up after this long. */
export const ROOM_IDLE_MS = 2 * 60 * 60 * 1000;
