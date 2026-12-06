/**
 * ENDLESS PLAN: Endless is built only from what the worlds already have
 * (their waves, set pieces, flyers, ground targets, scenery, songs and
 * bosses), every world's robots are evened out to about the same toughness,
 * and the guards rotate so you meet every boss.
 */
import { describe, expect, it } from 'vitest';
import { getBoss, getEnemy, getGroundTarget, getScenery, getSong } from '../src/data/registry';
import type { SetPieceName } from '../src/data/types';
import { WORLD_MODULES } from '../src/data/worlds';
import {
  ENDLESS_WORLDS,
  ENDLESS_WORLD_LIST,
  EVEN_OUT,
  MAX_FORMATION,
  SKIPPED_BOSSES,
  chunksOf,
  endlessLevel,
  growWave,
  seededRng,
  stretchAt,
} from '../src/systems/endlessPlan';

describe('the worlds in Endless', () => {
  it('are every campaign world plus the secret world and the Far Rift, in campaign order', () => {
    expect(ENDLESS_WORLDS).toEqual(WORLD_MODULES.map((m) => m.world.id));
  });

  it('each bring waves, flyers, ground targets, scenery and at least one guard', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      expect(w.chunks.length, w.id).toBeGreaterThan(15); // (the Junk Dimension has just one trail level)
      expect(w.flyers.length, w.id).toBeGreaterThan(0);
      expect(w.ground.length, w.id).toBe(3);
      expect(w.looks.length, w.id).toBeGreaterThan(1);
      expect(w.bosses.length, w.id).toBeGreaterThan(0);
    }
  });

  it("only use robots that exist, and never secret robots or Supernova-only waves", () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const chunk of w.chunks) {
        for (const wave of chunk.waves) {
          expect(() => getEnemy(wave.enemy)).not.toThrow();
          expect(wave.tag).toBeUndefined();
          expect(wave.supernovaOnly).toBeFalsy();
        }
      }
      for (const id of w.flyers) expect(() => getEnemy(id)).not.toThrow();
      for (const id of w.ground) expect(() => getGroundTarget(id)).not.toThrow();
    }
  });

  it('chunks start at 0, are in time order, and are short', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const chunk of w.chunks) {
        expect(chunk.waves[0].at).toBe(0);
        for (let i = 1; i < chunk.waves.length; i++) expect(chunk.waves[i].at).toBeGreaterThanOrEqual(chunk.waves[i - 1].at);
        expect(chunk.length).toBeLessThanOrEqual(8);
      }
    }
  });

  it("keeps each set piece's waves together in one chunk", () => {
    const level = {
      ...endlessLevel(stretchAt(0, 1)),
      waves: [
        { at: 10, enemy: 'rustfall-drone', count: 3, formation: 'line' as const, path: 'cross' as const, x: 0, setPiece: 'crossfire' as const },
        { at: 12.5, enemy: 'rustfall-drone', count: 3, formation: 'line' as const, path: 'cross' as const, x: 0, setPiece: 'crossfire' as const },
        { at: 20, enemy: 'rustfall-drone', count: 5, formation: 'v' as const, path: 'sway' as const, x: 384 },
        { at: 20.5, enemy: 'rustfall-swooper', count: 4, formation: 'line' as const, path: 'swoop' as const, x: 200 },
        { at: 30, enemy: 'rustfall-glint', count: 1, formation: 'single' as const, path: 'sway' as const, x: 200, tag: 'glint' },
      ],
    };
    const chunks = chunksOf([level]);
    expect(chunks).toHaveLength(2); // the crossfire, then the two close waves (the secret robot is left out)
    expect(chunks[0].waves.map((w) => w.at)).toEqual([0, 2.5]);
    expect(chunks[1].waves.map((w) => w.at)).toEqual([0, 0.5]);
  });

  it('bring set pieces from all over the galaxy', () => {
    const pieces = new Set<SetPieceName>();
    for (const w of ENDLESS_WORLD_LIST) for (const c of w.chunks) for (const wave of c.waves) if (wave.setPiece) pieces.add(wave.setPiece);
    for (const name of ['crossfire', 'wall', 'snipers', 'rush', 'minefield', 'escort', 'ambush', 'conveyor', 'bombing-run'] as const) {
      expect(pieces.has(name), name).toBe(true);
    }
  });

  it('use scenery and songs that exist (never upside-down or lightning scenery)', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const look of w.looks) {
        const s = getScenery(look.scenery);
        expect(s.reverse).toBeFalsy();
        expect(s.light).not.toBe('lightning');
        expect(() => getSong(look.music)).not.toThrow();
      }
    }
  });
});

describe('evening out toughness', () => {
  /** The average armor of the robots a world's trail levels send (each robot counted once per appearance). */
  function averageArmor(worldId: string): number {
    const mod = WORLD_MODULES.find((m) => m.world.id === worldId)!;
    let total = 0;
    let count = 0;
    for (const level of mod.levels.filter((l) => mod.world.levels.includes(l.id))) {
      for (const w of level.waves.filter((wave) => !wave.tag && !wave.supernovaOnly)) {
        const n = w.count * (w.mirror ? 2 : 1);
        total += getEnemy(w.enemy).armor * n;
        count += n;
      }
    }
    return total / count;
  }

  it('makes every world as tough as the Far Rift, give or take 15%', () => {
    const farRift = averageArmor('far-rift');
    for (const id of ENDLESS_WORLDS) {
      const evened = averageArmor(id) * EVEN_OUT[id];
      expect(evened / farRift, id).toBeGreaterThan(0.85);
      expect(evened / farRift, id).toBeLessThan(1.15);
    }
  });
});

describe('stretches and guards', () => {
  it('go round the worlds in order', () => {
    const ids = Array.from({ length: 10 }, (_, i) => stretchAt(i, 42).world.id);
    expect(ids).toEqual([...ENDLESS_WORLDS, ENDLESS_WORLDS[0], ENDLESS_WORLDS[1]]);
  });

  it('are the same for the same seed', () => {
    for (let i = 0; i < 12; i++) expect(stretchAt(i, 7)).toEqual(stretchAt(i, 7));
  });

  it('pick different scenery on different runs', () => {
    const looks = new Set(Array.from({ length: 30 }, (_, seed) => stretchAt(0, seed).scenery));
    expect(looks.size).toBeGreaterThan(1);
  });

  it('never use the two story finales, and use every other boss within two laps', () => {
    const met = new Set<string>();
    for (let i = 0; i < ENDLESS_WORLDS.length * 2; i++) {
      const boss = stretchAt(i, 3).boss;
      expect(SKIPPED_BOSSES).not.toContain(boss);
      expect(() => getBoss(boss)).not.toThrow();
      met.add(boss);
    }
    const all = WORLD_MODULES.filter((m) => ENDLESS_WORLDS.includes(m.world.id)).flatMap((m) => m.bosses.map((b) => b.id));
    for (const id of all.filter((b) => !SKIPPED_BOSSES.includes(b))) expect(met.has(id), id).toBe(true);
  });

  it('swap between a world’s small and big guard', () => {
    // Rustfall: the Magnet Crane (2 phases) first, Scrapjaw (3 phases) on the next lap
    expect(stretchAt(0, 1).boss).toBe('rustfall-magnet-crane');
    expect(stretchAt(ENDLESS_WORLDS.length, 1).boss).toBe('rustfall-scrapjaw');
  });
});

describe('heat makes formations grow', () => {
  const v = { at: 0, enemy: 'rustfall-drone', count: 5, formation: 'v' as const, path: 'sway' as const, x: 384 };

  it('adds robots to plain formations, up to a limit', () => {
    expect(growWave(v, 2).count).toBe(7);
    expect(growWave({ ...v, count: 9 }, 3).count).toBe(MAX_FORMATION);
    expect(growWave(v, 0)).toBe(v);
  });

  it('leaves set pieces and single robots alone (a wall keeps its gap)', () => {
    expect(growWave({ ...v, setPiece: 'wall' }, 3).count).toBe(5);
    expect(growWave({ ...v, formation: 'single', count: 1 }, 3).count).toBe(1);
  });
});

describe('seeded random numbers', () => {
  it('repeat for the same seed and stay between 0 and 1', () => {
    const a = seededRng(99);
    const b = seededRng(99);
    for (let i = 0; i < 100; i++) {
      const n = a();
      expect(n).toBe(b());
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });
});
