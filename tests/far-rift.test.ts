/**
 * THE FAR RIFT (World 7, Supernova only): its levels, glitchy robots,
 * bosses, Static Prime's Spark shield, the story and the true ending,
 * Memory Chips 14 and 15, songs, scenery, pictures, and how it opens.
 */
import { describe, expect, it } from 'vitest';
import type { Level } from '../src/data/types';
import { ASSETS } from '../src/data/assets';
import { HULLS } from '../src/data/hulls';
import { PAINTS } from '../src/data/cosmetics';
import { MEMORY_CHIPS } from '../src/data/memoryChips';
import { SONGS } from '../src/data/music';
import { getBoss, getEnemy, getLevel, getStory } from '../src/data/registry';
import { BOSSES, ENEMIES, LEVELS, SCENERY, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { GLITCH_SECS, pathOffset } from '../src/systems/paths';
import { newProfile, type Progress } from '../src/systems/save';
import { MAX_WORDS, portraitKey, sideOf, wordCount } from '../src/systems/story';
import { FAR_RIFT_FINALE, FAR_RIFT_FIRST, LEGEND_HULL, GOLD_PAINT, unlockSupernova, supernovaClear, worldsFor } from '../src/systems/supernova';
import { isWorldOpen } from '../src/systems/galaxy';
import { isLevelOpen, openLevels, startsSupernovaWorld } from '../src/systems/unlocks';

const RIFT = ['far-rift-1', 'far-rift-2', 'far-rift-3', 'far-rift-4'];
const module = WORLD_MODULES.find((m) => m.world.id === 'far-rift')!;
const riftLevels = RIFT.map(getLevel);
const campaignLevels = LEVELS.filter((l) => l.world !== 'far-rift');
const progress = (levelsDone: string[], levelsOpen: string[] = []): Progress => ({ levelsDone, levelsOpen, secretsFound: [], memoryChips: [] });

/** How much robot armor a level sends per minute: a rough "how hard is it" number (same as the other world tests). */
function armorPerMinute(l: Level): number {
  const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
  const waves = l.waves.filter((w) => !w.supernovaOnly);
  const total = waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0);
  return (total / l.lengthSecs) * 60;
}

describe('the Far Rift world', () => {
  it('has four levels and is Supernova only', () => {
    expect(module.world.levels).toEqual(RIFT);
    expect(module.world.supernovaOnly).toBe(true);
    expect(module.levels.map((l) => l.id)).toEqual(RIFT);
  });

  it('comes after the campaign worlds (worlds only ever go on the END of the list)', () => {
    const ids = WORLDS.map((w) => w.id);
    expect(ids.indexOf('far-rift')).toBeGreaterThan(ids.indexOf('neon-bazaar'));
  });

  it('is harder than anything before it', () => {
    const hardest = Math.max(...campaignLevels.map(armorPerMinute));
    for (const l of riftLevels) expect(armorPerMinute(l), l.id).toBeGreaterThan(hardest);
  });

  it('uses only robots, bosses, songs and scenery that exist', () => {
    for (const l of riftLevels) {
      for (const w of l.waves) expect(() => getEnemy(w.enemy), `${l.id} ${w.enemy}`).not.toThrow();
      if (l.boss) expect(() => getBoss(l.boss!)).not.toThrow();
      expect(SONGS.some((s) => s.id === l.music), `${l.id} music`).toBe(true);
      expect(SCENERY[l.scenery], `${l.id} scenery`).toBeDefined();
      for (const id of [l.story?.before, l.story?.after]) if (id) expect(getStory(id).id).toBe(id);
    }
  });

  it('has a mini-boss in level 3 and Static Prime at the very end', () => {
    expect(getLevel('far-rift-3').boss).toBe('far-rift-loading-wheel');
    expect(getLevel(FAR_RIFT_FINALE).boss).toBe('far-rift-static-prime');
  });
});

describe('opening the Far Rift', () => {
  it('is hidden on the campaign galaxy map', () => {
    const p = newProfile(1, 'Nova', 'hero-1', 'cadet');
    expect(worldsFor(p, WORLDS).some((w) => w.id === 'far-rift')).toBe(false);
  });

  it("isn't opened by the trail, even with every other level cleared", () => {
    expect(startsSupernovaWorld(FAR_RIFT_FIRST, WORLDS)).toBe(true);
    const all = progress(campaignLevels.map((l) => l.id));
    expect(openLevels(all, WORLDS)).not.toContain(FAR_RIFT_FIRST);
    expect(isWorldOpen(all, WORLDS, module.world)).toBe(false);
  });

  it('opens when Emperor Null falls in Supernova, then level by level', () => {
    const p = newProfile(1, 'Nova', 'hero-1', 'cadet');
    p.campaignBeaten = true;
    unlockSupernova(p);
    supernovaClear(p, 'null-citadel-4');
    expect(isLevelOpen(p.supernova, WORLDS, FAR_RIFT_FIRST)).toBe(true);
    expect(isLevelOpen(p.supernova, WORLDS, 'far-rift-2')).toBe(false);
    p.supernova.levelsDone.push(FAR_RIFT_FIRST);
    expect(isLevelOpen(p.supernova, WORLDS, 'far-rift-2')).toBe(true);
  });
});

describe('the glitchy robots', () => {
  const robots = module.enemies;

  it('are new robots with their own pictures', () => {
    expect(robots.length).toBeGreaterThanOrEqual(6);
    for (const e of robots) {
      expect(e.id.startsWith('far-rift-'), e.id).toBe(true);
      expect(ASSETS.some((a) => a.key === e.sprite), e.sprite).toBe(true);
      if (e.turret) expect(ASSETS.some((a) => a.key === e.turret), e.turret).toBe(true);
    }
  });

  it('skip sideways in jumps on the glitch path (and always keep coming down)', () => {
    const p = { speed: 100, wobble: 80, side: 1 as const };
    const xs = new Set<number>();
    for (let t = 0; t < GLITCH_SECS * 8; t += 0.1) {
      const at = pathOffset('glitch', t, p);
      xs.add(at.x);
      expect(at.y).toBeCloseTo(100 * t);
    }
    expect([...xs].sort((a, b) => a - b)).toEqual([-80, 0, 80]);
    expect(riftLevels.some((l) => l.waves.some((w) => w.path === 'glitch'))).toBe(true);
  });

  it('Spark Plugs never shoot and always drop a Spark shard', () => {
    const plug = getEnemy('far-rift-spark-plug');
    expect(plug.attack.kind).toBe('none');
    expect(plug.drops).toContainEqual({ kind: 'spark-shard', chance: 1 });
  });
});

describe('Static Prime', () => {
  const prime = getBoss('far-rift-static-prime');
  const last = prime.phases[prime.phases.length - 1];

  it('has four phases, each with its own picture, and gets no extra Supernova phase', () => {
    expect(prime.phases.length).toBe(4);
    prime.phases.forEach((ph, i) => expect(ph.sprite).toBe(`boss-far-rift-static-prime-${i + 1}`));
    expect(prime.supernovaPhase).toBe('none');
  });

  it('hides its last phase behind a shield only a Spark Burst breaks', () => {
    expect(prime.needsSparkBurst).toBe(true);
    expect(BOSSES.filter((b) => b.needsSparkBurst).map((b) => b.id)).toEqual(['far-rift-static-prime']);
  });

  it("can't softlock: the shield phase keeps calling Spark Plugs, often", () => {
    const plugs = last.attacks.find((a) => a.kind === 'summon' && a.enemy === 'far-rift-spark-plug');
    expect(plugs).toBeDefined();
    if (plugs?.kind === 'summon') expect(plugs.every[1]).toBeLessThanOrEqual(8);
    // And the level teaches Spark Plugs before the fight
    expect(getLevel(FAR_RIFT_FINALE).waves.some((w) => w.enemy === 'far-rift-spark-plug' && w.at < 10)).toBe(true);
  });

  it('every boss line is short enough', () => {
    for (const b of module.bosses) {
      expect(wordCount(b.intro), b.id).toBeLessThanOrEqual(MAX_WORDS);
      for (const ph of b.phases) expect(wordCount(ph.line), ph.line).toBeLessThanOrEqual(MAX_WORDS);
    }
  });
});

describe('the story and the true ending', () => {
  const scenes = module.story;

  it('keeps every line to 12 words or fewer', () => {
    for (const s of scenes) for (const l of s.lines) expect(wordCount(l.text), `${s.id}: ${l.text}`).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('has a story scene before and after every level, plus the opening and the true ending', () => {
    for (const l of riftLevels) expect(l.story?.before && l.story?.after).toBeTruthy();
    expect(scenes.map((s) => s.id)).toEqual(expect.arrayContaining(['far-rift-opens', 'far-rift-true-ending']));
    expect(STORY.filter((s) => s.id.startsWith('far-rift')).length).toBe(scenes.length);
  });

  it('lets Static Prime talk, from the right side, with its own portraits', () => {
    expect(scenes.some((s) => s.lines.some((l) => l.who === 'static'))).toBe(true);
    expect(sideOf('static')).toBe('right');
    for (const mood of ['neutral', 'happy', 'worried', 'panic'] as const) {
      const key = portraitKey('static', mood, 'hero-1');
      expect(ASSETS.some((a) => a.key === key), key).toBe(true);
    }
  });

  it('ends the game for real: everyone is free', () => {
    const end = getStory('far-rift-true-ending');
    expect(end.ending).toBeTruthy();
    expect(end.lines.some((l) => l.who === 'nul1')).toBe(true); // NUL-1, Emperor Null after his reboot
  });

  it('rewards a legendary hull (the toughest, zippiest ship) and a gold paint, at the END of their lists', () => {
    const hull = HULLS.find((h) => h.id === LEGEND_HULL)!;
    // It went on the end of the list when it was added (right after the Tin Turtle), and keeps that
    // place in save codes. The depth pass's world hulls came later, so they go after it.
    expect(HULLS.indexOf(hull)).toBe(HULLS.findIndex((h) => h.id === 'hull.tin-turtle') + 1);
    for (const later of HULLS.slice(HULLS.indexOf(hull) + 1)) expect(later.unlock.kind, later.id).toBe('level');
    expect(hull.unlock).toEqual({ kind: 'trueEnding' });
    for (const h of HULLS) {
      expect(hull.armor).toBeGreaterThanOrEqual(h.armor);
      expect(hull.speed).toBeGreaterThanOrEqual(h.speed);
    }
    const gold = PAINTS.find((p) => p.id === GOLD_PAINT)!;
    expect(PAINTS.filter((p) => !p.earn).at(-1)).toBe(gold); // (only earned paints came after it)
    for (const p of PAINTS.slice(PAINTS.indexOf(gold) + 1)) expect(p.earn, p.id).toBeDefined();
    expect(gold.reward).toBe('trueEnding');
  });
});

describe('Memory Chips 14 and 15', () => {
  const [c14, c15] = ['chip-14', 'chip-15'].map((id) => MEMORY_CHIPS.find((c) => c.id === id)!);

  it('are hidden in the Far Rift, at the END of the chip list', () => {
    expect(c14.levelId).toBe('far-rift-2');
    expect(c15.levelId).toBe('far-rift-4');
    expect(MEMORY_CHIPS.slice(-2)).toEqual([c14, c15]);
  });

  it('sit inside their level and keep lines short', () => {
    for (const c of [c14, c15]) {
      expect(c.at).toBeLessThan(getLevel(c.levelId).lengthSecs);
      for (const l of c.scene.lines) expect(wordCount(l.text), l.text).toBeLessThanOrEqual(MAX_WORDS);
    }
  });
});

describe('songs, scenery and pictures', () => {
  it('has five songs of its own', () => {
    expect(module.songs?.map((s) => s.id)).toEqual(['far-rift', 'channel-snow', 'buffer-zone', 'the-signal', 'static-prime']);
    expect(getBoss('far-rift-static-prime').music).toBe('static-prime');
  });

  it("crackles with static weather, and every picture it names is on the designer's list", () => {
    for (const [id, s] of Object.entries(module.scenery)) {
      expect(s.weather, id).toBe('static');
      for (const key of [s.ground, s.mid, ...(s.props ?? [])].filter((k): k is string => !!k)) {
        expect(ASSETS.some((a) => a.key === key), key).toBe(true);
      }
    }
  });

  it('lists its pictures under Priority 5', () => {
    for (const a of module.assets ?? []) expect((a as { priority: number }).priority).toBe(5);
  });
});

describe('the true ending', () => {
  it('only happens once, when Static Prime is beaten in Supernova', () => {
    const p = newProfile(1, 'Nova', 'hero-1', 'ace');
    p.campaignBeaten = true;
    unlockSupernova(p);
    expect(supernovaClear(p, 'far-rift-3')).toBeNull();
    expect(supernovaClear(p, FAR_RIFT_FINALE)).toBe('trueEnding');
    expect(p.supernova.trueEnding).toBe(true);
  });
});
