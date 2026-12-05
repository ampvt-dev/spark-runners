/**
 * GROUND TARGETS (src/systems/groundTargets.ts): scrap heaps, gun turrets and
 * little bases that sit on the ground and scroll past with it.
 *
 * Also checks every level: it has a few set pieces and some ground targets,
 * and they make sense (real targets, real pictures, on the screen, in time).
 */
import { describe, expect, it } from 'vitest';
import { GROUND_START_GAP, GroundPlan, HEAP_SPARK_CHANCE, canBeHit, groundRobot, groundRobotId, groundStartY } from '../src/systems/groundTargets';
import { GROUND_TARGETS, LEVELS, WORLD_MODULES } from '../src/data/worlds';
import { ASSETS } from '../src/data/assets';
import { getEnemy, getGroundTarget } from '../src/data/registry';
import { groundMaker } from '../src/data/worlds/ground';
import { GAME_H } from '../src/systems/screenLayout';
import type { GroundTarget, Level } from '../src/data/types';

const heap = GROUND_TARGETS.find((t) => t.kind === 'heap')!;
const turret = GROUND_TARGETS.find((t) => t.kind === 'turret')!;
const base = GROUND_TARGETS.find((t) => t.kind === 'base')!;

describe('a ground target in the game', () => {
  it('is a ground robot that never moves by itself, so it scrolls with the ground and touching it never hurts', () => {
    for (const t of GROUND_TARGETS) {
      const r = groundRobot(t);
      expect(r.ground, t.id).toBe(true); // ground robots never crash into the ship (LevelScene skips them)
      expect(r.speed).toBe(0);
      expect(r.wobble).toBe(0);
      expect(r.armor).toBe(t.armor);
      expect(r.hitRadius).toBe(t.hitRadius);
    }
  });

  it('heaps never shoot and sometimes drop a Spark shard; turrets aim their gun; bases always drop a power-up', () => {
    expect(groundRobot(heap).attack.kind).toBe('none');
    expect(groundRobot(heap).drops).toEqual([{ kind: 'spark-shard', chance: HEAP_SPARK_CHANCE }]);
    expect(groundRobot(turret).turret).toBe(turret.gun);
    expect(groundRobot(turret).attack.kind).not.toBe('none');
    expect(groundRobot(base).drops).toEqual([{ kind: 'power', chance: 1 }]);
    expect(groundRobot(base).attack.kind).not.toBe('none');
  });

  it('can be found by id, as a target and as a robot (so co-op and hits work like any robot)', () => {
    for (const t of GROUND_TARGETS) {
      expect(getGroundTarget(t.id)).toBe(t);
      expect(getEnemy(t.id).ground).toBe(true);
    }
  });

  it('a world shortcut adds the world name to short target names', () => {
    expect(groundMaker('frostline')(20, 'snow-fort', 150)).toEqual({ at: 20, target: 'frostline-snow-fort', x: 150 });
  });
});

describe('a level’s ground plan', () => {
  const level = {
    ground: [
      { at: 30, target: 'b', x: 600 },
      { at: 10, target: 'a', x: 200 },
      { at: 50, target: 'c', x: 200 },
    ],
  } as unknown as Level;

  it('sends each target once, in time order, named g0, g1, g2 (the same on both co-op iPads)', () => {
    const plan = new GroundPlan(level);
    expect(plan.due(5)).toEqual([]);
    expect(plan.due(12)).toEqual([{ target: 'a', x: 200, y: -GROUND_START_GAP, id: 'g0' }]);
    expect(plan.due(12)).toEqual([]);
    expect(plan.due(60).map((a) => a.id)).toEqual(['g1', 'g2']);
    expect(plan.allSent).toBe(true);
    expect(groundRobotId(2)).toBe('g2');
  });

  it('starting from a checkpoint skips the ones before it, but keeps their names', () => {
    const plan = new GroundPlan(level, 20);
    expect(plan.due(100).map((a) => [a.target, a.id])).toEqual([
      ['b', 'g1'],
      ['c', 'g2'],
    ]);
  });

  it('starts targets just above the screen, or just below it when the ground scrolls up', () => {
    expect(groundStartY(1)).toBeLessThan(0);
    expect(groundStartY(-1)).toBeGreaterThan(GAME_H);
    expect(new GroundPlan(level, 0, -1).due(10)[0].y).toBe(GAME_H + GROUND_START_GAP);
  });

  it('copes with a level that has no ground targets', () => {
    const plan = new GroundPlan({} as Level);
    expect(plan.due(999)).toEqual([]);
    expect(plan.allSent).toBe(true);
  });
});

describe('every world’s ground targets', () => {
  it('has a heap, a turret and a base, named after its world, with pictures on the designer’s list', () => {
    for (const m of WORLD_MODULES) {
      const mine = m.groundTargets ?? [];
      expect(mine.map((t) => t.kind).sort(), m.world.id).toEqual(['base', 'heap', 'turret']);
      for (const t of mine) {
        expect(t.id.startsWith(`${m.world.id}-`), t.id).toBe(true);
        for (const key of [t.sprite, t.gun].filter((k): k is string => !!k)) {
          expect(ASSETS.some((a) => a.key === key), key).toBe(true);
        }
      }
    }
  });

  it('follows the kinds: heaps never shoot, turrets have a gun, bases are the toughest', () => {
    for (const m of WORLD_MODULES) {
      const kind = (k: GroundTarget['kind']) => (m.groundTargets ?? []).find((t) => t.kind === k)!;
      expect(kind('heap').attack, m.world.id).toBeUndefined();
      expect(kind('turret').gun, m.world.id).toBeDefined();
      expect(kind('base').armor).toBeGreaterThan(kind('turret').armor);
      expect(kind('turret').armor).toBeGreaterThan(kind('heap').armor);
    }
  });

  it('gets tougher world after world along the campaign trail (the Junk Dimension is a gentle side trip)', () => {
    const trail = WORLD_MODULES.filter((m) => m.world.id !== 'junk-dimension');
    for (const kind of ['heap', 'turret', 'base'] as const) {
      const armor = trail.map((m) => m.groundTargets!.find((t) => t.kind === kind)!.armor);
      for (let i = 1; i < armor.length; i++) expect(armor[i], `${kind} in ${trail[i].world.id}`).toBeGreaterThan(armor[i - 1]);
    }
  });
});

describe('every level', () => {
  it.each(LEVELS.map((l) => [l.id, l] as const))('%s has at least 2 kinds of set piece', (_id, level) => {
    const kinds = new Set(level.waves.map((w) => w.setPiece).filter(Boolean));
    expect(kinds.size).toBeGreaterThanOrEqual(2);
  });

  it.each(LEVELS.map((l) => [l.id, l] as const))('%s has sensible ground targets', (id, level) => {
    const ground = level.ground ?? [];
    if (id !== 'rustfall-1') expect(ground.length).toBeGreaterThanOrEqual(3);
    // The level only ends once every wave is sent, so every target must scroll in before the last wave
    const lastWave = Math.max(...level.waves.map((w) => w.at));
    for (const spot of ground) {
      const target = getGroundTarget(spot.target);
      expect(target.id.startsWith(`${level.world}-`), spot.target).toBe(true); // its own world's targets
      expect(spot.at).toBeGreaterThan(0);
      expect(spot.at, spot.target).toBeLessThan(lastWave);
      expect(spot.x - target.hitRadius, spot.target).toBeGreaterThanOrEqual(0); // fully on the screen
      expect(spot.x + target.hitRadius, spot.target).toBeLessThanOrEqual(768);
    }
  });

  it('keeps the calm middle lane calm: most ground targets sit out toward the sides', () => {
    const spots = LEVELS.flatMap((l) => l.ground ?? []);
    const middle = spots.filter((s) => s.x > 280 && s.x < 490);
    expect(middle.length).toBeLessThanOrEqual(spots.length * 0.1);
  });

  it('starts gently: Junk Run only has a few heaps, which never shoot', () => {
    const run = LEVELS.find((l) => l.id === 'rustfall-1')!;
    for (const spot of run.ground ?? []) expect(getGroundTarget(spot.target).kind).toBe('heap');
  });

  it("can't be blasted until it scrolls onto the screen (strong guns shoot past the top)", () => {
    const g = { kind: groundRobot(heap) };
    expect(canBeHit({ ...g, y: groundStartY(1) })).toBe(false);
    expect(canBeHit({ ...g, y: groundStartY(-1) })).toBe(false); // upside-down levels start below
    expect(canBeHit({ ...g, y: 100 })).toBe(true);
    // Flying robots can still be hit anywhere, like before
    expect(canBeHit({ y: -50, kind: { ground: false } })).toBe(true);
    expect(canBeHit({ y: -50, kind: {} })).toBe(true);
  });
});
