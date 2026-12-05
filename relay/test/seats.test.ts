import { describe, expect, it } from 'vitest';
import { CLOSE, REJOIN_MS } from '../src/protocol';
import { chooseSeat, leaveSeat, seatState, type Seats } from '../src/seats';

/** Pretend these connection ids are open. */
const liveSet = (...ids: string[]) => (id: string) => ids.includes(id);

describe('seats', () => {
  it('seat the first player as host and the second as guest', () => {
    const seats: Seats = {};
    expect(chooseSeat(seats, null, liveSet(), 0)).toBe('host');
    seats.host = { ticket: 't1', socketId: 's1', heldUntil: null };
    expect(chooseSeat(seats, null, liveSet('s1'), 0)).toBe('guest');
  });

  it('say the room is full when both seats are taken', () => {
    const seats: Seats = {
      host: { ticket: 't1', socketId: 's1', heldUntil: null },
      guest: { ticket: 't2', socketId: 's2', heldUntil: null },
    };
    expect(chooseSeat(seats, null, liveSet('s1', 's2'), 0)).toBeNull();
    expect(chooseSeat(seats, 'wrong ticket', liveSet('s1', 's2'), 0)).toBeNull();
  });

  it('hold a dropped player’s seat for 30 seconds', () => {
    const seats: Seats = {
      host: { ticket: 't1', socketId: 's1', heldUntil: null },
      guest: { ticket: 't2', socketId: 's2', heldUntil: null },
    };
    expect(leaveSeat(seats, 'guest', 's2', 1006, 1000)).toBe(true);
    expect(seats.guest).toEqual({ ticket: 't2', socketId: null, heldUntil: 1000 + REJOIN_MS });
    // A stranger can't take it while it's held...
    expect(chooseSeat(seats, null, liveSet('s1'), 1000 + REJOIN_MS - 1)).toBeNull();
    // ...but the player with the ticket can
    expect(chooseSeat(seats, 't2', liveSet('s1'), 5000)).toBe('guest');
    // After 30 seconds the seat is free for anyone
    expect(seatState(seats.guest, liveSet('s1'), 1000 + REJOIN_MS)).toBe('free');
    expect(chooseSeat(seats, null, liveSet('s1'), 1000 + REJOIN_MS)).toBe('guest');
  });

  it('free the seat straight away on a normal goodbye', () => {
    const seats: Seats = { host: { ticket: 't1', socketId: 's1', heldUntil: null } };
    expect(leaveSeat(seats, 'host', 's1', CLOSE.LEAVING, 0)).toBe(true);
    expect(seats.host).toBeUndefined();
    expect(chooseSeat(seats, 't1', liveSet(), 0)).toBe('host'); // anyone can have it now
  });

  it('give a ticket its seat back even if the old connection still looks open', () => {
    const seats: Seats = {
      host: { ticket: 't1', socketId: 's1', heldUntil: null },
      guest: { ticket: 't2', socketId: 's2', heldUntil: null },
    };
    expect(chooseSeat(seats, 't1', liveSet('s1', 's2'), 0)).toBe('host');
  });

  it('ignore the close of a connection that was already replaced', () => {
    const seats: Seats = { host: { ticket: 't1', socketId: 'new', heldUntil: null } };
    expect(leaveSeat(seats, 'host', 'old', 1006, 0)).toBe(false);
    expect(seats.host?.socketId).toBe('new');
  });

  it('treat a seat whose connection vanished (relay restarted) as free for strangers', () => {
    const seats: Seats = { host: { ticket: 't1', socketId: 'gone', heldUntil: null } };
    expect(seatState(seats.host, liveSet(), 0)).toBe('free');
    expect(chooseSeat(seats, null, liveSet(), 0)).toBe('host');
  });
});
