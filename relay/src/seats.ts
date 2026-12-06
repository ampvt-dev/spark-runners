/**
 * SEATS: who sits where in a room. A room has four seats, numbered 0 to 3.
 * Seat 0 is the host's (the first player in); seats 1, 2 and 3 are guests'.
 *
 * A seat is one of:
 *   live  – a player is connected in it
 *   held  – its player dropped out less than 30 seconds ago, so it's kept for them
 *   free  – nobody's in it (or the 30 seconds ran out)
 *
 * Every player gets a secret "ticket" when they sit down. If their Wi-Fi drops
 * and they reconnect with the ticket, they get the same seat back. Someone
 * without the right ticket can only take a free seat.
 *
 * Versions: every game says which version it is when it connects. Everyone in
 * a room must have the same version as the host, or their games would muddle
 * each other's messages. A game older than MIN_GAME_VERSION is always turned
 * away (it doesn't know about four seats).
 *
 * These are plain functions with no Cloudflare code, so the tests can check
 * the rules directly. room.ts does the actual connecting.
 */
import { CLOSE, HOST_SEAT, MAX_PLAYERS, MIN_GAME_VERSION, REJOIN_MS, type Role } from './protocol';

/** Every seat number: [0, 1, 2, 3]. */
export const SEAT_NUMBERS: readonly number[] = Array.from({ length: MAX_PLAYERS }, (_, i) => i);

export interface Seat {
  /** The secret that gets this seat back after a drop. */
  ticket: string;
  /** Which connection is sitting here now, or null if they dropped. */
  socketId: string | null;
  /** When a dropped player's seat stops being kept for them. */
  heldUntil: number | null;
  /** The player's game version (see MIN_GAME_VERSION). */
  version: number;
}

/** The seats, by number. A missing number is a free seat. */
export type Seats = Partial<Record<number, Seat>>;

/** Answers "is this connection still open?" (room.ts knows; these rules don't). */
export type IsLive = (socketId: string) => boolean;

/** Seat 0 is the host; the rest are guests. */
export function roleOf(seat: number): Role {
  return seat === HOST_SEAT ? 'host' : 'guest';
}

export function seatState(seat: Seat | undefined, isLive: IsLive, now: number): 'live' | 'held' | 'free' {
  if (!seat) return 'free';
  if (seat.socketId && isLive(seat.socketId)) return 'live';
  if (seat.heldUntil !== null && seat.heldUntil > now) return 'held';
  return 'free';
}

/**
 * Picks a seat for someone connecting, or null if the room is full.
 *   1. Showing a seat's ticket gets you that seat back (even if the old
 *      connection still looks open: it's probably a dead connection we haven't
 *      noticed yet, and room.ts will close it).
 *   2. Otherwise you get the lowest free seat. Seat 0 first, so the first
 *      player in is the host.
 */
export function chooseSeat(seats: Seats, ticket: string | null, isLive: IsLive, now: number): number | null {
  if (ticket) {
    const mine = SEAT_NUMBERS.find((n) => seats[n]?.ticket === ticket);
    if (mine !== undefined) return mine;
  }
  return SEAT_NUMBERS.find((n) => seatState(seats[n], isLive, now) === 'free') ?? null;
}

/**
 * Updates the seats when a connection closes. A normal goodbye frees the seat;
 * anything else (Wi-Fi dropped, app closed) holds it for REJOIN_MS.
 * Returns false if that connection had already been replaced, so nothing changed.
 */
export function leaveSeat(seats: Seats, seat: number, socketId: string, closeCode: number, now: number): boolean {
  const s = seats[seat];
  if (!s || s.socketId !== socketId) return false;
  if (closeCode === CLOSE.LEAVING) {
    delete seats[seat];
  } else {
    s.socketId = null;
    s.heldUntil = now + REJOIN_MS;
  }
  return true;
}

/**
 * Reads the version a game sent (`?v=3`). Null if there isn't one, or it isn't
 * a whole number: that's a game from before versions were sent.
 */
export function readVersion(text: string | null): number | null {
  if (text === null || !/^\d{1,6}$/.test(text)) return null;
  return Number(text);
}

/**
 * The host's version, if the host's seat is taken (live, or held for them).
 * Null when there's no host yet: then whoever comes in next becomes the host.
 */
export function hostVersion(seats: Seats, isLive: IsLive, now: number): number | null {
  const host = seats[HOST_SEAT];
  return host && seatState(host, isLive, now) !== 'free' ? host.version : null;
}

/**
 * Can a game of this version play in this room?
 *   'old-game' – it's older than the relay needs, or older than the host's game
 *   'old-host' – it's newer than the host's game (the host should update)
 *   null       – yes
 */
export function versionProblem(version: number | null, host: number | null): 'old-game' | 'old-host' | null {
  if (version === null || version < MIN_GAME_VERSION) return 'old-game';
  if (host === null || version === host) return null;
  return version < host ? 'old-game' : 'old-host';
}
