import { describe, expect, it } from 'vitest';
import { DIFFICULTY } from '../src/data/difficulty';
import {
  CREW_TOUGHNESS,
  HOST_SEAT,
  HitBatch,
  MAX_PILOTS,
  OUT_OF_STEP_SECS,
  PauseVotes,
  PendingHits,
  SEAT_COLORS,
  allDown,
  bossFixFromTick,
  clockWarp,
  closestShip,
  crewLine,
  crewToughness,
  flyerRobotId,
  hostTimeNow,
  launchCrew,
  outOfStep,
  reconcileBoss,
  seatColor,
  startOffset,
  summonRobotId,
  trusted,
  waveRobotId,
  withCrewToughness,
  worldDifficulty,
} from '../src/systems/coop';

describe('co-op', () => {
  it('uses the gentler difficulty for the robots', () => {
    expect(worldDifficulty('ace', 'ace')).toBe('ace');
    expect(worldDifficulty('ace', 'cadet')).toBe('cadet');
    expect(worldDifficulty('cadet', 'ace')).toBe('cadet');
  });

  it('names robots by where they came from, so both iPads agree', () => {
    expect(waveRobotId(3, 1, 2)).toBe('w3.1.2');
    expect(flyerRobotId(7)).toBe('f7');
    expect(summonRobotId(2, 0)).toBe('s2.0');
    expect(new Set([waveRobotId(1, 0, 0), flyerRobotId(1), summonRobotId(1, 0)]).size).toBe(3);
  });

  it('nudges the guest clock gently toward the host', () => {
    expect(clockWarp(0)).toBe(1);
    expect(clockWarp(0.01)).toBe(1); // too small to bother
    expect(clockWarp(0.2)).toBeGreaterThan(1);
    expect(clockWarp(-0.2)).toBeLessThan(1);
    expect(clockWarp(10)).toBe(1.25); // never more than a quarter faster
    expect(clockWarp(-10)).toBe(0.8); // or a fifth slower
  });

  it("works out the host's clock from a message", () => {
    expect(hostTimeNow(10, 100, 0)).toBeCloseTo(10.05);
    expect(hostTimeNow(10, 100, 0.5)).toBeCloseTo(10.55);
  });

  it('lets the boss catch up with the host, but never go backwards', () => {
    expect(reconcileBoss({ phase: 0, armor: 50 }, { phase: 1, armor: 200 })).toEqual({ phase: 1, armor: 200 });
    expect(reconcileBoss({ phase: 1, armor: 50 }, { phase: 1, armor: 40 })).toEqual({ phase: 1, armor: 40 });
    expect(reconcileBoss({ phase: 1, armor: 40 }, { phase: 1, armor: 50 })).toBeNull();
    expect(reconcileBoss({ phase: 2, armor: 90 }, { phase: 1, armor: 10 })).toBeNull();
  });

  it('adds up hits per robot before sending', () => {
    const batch = new HitBatch();
    expect(batch.empty).toBe(true);
    batch.add('w1.0.0', 2);
    batch.add('w1.0.0', 3);
    batch.add('f2', 1);
    batch.boss += 4;
    expect(batch.empty).toBe(false);
    const out = batch.take();
    expect(out.hits).toEqual([
      ['w1.0.0', 5],
      ['f2', 1],
    ]);
    expect(out.boss).toBe(4);
    expect(batch.empty).toBe(true);
  });

  it('keeps hits for robots that have not shown up yet, for a little while', () => {
    const pending = new PendingHits(2);
    pending.add('w5.0.0', 3, 10);
    pending.add('w5.0.0', 2, 10.5);
    expect(pending.take('w5.0.0')).toBe(5);
    expect(pending.take('w5.0.0')).toBe(0);
    pending.add('f1', 1, 10);
    pending.expire(13);
    expect(pending.size).toBe(0);
  });

  it('only sends everyone back when every ship is down', () => {
    expect(allDown(false, [true])).toBe(false);
    expect(allDown(true, [false])).toBe(false);
    expect(allDown(false, [false])).toBe(true);
    expect(allDown(false, [false, false, true])).toBe(false); // one co-pilot still flying
    expect(allDown(false, [false, false, false])).toBe(true);
    expect(allDown(true, [false, false, false])).toBe(false);
  });

  it('aims robots at the closest ship still flying', () => {
    const a = { x: 100, y: 900 };
    const b = { x: 600, y: 900 };
    expect(closestShip({ x: 120, y: 100 }, [a, b])).toBe(a);
    expect(closestShip({ x: 700, y: 100 }, [a, b])).toBe(b);
    expect(closestShip({ x: 120, y: 100 }, [null, b])).toBe(b);
    expect(closestShip({ x: 120, y: 100 }, [null, null])).toBeNull();
  });
});

describe('co-op with up to four pilots', () => {
  it('has four seats, the host in seat 0', () => {
    expect(MAX_PILOTS).toBe(4);
    expect(HOST_SEAT).toBe(0);
  });

  it('uses Cadet for the robots if any pilot is a cadet', () => {
    expect(worldDifficulty('ace', 'ace', 'ace', 'ace')).toBe('ace');
    expect(worldDifficulty('ace', 'ace', 'ace', 'cadet')).toBe('cadet');
    expect(worldDifficulty('ace')).toBe('ace');
  });

  it('makes robots tougher with more pilots, but less than one more robot-load each', () => {
    expect(CREW_TOUGHNESS).toEqual([1, 1.4, 1.8, 2.2]);
    expect(crewToughness(1)).toBe(1);
    expect(crewToughness(2)).toBe(1.4);
    expect(crewToughness(3)).toBe(1.8);
    expect(crewToughness(4)).toBe(2.2);
    // Each pilot added makes robots tougher...
    for (let n = 2; n <= 4; n++) expect(crewToughness(n)).toBeGreaterThan(crewToughness(n - 1));
    // ...but robots still pop faster than flying alone, and faster with every pilot
    for (let n = 2; n <= 4; n++) expect(crewToughness(n) / n).toBeLessThan(crewToughness(n - 1) / (n - 1));
  });

  it('keeps toughness in range for odd pilot counts', () => {
    expect(crewToughness(0)).toBe(1);
    expect(crewToughness(9)).toBe(2.2);
  });

  it('multiplies toughness on top of the difficulty, and changes nothing else', () => {
    const ace = DIFFICULTY.ace;
    const before = ace.enemyArmor;
    const four = withCrewToughness(ace, 4);
    expect(four.enemyArmor).toBeCloseTo(before * 2.2);
    expect({ ...four, enemyArmor: before }).toEqual(ace);
    expect(withCrewToughness(ace, 1)).toEqual(ace);
    expect(ace.enemyArmor).toBe(before); // the original isn't changed
  });

  it("only listens to the host for what happens in everyone's level", () => {
    for (const type of ['start', 'picking', 'flyer', 'summon', 'bossMove', 'retry', 'clear'] as const) {
      expect(trusted(type, HOST_SEAT)).toBe(true);
      expect(trusted(type, 2)).toBe(false);
    }
    for (const type of ['tick', 'hello', 'ready', 'down', 'up', 'pause', 'resume', 'spark', 'quit'] as const) {
      expect(trusted(type, 3)).toBe(true);
    }
  });

  it('launches the host with every guest that is ready, known and on the same version', () => {
    expect(
      launchCrew([
        { seat: 3, ready: true, known: true, clash: false },
        { seat: 1, ready: true, known: true, clash: false },
        { seat: 2, ready: false, known: true, clash: false }, // in the Hangar
      ]),
    ).toEqual([0, 1, 3]);
    expect(launchCrew([{ seat: 1, ready: true, known: false, clash: false }])).toEqual([0]); // hasn't said hello yet
    expect(launchCrew([{ seat: 1, ready: true, known: true, clash: true }])).toEqual([0]); // needs an update
    expect(launchCrew([])).toEqual([0]);
  });

  it('lists the crew in a sentence', () => {
    expect(crewLine([])).toBe('');
    expect(crewLine(['Ann'])).toBe('Ann');
    expect(crewLine(['Ann', 'Bo'])).toBe('Ann and Bo');
    expect(crewLine(['Ann', 'Bo', 'Cy'])).toBe('Ann, Bo and Cy');
  });

  it('lines the ships up side by side, in seat order, and they all fit', () => {
    expect(startOffset(0, 1)).toBe(0);
    expect(startOffset(0, 0)).toBe(0);
    expect(startOffset(0, 2)).toBe(-120); // the host on the left, like always
    expect(startOffset(1, 2)).toBe(120);
    expect([0, 1, 2].map((i) => startOffset(i, 3))).toEqual([-240, 0, 240]);
    const four = [0, 1, 2, 3].map((i) => startOffset(i, 4));
    expect(four).toEqual([-270, -90, 90, 270]);
    for (const x of four) expect(Math.abs(x)).toBeLessThan(768 / 2 - 60); // on screen, with room for the wings
  });

  it('gives every seat its own color', () => {
    expect(new Set(SEAT_COLORS).size).toBe(4);
    expect(seatColor(2)).toBe(SEAT_COLORS[2]);
    expect(seatColor(7)).toMatch(/^#[0-9A-F]{6}$/); // never undefined
  });

  it('lets a guest fly on alone when its clock is too far from the host', () => {
    expect(outOfStep(0)).toBe(false);
    expect(outOfStep(OUT_OF_STEP_SECS - 0.1)).toBe(false);
    expect(outOfStep(OUT_OF_STEP_SECS + 0.1)).toBe(true);
    expect(outOfStep(-(OUT_OF_STEP_SECS + 0.1))).toBe(true);
  });

  it("fixes the boss only from the host's ticks", () => {
    const mine = { phase: 1, armor: 50 };
    const tick = { bossState: [1, 40] as [number, number] };
    expect(bossFixFromTick(HOST_SEAT, false, mine, tick)).toMatchObject({ phase: 1, armor: 40 });
    expect(bossFixFromTick(2, false, mine, tick)).toBeNull(); // another guest's boss doesn't count
    expect(bossFixFromTick(1, true, mine, tick)).toBeNull(); // the host's boss is the real one
    expect(bossFixFromTick(HOST_SEAT, false, mine, {})).toBeNull(); // no boss in that tick
  });

  it('keeps the game paused until nobody is pausing', () => {
    const votes = new PauseVotes();
    expect(votes.paused).toBe(false);
    votes.pause(2);
    votes.pause(0);
    votes.pause(2); // twice counts once
    expect(votes.paused).toBe(true);
    expect(votes.someoneElse(0)).toBe(2);
    expect(votes.someoneElse(2)).toBe(0);
    votes.resume(2);
    expect(votes.someoneElse(0)).toBeNull();
    expect(votes.has(0)).toBe(true);
    expect(votes.paused).toBe(true);
    votes.resume(0);
    expect(votes.paused).toBe(false);
    votes.pause(1);
    votes.clear();
    expect(votes.paused).toBe(false);
  });

  it('shows our own pause screen while we pause, else the first co-pilot we wait for', () => {
    const votes = new PauseVotes();
    expect(votes.screenFor(1)).toBeNull(); // playing
    votes.pause(3);
    expect(votes.screenFor(1)).toBe(3); // "Dee paused": we wait
    votes.pause(1);
    expect(votes.screenFor(1)).toBe('mine'); // we paused too: our screen, with Resume
    votes.resume(1);
    expect(votes.screenFor(1)).toBe(3); // we tapped Resume, but Dee is still pausing
    votes.resume(3);
    expect(votes.screenFor(1)).toBeNull();
  });

  it("adds up several co-pilots' hits on a robot that hasn't shown up yet", () => {
    const pending = new PendingHits(2);
    pending.add('w2.0.1', 3, 10); // from seat 1
    pending.add('w2.0.1', 4, 10.1); // from seat 2
    pending.add('w2.0.1', 1, 10.2); // from seat 3
    expect(pending.take('w2.0.1')).toBe(8);
  });

  it('aims robots at the closest of four ships, skipping ones that are rebooting', () => {
    const ships = [
      { x: 100, y: 900 },
      { x: 300, y: 900 },
      { x: 500, y: 900 },
      { x: 700, y: 900 },
    ];
    expect(closestShip({ x: 480, y: 100 }, ships)).toBe(ships[2]);
    expect(closestShip({ x: 480, y: 100 }, [ships[0]!, null, null, ships[3]!])).toBe(ships[3]);
  });
});
