import { describe, expect, it } from 'vitest';
import { formationSlots, mirrorX } from '../src/systems/formations';
import { pathOffset } from '../src/systems/paths';
import { LevelTimeline } from '../src/systems/timeline';
import { LEVELS } from '../src/data/levels';
import { ENEMIES } from '../src/data/enemies';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { BOSSES } from '../src/data/bosses';
import { WORLDS } from '../src/data/worlds';
import { SCENERY } from '../src/data/scenery';
import { SONGS } from '../src/data/music';
import type { Formation, Level } from '../src/data/types';

const FORMATIONS: Formation[] = ['single', 'line', 'v', 'arc', 'column', 'box', 'pincer', 'circle'];

describe('formations', () => {
  it.each(FORMATIONS)('%s gives one slot per robot', (f) => {
    expect(formationSlots(f, 5, 90)).toHaveLength(f === 'single' ? 1 : 5);
  });

  it.each(['line', 'v', 'arc', 'box', 'pincer'] as Formation[])('%s is symmetric left-to-right', (f) => {
    for (const n of [2, 3, 5, 6, 7]) {
      const xs = formationSlots(f, n, 90).map((s) => Math.round(s.x) + 0);
      const flipped = xs.map((x) => -x + 0);
      expect([...flipped].sort((a, b) => a - b)).toEqual([...xs].sort((a, b) => a - b));
    }
  });

  it('a V has its leader in front and wings trailing behind', () => {
    const [leader, ...wings] = formationSlots('v', 5, 100);
    expect(leader).toEqual({ x: 0, y: 0 });
    for (const wing of wings) expect(wing.y).toBeLessThan(0);
  });

  it('mirrors across the middle of the screen', () => {
    expect(mirrorX(200, 768)).toBe(568);
    expect(mirrorX(384, 768)).toBe(384);
  });
});

describe('paths', () => {
  it('mirrored paths move as reflections', () => {
    for (const path of ['sway', 'swoop', 'hover', 'zigzag', 'cross'] as const) {
      for (const t of [0.5, 1.7, 3.2]) {
        const a = pathOffset(path, t, { speed: 200, wobble: 50, side: 1 });
        const b = pathOffset(path, t, { speed: 200, wobble: 50, side: -1 });
        expect(b.x).toBeCloseTo(-a.x);
        expect(b.y).toBeCloseTo(a.y);
      }
    }
  });

  it('a swooper dives in and then turns back up', () => {
    const p = { speed: 300, wobble: 0, side: 1 as const };
    const early = pathOffset('swoop', 1, p).y;
    const deepest = pathOffset('swoop', 4.27, p).y;
    const late = pathOffset('swoop', 7, p).y;
    expect(deepest).toBeGreaterThan(early);
    expect(late).toBeLessThan(deepest);
  });

  it('a diver rushes in, stops to shoot, then rushes on', () => {
    const p = { speed: 260, wobble: 0, side: 1 as const };
    expect(pathOffset('dive', 0.5, p).y).toBeCloseTo(130);
    expect(pathOffset('dive', 1.2, p).y).toBeCloseTo(260); // stopped
    expect(pathOffset('dive', 1.8, p).y).toBeCloseTo(260); // still stopped
    expect(pathOffset('dive', 3, p).y).toBeGreaterThan(400); // gone again
  });
});

const tinyLevel: Level = {
  id: 'test', name: 'Test', world: 'rustfall', lengthSecs: 30, checkpoints: [10, 20],
  scenery: 'rustfall-day', music: 'rustfall', intro: '', clearLine: '',
  flyers: { enemies: ['rustfall-drone'], every: [2, 2], quietNear: 1 },
  waves: [
    { at: 5, enemy: 'rustfall-drone', count: 1, formation: 'single', path: 'straight', x: 384 },
    { at: 1, enemy: 'rustfall-drone', count: 1, formation: 'single', path: 'straight', x: 384 },
    { at: 15, enemy: 'rustfall-drone', count: 1, formation: 'single', path: 'straight', x: 384 },
  ],
};

describe('level timeline', () => {
  it('sends each wave once, in time order', () => {
    const tl = new LevelTimeline(tinyLevel, 0, 1, () => 0.5);
    const sent: number[] = [];
    for (let i = 0; i < 20 * 60; i++) sent.push(...tl.update(1 / 60).waves.map((w) => w.at));
    expect(sent).toEqual([1, 5, 15]);
    expect(tl.allWavesSent).toBe(true);
  });

  it('reports checkpoints as they pass', () => {
    const tl = new LevelTimeline(tinyLevel, 0, 1, () => 0.5);
    const passed: number[] = [];
    for (let i = 0; i < 25 * 10; i++) {
      const cp = tl.update(0.1).checkpoint;
      if (cp !== null) passed.push(cp);
    }
    expect(passed).toEqual([10, 20]);
  });

  it('starting from a checkpoint skips the earlier waves', () => {
    const tl = new LevelTimeline(tinyLevel, 10, 1, () => 0.5);
    const sent: number[] = [];
    for (let i = 0; i < 100; i++) sent.push(...tl.update(0.1).waves.map((w) => w.at));
    expect(sent).toEqual([15]);
    expect(tl.checkpointBefore(17)).toBe(10);
    expect(tl.checkpointBefore(3)).toBe(0);
  });

  it('keeps random flyers away from big waves', () => {
    const tl = new LevelTimeline(tinyLevel, 0, 1, () => 0.5);
    const flyerTimes: number[] = [];
    for (let i = 0; i < 20 * 60; i++) if (tl.update(1 / 60).flyer) flyerTimes.push(tl.time);
    expect(flyerTimes.length).toBeGreaterThan(0);
    for (const t of flyerTimes) {
      for (const w of tinyLevel.waves) expect(Math.abs(w.at - t)).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('boss timeline', () => {
  const bossLevel: Level = { ...tinyLevel, boss: 'rustfall-scrapjaw' };

  it('sends the boss once, when the waves are over', () => {
    const tl = new LevelTimeline(bossLevel, 0, 1, () => 0.5);
    let sent = 0;
    let at = 0;
    for (let i = 0; i < 40 * 60; i++) {
      if (tl.update(1 / 60).boss) {
        sent++;
        at = tl.time;
      }
    }
    expect(sent).toBe(1);
    expect(at).toBeGreaterThanOrEqual(bossLevel.lengthSecs);
    expect(at).toBeLessThan(bossLevel.lengthSecs + 0.05);
  });

  it('a level without a boss never sends one', () => {
    const tl = new LevelTimeline(tinyLevel, 0, 1, () => 0.5);
    for (let i = 0; i < 40 * 60; i++) expect(tl.update(1 / 60).boss).toBe(false);
  });
});

describe('game data', () => {
  const enemyIds = new Set(ENEMIES.map((e) => e.id));

  it.each(LEVELS.map((l) => [l.id, l] as const))('level %s only uses robots that exist', (_id, level) => {
    for (const w of level.waves) expect(enemyIds.has(w.enemy), w.enemy).toBe(true);
    for (const e of level.flyers.enemies) expect(enemyIds.has(e), e).toBe(true);
  });

  it.each(LEVELS.map((l) => [l.id, l] as const))('level %s has its waves and checkpoints inside its length', (_id, level) => {
    for (const w of level.waves) expect(w.at).toBeLessThan(level.lengthSecs);
    for (const cp of level.checkpoints) expect(cp).toBeLessThan(level.lengthSecs);
    // Boss levels are shorter, because the boss fight comes after the waves. Secret levels break the rules.
    const secret = WORLDS.some((w) => w.secretLevels?.includes(level.id));
    expect(level.lengthSecs).toBeGreaterThanOrEqual(level.boss || secret ? 60 : 150);
    expect(level.lengthSecs).toBeLessThanOrEqual(300);
  });

  it.each(LEVELS.map((l) => [l.id, l] as const))('level %s has real scenery, music and boss', (_id, level) => {
    expect(SCENERY[level.scenery], level.scenery).toBeDefined();
    expect(SONGS.map((s) => s.id)).toContain(level.music);
    if (level.boss) expect(BOSSES.map((b) => b.id)).toContain(level.boss);
    for (const line of [level.intro, level.clearLine]) expect(line.split(/\s+/).length, line).toBeLessThanOrEqual(12);
  });

  it('every level is in a world, exactly once (on the trail or as a secret)', () => {
    const inWorlds = WORLDS.flatMap((w) => [...w.levels, ...(w.secretLevels ?? [])]);
    expect([...inWorlds].sort()).toEqual(LEVELS.map((l) => l.id).sort());
  });

  it('bosses only call in robots that exist, and keep their lines short', () => {
    for (const boss of BOSSES) {
      expect(boss.intro.split(/\s+/).length).toBeLessThanOrEqual(12);
      for (const phase of boss.phases) {
        expect(phase.line.split(/\s+/).length, phase.line).toBeLessThanOrEqual(12);
        for (const a of phase.attacks) if (a.kind === 'summon') expect(enemyIds.has(a.enemy), a.enemy).toBe(true);
      }
    }
  });

  it('every Nose Cannon and Tail Gun mode has exactly 11 power levels', () => {
    for (const nose of NOSE_CANNONS) expect(nose.levels, nose.id).toHaveLength(11);
    for (const tail of TAIL_GUNS) for (const mode of tail.modes) expect(mode.levels, tail.id).toHaveLength(11);
  });
});
