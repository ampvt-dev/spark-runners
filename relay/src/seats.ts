/**
 * SEATS: who sits where in a room. A room has two seats, host and guest.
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
 * These are plain functions with no Cloudflare code, so the tests can check
 * the rules directly. room.ts does the actual connecting.
 */
import { CLOSE, REJOIN_MS, type Role } from './protocol';

export const ROLES: readonly Role[] = ['host', 'guest'];

export interface Seat {
  /** The secret that gets this seat back after a drop. */
  ticket: string;
  /** Which connection is sitting here now, or null if they dropped. */
  socketId: string | null;
  /** When a dropped player's seat stops being kept for them. */
  heldUntil: number | null;
}

export type Seats = Partial<Record<Role, Seat>>;

/** Answers "is this connection still open?" (room.ts knows; these rules don't). */
export type IsLive = (socketId: string) => boolean;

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
 *   2. Otherwise you get the first free seat. Host first, so the first player in
 *      is the host.
 */
export function chooseSeat(seats: Seats, ticket: string | null, isLive: IsLive, now: number): Role | null {
  if (ticket) {
    const mine = ROLES.find((role) => seats[role]?.ticket === ticket);
    if (mine) return mine;
  }
  return ROLES.find((role) => seatState(seats[role], isLive, now) === 'free') ?? null;
}

/**
 * Updates the seats when a connection closes. A normal goodbye frees the seat;
 * anything else (Wi-Fi dropped, app closed) holds it for REJOIN_MS.
 * Returns false if that connection had already been replaced, so nothing changed.
 */
export function leaveSeat(seats: Seats, role: Role, socketId: string, closeCode: number, now: number): boolean {
  const seat = seats[role];
  if (!seat || seat.socketId !== socketId) return false;
  if (closeCode === CLOSE.LEAVING) {
    delete seats[role];
  } else {
    seat.socketId = null;
    seat.heldUntil = now + REJOIN_MS;
  }
  return true;
}

/** The other seat. */
export function otherRole(role: Role): Role {
  return role === 'host' ? 'guest' : 'host';
}
