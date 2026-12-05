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
  /** Both seats are taken. */
  FULL: 4001,
  /** Nobody made a room with that code (or it expired). */
  NO_ROOM: 4004,
} as const;

/** "Are you there?" and its answer, between the game and the relay. Must match exactly. */
export const KEEPALIVE_PING = '{"type":"_sys","event":"ping"}';
export const KEEPALIVE_PONG = '{"type":"_sys","event":"pong"}';

/** The two seats in a room. The first player in is the host. */
export type Role = 'host' | 'guest';

/**
 * Messages from the relay itself (never passed to the game):
 *   welcome         – you're in: your seat, whether your partner is here, and
 *                     the ticket that gets your seat back after a drop
 *   partner-joined  – your partner arrived (or came back)
 *   partner-left    – your partner left or dropped out
 *   bye             – the relay is about to close your connection, and why
 */
export type SysMessage =
  | { type: '_sys'; event: 'welcome'; role: Role; partner: boolean; ticket?: string }
  | { type: '_sys'; event: 'partner-joined' }
  | { type: '_sys'; event: 'partner-left' }
  | { type: '_sys'; event: 'bye'; code: number; reason?: string };

/** The biggest message the relay passes on (bigger ones are dropped). */
export const MAX_MESSAGE_CHARS = 8 * 1024;
