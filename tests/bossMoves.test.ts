/**
 * SIGNATURE MOVES: the rules for a boss's big tricks (src/systems/bossMoves.ts).
 * Every move warns first, Cadets get longer warnings and slower moves, plans
 * stay on the screen, and a sweep's gap really is safe.
 */
import { describe, expect, it } from 'vitest';
import { DIFFICULTY, SUPERNOVA } from '../src/data/difficulty';
import type { BossPhase, SignatureMove } from '../src/data/types';
import {
  MOVES,
  type Field,
  chargeAt,
  isSignature,
  lungeOut,
  moveFrom,
  moveLength,
  moveSlots,
  moveStage,
  moveTiming,
  planMove,
  sweepGap,
  sweepHits,
  sweepY,
  warnSecs,
} from '../src/systems/bossMoves';

/** The iPad's field: 768 wide, the ship can fly down to 816. */
const FIELD: Field = { w: 768, floor: 816 };
const CADET = DIFFICULTY.cadet.bulletSpeed;
const ACE = DIFFICULTY.ace.bulletSpeed;
const SUPERNOVA_ACE = ACE * SUPERNOVA.bulletSpeed;

/** A pretend Math.random that always gives the same numbers. */
function fakeRandom(...values: number[]): () => number {
  let i = 0;
  return () => values[i++ % values.length];
}

const LUNGE: SignatureMove = { kind: 'lunge', every: [5, 7], reach: 560, sprite: 'jaw', from: { x: 0, y: 120 } };
const SWEEP: SignatureMove = { kind: 'sweep', every: [7, 9], gap: 210, color: 0x9b8cff };
const CHARGE: SignatureMove = { kind: 'charge', every: [7, 9] };
const DROP: SignatureMove = { kind: 'drop', every: [7, 9], sprite: 'junk', count: 3, shots: 6 };
const ALL = [LUNGE, SWEEP, CHARGE, DROP];

/** Plans a move for a boss at the top middle, aiming at a ship near the bottom. */
function plan(move: SignatureMove, pace: number, rand = fakeRandom(0.5)) {
  const boss = { x: 384, y: 190, radius: 150 };
  const from = moveFrom(move, boss, null);
  const p = planMove(move, { from, target: [300, 734], radius: boss.radius, field: FIELD, pace, rand });
  return { from, plan: p, timing: moveTiming(move, p, from, FIELD) };
}

describe('warnings', () => {
  it('always warn for 0.6 to 1 second', () => {
    for (const pace of [0, CADET, 1, ACE, SUPERNOVA_ACE, 3]) {
      expect(warnSecs(pace)).toBeGreaterThanOrEqual(0.6);
      expect(warnSecs(pace)).toBeLessThanOrEqual(1.0);
    }
  });

  it('warn longer on Cadet than on Ace, and shortest in Supernova', () => {
    expect(warnSecs(CADET)).toBeGreaterThan(warnSecs(ACE));
    expect(warnSecs(ACE)).toBeGreaterThanOrEqual(warnSecs(SUPERNOVA_ACE));
    expect(warnSecs(CADET)).toBeGreaterThanOrEqual(0.9);
  });

  it('come first in every move, before anything can touch you', () => {
    for (const move of ALL) {
      const { timing } = plan(move, CADET);
      expect(timing.warn, move.kind).toBe(warnSecs(CADET));
      expect(moveStage(0, timing).stage).toBe('warn');
      expect(moveStage(timing.warn - 0.01, timing).stage).toBe('warn');
      expect(moveStage(timing.warn + 0.01, timing).stage).toBe('go');
    }
  });
});

describe('pace', () => {
  it('makes every move take longer on Cadet than on Ace', () => {
    for (const move of ALL) {
      expect(moveLength(plan(move, CADET).timing), move.kind).toBeGreaterThan(moveLength(plan(move, ACE).timing));
    }
  });

  it('gives Cadets a wider gap in a sweep', () => {
    expect(sweepGap(200, CADET)).toBeGreaterThan(sweepGap(200, ACE));
    expect(sweepGap(200, CADET)).toBeGreaterThan(200);
    expect(sweepGap(200, 10)).toBe(180); // never narrower than 90%
  });

  it('keeps each move short enough that the boss gets back to its other attacks', () => {
    for (const move of ALL) expect(moveLength(plan(move, CADET).timing), move.kind).toBeLessThan(5);
  });
});

describe('the steps of a move', () => {
  it('goes warn, go, hold, back, then done', () => {
    const t = { warn: 1, go: 0.5, hold: 0.3, back: 1 };
    expect(moveStage(0.5, t)).toEqual({ stage: 'warn', k: 0.5 });
    expect(moveStage(1.25, t)).toEqual({ stage: 'go', k: 0.5 });
    expect(moveStage(1.6, t).stage).toBe('hold');
    expect(moveStage(2.3, t).stage).toBe('back');
    expect(moveStage(3, t).stage).toBe('done');
    expect(moveLength(t)).toBeCloseTo(2.8);
  });

  it('shoots a lunge out fast and reels it back in', () => {
    expect(lungeOut('warn', 0.9)).toBe(0);
    expect(lungeOut('go', 0.5)).toBeGreaterThan(0.5); // more than halfway at half time: fast
    expect(lungeOut('hold', 0.2)).toBe(1);
    expect(lungeOut('back', 0.25)).toBe(0.75);
    expect(lungeOut('done', 1)).toBe(0);
  });

  it('reels a lunge back slower than it shot out', () => {
    const { timing } = plan(LUNGE, 1);
    expect(timing.back).toBeGreaterThan(timing.go);
  });

  it('lines a charge up during the warning, dives, and floats back', () => {
    expect(chargeAt('warn', 0.5)).toEqual({ slide: 0.5, dive: 0 });
    expect(chargeAt('go', 1)).toEqual({ slide: 1, dive: 1 });
    expect(chargeAt('hold', 0.3).dive).toBe(1);
    expect(chargeAt('back', 1)).toEqual({ slide: 0, dive: 0 });
  });

  it('floats a charging boss back up slower than it dived', () => {
    const { timing } = plan(CHARGE, 1);
    expect(timing.back).toBeGreaterThan(timing.go);
  });

  it('lets dropped mines blink on the ground longer than the warning', () => {
    const { timing } = plan(DROP, CADET);
    expect(timing.hold).toBeGreaterThan(timing.warn);
    expect(timing.hold).toBeCloseTo(MOVES.dropFuse * timing.warn);
  });

  it('sweeps the beam from under the boss to past the ship', () => {
    expect(sweepY('warn', 0.5, 300, FIELD)).toBe(300);
    expect(sweepY('go', 0, 300, FIELD)).toBe(300);
    expect(sweepY('go', 1, 300, FIELD)).toBe(FIELD.floor + 60);
  });
});

describe('plans', () => {
  it('aims a lunge at the ship, but never further than the chain reaches', () => {
    const { from, plan: p } = plan(LUNGE, 1);
    const reach = Math.hypot(p.at[0][0] - from[0], p.at[0][1] - from[1]);
    expect(reach).toBeLessThanOrEqual(LUNGE.kind === 'lunge' ? LUNGE.reach : 0);
    expect(p.at[0][1]).toBeGreaterThan(from[1]); // down, toward the ship
    const short: SignatureMove = { ...LUNGE, reach: 200 };
    const s = plan(short, 1);
    expect(Math.hypot(s.plan.at[0][0] - s.from[0], s.plan.at[0][1] - s.from[1])).toBeCloseTo(200);
  });

  it('puts the whole of a sweep gap on the screen, wherever it lands', () => {
    for (const r of [0, 0.5, 0.999]) {
      for (const pace of [CADET, ACE]) {
        const { plan: p } = plan(SWEEP, pace, fakeRandom(r));
        const half = sweepGap(210, pace) / 2;
        expect(p.at[0][0] - half).toBeGreaterThanOrEqual(0);
        expect(p.at[0][0] + half).toBeLessThanOrEqual(FIELD.w);
      }
    }
  });

  it('keeps a charging boss on the screen, above the bottom', () => {
    for (const target of [
      [0, 900],
      [768, 900],
      [384, 300],
    ] as [number, number][]) {
      const boss = { x: 384, y: 190, radius: 150 };
      const p = planMove(CHARGE, { from: [384, 190], target, radius: 150, field: FIELD, pace: 1, rand: Math.random });
      const [x, y] = p.at[0];
      expect(x - boss.radius * 0.8).toBeGreaterThanOrEqual(0);
      expect(x + boss.radius * 0.8).toBeLessThanOrEqual(FIELD.w);
      expect(y).toBeLessThanOrEqual(FIELD.floor);
      expect(y).toBeGreaterThan(boss.y); // it always really dives
    }
  });

  it('spreads dropped mines across the lanes, between the boss and the ship', () => {
    const { from, plan: p } = plan(DROP, 1, fakeRandom(0, 1, 0.5, 0.2, 0.9, 0.7));
    expect(p.at).toHaveLength(3);
    const xs = p.at.map(([x]) => x);
    expect(xs[0]).toBeLessThan(xs[1]);
    expect(xs[1]).toBeLessThan(xs[2]);
    for (const [x, y] of p.at) {
      expect(x).toBeGreaterThanOrEqual(50);
      expect(x).toBeLessThanOrEqual(FIELD.w - 50);
      expect(y).toBeGreaterThan(from[1]);
      expect(y).toBeLessThan(FIELD.floor);
    }
  });

  it('carries the pace, so both co-op iPads time the move the same', () => {
    for (const move of ALL) {
      const { from, plan: p } = plan(move, ACE);
      expect(p.pace).toBe(ACE);
      // The guest works out the same timing from the plan alone
      expect(moveTiming(move, { at: p.at, pace: p.pace }, from, FIELD)).toEqual(moveTiming(move, p, from, FIELD));
    }
  });
});

describe('a sweep gap', () => {
  const beam = 500;
  it('is safe in the middle and hits outside it', () => {
    expect(sweepHits(beam, 384, 200, { x: 384, y: beam, r: 20 })).toBe(false);
    expect(sweepHits(beam, 384, 200, { x: 470, y: beam, r: 20 })).toBe(false);
    expect(sweepHits(beam, 384, 200, { x: 500, y: beam, r: 20 })).toBe(true);
    expect(sweepHits(beam, 384, 200, { x: 100, y: beam, r: 20 })).toBe(true);
  });

  it('only hits a ship the beam is touching right now', () => {
    expect(sweepHits(beam, 384, 200, { x: 100, y: beam + 100, r: 20 })).toBe(false);
    expect(sweepHits(beam, 384, 200, { x: 100, y: beam + MOVES.sweepThick / 2 + 19, r: 20 })).toBe(true);
  });
});

describe('move slots', () => {
  it("numbers the boss's own moves first, then its parts' moves", () => {
    const phase: BossPhase = {
      armor: 100,
      sprite: 'boss',
      move: { y: 190, range: 100, rate: 0.5 },
      line: 'Test!',
      parts: [
        { id: 'left', sprite: 'p', x: -100, y: 100, hitRadius: 30, share: 0.1, attack: LUNGE },
        { id: 'gun', sprite: 'p', x: 0, y: 140, hitRadius: 30, share: 0.1, attack: { kind: 'aimed', every: [1, 2], bulletSpeed: 300 } },
        { id: 'right', sprite: 'p', x: 100, y: 100, hitRadius: 30, share: 0.1, attack: LUNGE },
      ],
      attacks: [{ kind: 'spread', every: [1, 2], bulletSpeed: 250, count: 3, angle: 12 }, SWEEP],
    };
    expect(moveSlots(phase).map((s) => [s.move.kind, s.part])).toEqual([
      ['sweep', null],
      ['lunge', 'left'],
      ['lunge', 'right'],
    ]);
  });

  it('knows a signature move from plain bullets', () => {
    for (const move of ALL) expect(isSignature(move)).toBe(true);
    expect(isSignature({ kind: 'ring', every: [1, 2], bulletSpeed: 200, count: 8 })).toBe(false);
    expect(isSignature({ kind: 'summon', every: [8, 10], enemy: 'x', count: 2, formation: 'line', path: 'sway' })).toBe(false);
  });
});
