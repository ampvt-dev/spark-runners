import { describe, expect, it } from 'vitest';
import { CLOSE, MAX_PLAYERS, MIN_GAME_VERSION, REJOIN_MS } from '../src/protocol';
import { SEAT_NUMBERS, chooseSeat, hostVersion, leaveSeat, readVersion, roleOf, seatState, versionProblem, type Seat, type Seats } from '../src/seats';

/** Pretend these connection ids are open. */
const liveSet = (...ids: string[]) => (id: string) => ids.includes(id);

/** A seat with a player connected as `socketId` (game version 3). */
const sat = (ticket: string, socketId: string | null, version = 3): Seat => ({ ticket, socketId, heldUntil: null, version });

/** A room with all four seats live: tickets t0..t3, connections s0..s3. */
function fullRoom(): Seats {
  return { 0: sat('t0', 's0'), 1: sat('t1', 's1'), 2: sat('t2', 's2'), 3: sat('t3', 's3') };
}

describe('seats', () => {
  it('have room for four: the host and three guests', () => {
    expect(MAX_PLAYERS).toBe(4);
    expect(SEAT_NUMBERS).toEqual([0, 1, 2, 3]);
    expect(roleOf(0)).toBe('host');
    expect([1, 2, 3].map(roleOf)).toEqual(['guest', 'guest', 'guest']);
  });

  it('seat players in order: the first is the host (seat 0)', () => {
    const seats: Seats = {};
    const live: string[] = [];
    for (let n = 0; n < 4; n++) {
      expect(chooseSeat(seats, null, liveSet(...live), 0)).toBe(n);
      seats[n] = sat(`t${n}`, `s${n}`);
      live.push(`s${n}`);
    }
  });

  it('turn away a fifth player', () => {
    const seats = fullRoom();
    expect(chooseSeat(seats, null, liveSet('s0', 's1', 's2', 's3'), 0)).toBeNull();
    expect(chooseSeat(seats, 'wrong ticket', liveSet('s0', 's1', 's2', 's3'), 0)).toBeNull();
  });

  it('give a newcomer the lowest free seat when a guest has left', () => {
    const seats = fullRoom();
    expect(leaveSeat(seats, 2, 's2', CLOSE.LEAVING, 0)).toBe(true);
    expect(chooseSeat(seats, null, liveSet('s0', 's1', 's3'), 0)).toBe(2);
  });

  it('hold a dropped player’s seat for 30 seconds', () => {
    const seats = fullRoom();
    expect(leaveSeat(seats, 3, 's3', 1006, 1000)).toBe(true);
    expect(seats[3]).toEqual({ ticket: 't3', socketId: null, heldUntil: 1000 + REJOIN_MS, version: 3 });
    const others = liveSet('s0', 's1', 's2');
    // A stranger can't take it while it's held...
    expect(chooseSeat(seats, null, others, 1000 + REJOIN_MS - 1)).toBeNull();
    // ...but the player with the ticket can
    expect(chooseSeat(seats, 't3', others, 5000)).toBe(3);
    // After 30 seconds the seat is free for anyone
    expect(seatState(seats[3], others, 1000 + REJOIN_MS)).toBe('free');
    expect(chooseSeat(seats, null, others, 1000 + REJOIN_MS)).toBe(3);
  });

  it('free the seat straight away on a normal goodbye', () => {
    const seats: Seats = { 0: sat('t1', 's1') };
    expect(leaveSeat(seats, 0, 's1', CLOSE.LEAVING, 0)).toBe(true);
    expect(seats[0]).toBeUndefined();
    expect(chooseSeat(seats, 't1', liveSet(), 0)).toBe(0); // anyone can have it now
  });

  it('give a ticket its seat back even if the old connection still looks open', () => {
    expect(chooseSeat(fullRoom(), 't2', liveSet('s0', 's1', 's2', 's3'), 0)).toBe(2);
  });

  it('ignore the close of a connection that was already replaced', () => {
    const seats: Seats = { 1: sat('t1', 'new') };
    expect(leaveSeat(seats, 1, 'old', 1006, 0)).toBe(false);
    expect(seats[1]?.socketId).toBe('new');
  });

  it('treat a seat whose connection vanished (relay restarted) as free for strangers', () => {
    const seats: Seats = { 0: sat('t1', 'gone') };
    expect(seatState(seats[0], liveSet(), 0)).toBe('free');
    expect(chooseSeat(seats, null, liveSet(), 0)).toBe(0);
  });
});

describe('game versions', () => {
  it('read the version a game sends, or null for games too old to send one', () => {
    expect(readVersion('3')).toBe(3);
    expect(readVersion('12')).toBe(12);
    expect(readVersion(null)).toBeNull();
    expect(readVersion('')).toBeNull();
    expect(readVersion('3.5')).toBeNull();
    expect(readVersion('-1')).toBeNull();
    expect(readVersion('three')).toBeNull();
  });

  it('turn away games older than the relay needs ("update the game")', () => {
    expect(MIN_GAME_VERSION).toBe(3);
    expect(versionProblem(null, null)).toBe('old-game'); // a game from before versions were sent
    expect(versionProblem(2, null)).toBe('old-game');
    expect(versionProblem(2, 2)).toBe('old-game');
    expect(versionProblem(3, null)).toBeNull(); // the first one in becomes the host
  });

  it('only let in games with the same version as the host', () => {
    expect(versionProblem(3, 3)).toBeNull();
    expect(versionProblem(3, 4)).toBe('old-game'); // you should update
    expect(versionProblem(5, 4)).toBe('old-host'); // the host should update
  });

  it("know the host's version while the host's seat is live or held", () => {
    const seats: Seats = { 0: sat('t0', 's0', 4), 1: sat('t1', 's1', 4) };
    expect(hostVersion(seats, liveSet('s0', 's1'), 0)).toBe(4);
    leaveSeat(seats, 0, 's0', 1006, 0); // the host's Wi-Fi drops: seat held
    expect(hostVersion(seats, liveSet('s1'), 1000)).toBe(4);
    expect(hostVersion(seats, liveSet('s1'), REJOIN_MS)).toBeNull(); // held too long: no host now
    expect(hostVersion({}, liveSet(), 0)).toBeNull();
  });
});
