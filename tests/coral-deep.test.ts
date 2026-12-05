/**
 * CORAL DEEP (World 4): its levels, robots, bosses, secret, story, shop
 * parts and Memory Chips, and the trail that leads into it.
 *
 * Another world may be added before Coral Deep while it's being built, so
 * these tests find "the world before" by its place in the list, not by name.
 */
import { describe, expect, it } from 'vitest';
import type { Level } from '../src/data/types';
import { AVATARS } from '../src/data/names';
import { DIFFICULTY } from '../src/data/difficulty';
import { getItem } from '../src/data/registry';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';
import { MEMORY_CHIPS } from '../src/data/memoryChips';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { WINGBOTS } from '../src/data/wingbots';
import { BOSSES, ENEMIES, LEVELS, SCENERY, STORY, WORLDS, WORLD_MODULES, WORLD_SONGS } from '../src/data/worlds';
import { gunDrain, shieldDemand } from '../src/systems/energy';
import { buyItem, buyPowerLevel } from '../src/systems/hangar';
import { PULSE_SECS, pathOffset } from '../src/systems/paths';
import { newProfile, type Progress } from '../src/systems/save';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { isSecretLevel, newlyFoundSecrets, secretSource } from '../src/systems/secrets';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import { isLevelOpen, isUnlocked, isWorldFinale, nextLevel, openLevels, trail } from '../src/systems/unlocks';

const level = (id: string): Level => {
  const found = LEVELS.find((l) => l.id === id);
  if (!found) throw new Error(`No level ${id}`);
  return found;
};
const progress = (levelsDone: string[], levelsOpen: string[] = []): Progress => ({ levelsDone, levelsOpen, secretsFound: [], memoryChips: [] });

const CORAL = ['coral-deep-1', 'coral-deep-2', 'coral-deep-3', 'coral-deep-4'];
const coral = WORLD_MODULES.find((m) => m.world.id === 'coral-deep')!;
const place = WORLDS.findIndex((w) => w.id === 'coral-deep');
const before = WORLDS[place - 1]; // the world you play just before Coral Deep
const frostline = WORLDS.find((w) => w.id === 'frostline')!;
/** Every trail level before Coral Deep: what a pilot has cleared on arrival. */
const earlier = trail(WORLDS).slice(0, trail(WORLDS).indexOf('coral-deep-1'));

/** How much robot armor a level sends per minute: a rough "how hard is it" number. */
function armorPerMinute(l: Level): number {
  const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
  const total = l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0);
  return (total / l.lengthSecs) * 60;
}

/** All the boss phases' armor added up. */
const bossArmor = (id: string) => BOSSES.find((b) => b.id === id)!.phases.reduce((sum, p) => sum + p.armor, 0);

describe('Coral Deep, World 4', () => {
  it('comes after Frostline (and goes last, so old save codes still read right)', () => {
    expect(place).toBeGreaterThan(WORLDS.findIndex((w) => w.id === 'frostline'));
    expect(WORLD_MODULES.indexOf(coral)).toBe(place);
  });

  it('has four levels on the trail and one secret level', () => {
    expect(coral.world.levels).toEqual(CORAL);
    expect(coral.world.secretLevels).toEqual(['coral-deep-grotto']);
    expect(coral.levels.map((l) => l.id)).toEqual([...CORAL, 'coral-deep-grotto']);
  });

  it('builds up like the others: Octo-Mop in level 3, the Tide Dredger in level 4', () => {
    expect(level('coral-deep-1').boss).toBeUndefined();
    expect(level('coral-deep-2').boss).toBeUndefined();
    expect(level('coral-deep-3').boss).toBe('coral-deep-octo-mop');
    expect(level('coral-deep-4').boss).toBe('coral-deep-tide-dredger');
    expect(BOSSES.find((b) => b.id === 'coral-deep-tide-dredger')?.name).toBe('Tide Dredger');
  });

  it('gives the Tide Dredger three phases, each with its own pose', () => {
    const dredger = BOSSES.find((b) => b.id === 'coral-deep-tide-dredger')!;
    expect(dredger.phases.map((p) => p.sprite)).toEqual([
      'boss-coral-deep-tide-dredger',
      'boss-coral-deep-tide-dredger-attack',
      'boss-coral-deep-tide-dredger-damaged',
    ]);
  });

  it('has an Octo-Mop that pulls you into its whirlpool, then pushes you away', () => {
    const octo = BOSSES.find((b) => b.id === 'coral-deep-octo-mop')!;
    expect(octo.phases).toHaveLength(2);
    expect(octo.phases[0].pull ?? 0).toBeGreaterThan(0);
    expect(octo.phases[1].pull ?? 0).toBeLessThan(0);
  });

  it('is about two worlds harder than Frostline, level for level', () => {
    CORAL.forEach((id, i) => {
      const was = armorPerMinute(level(frostline.levels[i]));
      expect(armorPerMinute(level(id)), id).toBeGreaterThanOrEqual(was * 1.25);
      expect(armorPerMinute(level(id)), id).toBeLessThanOrEqual(was * 1.6); // harder, not impossible
    });
    expect(bossArmor('coral-deep-octo-mop')).toBeGreaterThan(bossArmor('frostline-blizzard-blower'));
    expect(bossArmor('coral-deep-tide-dredger')).toBeGreaterThan(bossArmor('frostline-cryo-sentinel'));
  });

  it('only uses Coral Deep robots (the Pearl Grotto borrows Rustfall Glints on purpose)', () => {
    for (const l of coral.levels) {
      for (const w of l.waves) {
        const ok = w.enemy.startsWith('coral-deep-') || (l.id === 'coral-deep-grotto' && w.enemy === 'rustfall-glint');
        expect(ok, `${l.id}: ${w.enemy}`).toBe(true);
      }
    }
  });

  it('brings six new robots, plus the secret Periscope Peeker', () => {
    const mine = ENEMIES.filter((e) => e.id.startsWith('coral-deep-'));
    expect(mine.map((e) => e.id)).toEqual([
      'coral-deep-buffer',
      'coral-deep-rowbot',
      'coral-deep-jelly',
      'coral-deep-puffer',
      'coral-deep-sub',
      'coral-deep-crab',
      'coral-deep-peeker',
    ]);
  });

  it('has a checkpoint right before each boss', () => {
    for (const id of ['coral-deep-3', 'coral-deep-4']) {
      const l = level(id);
      expect(l.checkpoints[l.checkpoints.length - 1], id).toBe(l.lengthSecs - 1);
    }
  });

  it('uses its own scenery, with bubbles everywhere, and its own songs', () => {
    for (const l of coral.levels) {
      const s = SCENERY[l.scenery];
      expect(s, l.id).toBeDefined();
      expect(s.weather, l.id).toBe('bubbles');
      expect(WORLD_SONGS.some((song) => song.id === l.music), `${l.id}: ${l.music}`).toBe(true);
    }
    expect(coral.songs).toHaveLength(5);
  });
});

describe('the Puffer Bot and the new paths', () => {
  it('only the Puffer Bot pops into a ring of shots', () => {
    const poppers = ENEMIES.filter((e) => e.popRing);
    expect(poppers.map((e) => e.id)).toEqual(['coral-deep-puffer']);
    const ring = poppers[0].popRing!;
    expect(ring.count).toBeGreaterThanOrEqual(6);
    expect(ring.bulletSpeed).toBeLessThan(220); // slow, so you can dodge out of the way
  });

  it("warns Cadets about the first Puffer Bot", () => {
    const first = level('coral-deep-1').waves.find((w) => w.enemy === 'coral-deep-puffer')!;
    expect(first.tag).toBeDefined();
    expect(level('coral-deep-1').tagHints?.[first.tag!]).toMatch(/pop/i);
  });

  it("'pulse' swims down in spurts: mirrored sideways, never backwards, the right speed on average", () => {
    const p = { speed: 100, wobble: 40, side: 1 as const };
    let lastY = 0;
    for (let t = 0.05; t <= 6; t += 0.05) {
      const a = pathOffset('pulse', t, p);
      const b = pathOffset('pulse', t, { ...p, side: -1 });
      expect(b.x).toBeCloseTo(-a.x);
      expect(b.y).toBeCloseTo(a.y);
      expect(a.y).toBeGreaterThanOrEqual(lastY - 1e-9);
      lastY = a.y;
    }
    // After whole spurts it has gone exactly speed × time
    expect(pathOffset('pulse', PULSE_SECS * 3, p).y).toBeCloseTo(100 * PULSE_SECS * 3);
  });

  it("'rise' climbs UP the screen, mirrored sideways", () => {
    const p = { speed: 120, wobble: 30, side: 1 as const };
    expect(pathOffset('rise', 2, p).y).toBeCloseTo(-240);
    expect(pathOffset('rise', 1, { ...p, side: -1 }).x).toBeCloseTo(-pathOffset('rise', 1, p).x);
  });
});

describe('the Coral Deep secret: the Periscope Peekers', () => {
  const kelp = level('coral-deep-2');
  const secret = kelp.secrets![0];
  const peekerWaves = kelp.waves.filter((w) => w.enemy === 'coral-deep-peeker');

  it('needs all three Peekers', () => {
    expect(secret.kind).toBe('destroyTagged');
    expect(secret.tags).toEqual(['peeker-1', 'peeker-2', 'peeker-3']);
  });

  it('puts each Peeker in exactly one wave: one sub, not mirrored', () => {
    for (const tag of secret.tags) {
      const waves = kelp.waves.filter((w) => w.tag === tag);
      expect(waves, tag).toHaveLength(1);
      expect(waves[0].enemy).toBe('coral-deep-peeker');
      expect(waves[0].count).toBe(1);
      expect(waves[0].mirror ?? false).toBe(false);
    }
    expect(peekerWaves).toHaveLength(3);
  });

  it('sneaks them UP from behind you, near the edges, and they never shoot', () => {
    for (const w of peekerWaves) {
      expect(w.path).toBe('rise');
      expect(w.y ?? 0, w.tag).toBeGreaterThan(1024); // starts below the bottom of the screen
      expect(w.x < 120 || w.x > 768 - 120, `${w.tag} at x ${w.x}`).toBe(true);
    }
    expect(ENEMIES.find((e) => e.id === 'coral-deep-peeker')!.attack.kind).toBe('none');
  });

  it('is a different kind of secret from the other worlds (nobody else comes from behind)', () => {
    const others = LEVELS.filter((l) => l.world !== 'coral-deep').flatMap((l) => l.waves.filter((w) => w.tag));
    expect(others.some((w) => w.path === 'rise' || w.enemy === 'coral-deep-peeker')).toBe(false);
  });

  it('has a short droid hint for every Peeker, and a clue in the story', () => {
    for (const tag of secret.tags) {
      const hint = kelp.tagHints?.[tag];
      expect(hint, tag).toBeDefined();
      expect(wordCount(hint!), hint).toBeLessThanOrEqual(MAX_WORDS);
    }
    const scene = STORY.find((s) => s.id === kelp.story?.before)!;
    expect(scene.lines.some((l) => /behind|tail/i.test(l.text))).toBe(true);
  });

  it('is found once all three are scrapped, and only then', () => {
    expect(newlyFoundSecrets(kelp.secrets, ['peeker-1', 'peeker-3'], [])).toEqual([]);
    expect(newlyFoundSecrets(kelp.secrets, ['peeker-3', 'peeker-1', 'peeker-2'], [])).toEqual([secret]);
  });

  it('opens the Pearl Grotto, a short double-scrap secret level of Coral Deep', () => {
    expect(secret.destination).toBe('coral-deep-grotto');
    expect(isSecretLevel('coral-deep-grotto', WORLDS)).toBe(true);
    expect(secretSource('coral-deep-grotto', LEVELS)?.level.id).toBe('coral-deep-2');
    const grotto = level('coral-deep-grotto');
    expect(grotto.scrapBonus).toBe(2);
    expect(grotto.lengthSecs).toBeLessThanOrEqual(90);
  });

  it('keeps the Pearl Grotto off the trail until it is found', () => {
    const all = [...earlier, ...CORAL];
    expect(openLevels(progress(all), WORLDS)).not.toContain('coral-deep-grotto');
    expect(openLevels(progress(all, ['coral-deep-grotto']), WORLDS)).toContain('coral-deep-grotto');
  });
});

describe('the trail into Coral Deep', () => {
  it('is closed to a brand-new pilot', () => {
    expect(isLevelOpen(progress([]), WORLDS, 'coral-deep-1')).toBe(false);
  });

  it("opens Coral Deep 1 (and only Coral Deep 1) when the world before it is cleared", () => {
    expect(isWorldFinale(before.levels[before.levels.length - 1], WORLDS)).toBe(true);
    expect(isLevelOpen(progress(earlier.slice(0, -1)), WORLDS, 'coral-deep-1')).toBe(false);
    const open = openLevels(progress(earlier), WORLDS);
    expect(open).toContain('coral-deep-1');
    expect(open).not.toContain('coral-deep-2');
  });

  it('opens the next Coral Deep level as each one is cleared', () => {
    expect(isLevelOpen(progress([...earlier, 'coral-deep-1']), WORLDS, 'coral-deep-2')).toBe(true);
    expect(isLevelOpen(progress([...earlier, 'coral-deep-1', 'coral-deep-2', 'coral-deep-3']), WORLDS, 'coral-deep-4')).toBe(true);
  });

  it("sends the Next level button from the last world's boss to Coral Deep", () => {
    expect(nextLevel(before.levels[before.levels.length - 1], WORLDS)).toBe('coral-deep-1');
    expect(nextLevel('coral-deep-1', WORLDS)).toBe('coral-deep-2');
    expect(nextLevel('coral-deep-4', WORLDS)).toBe(WORLDS[place + 1]?.levels[0] ?? null); // the next world, once it exists
    expect(nextLevel('coral-deep-grotto', WORLDS)).toBeNull(); // secret levels aren't on the trail
  });

  it('knows Coral Deep 4 finishes the world', () => {
    expect(isWorldFinale('coral-deep-4', WORLDS)).toBe(true);
    expect(isWorldFinale('coral-deep-3', WORLDS)).toBe(false);
  });
});

describe('Chapter 4: Coral Deep', () => {
  const chapter4 = STORY.filter((s) => s.chapter === 'Chapter 4: Coral Deep');

  it('has a scene before and after every Coral Deep level', () => {
    for (const l of coral.levels) {
      for (const id of [l.story?.before, l.story?.after]) {
        const scene = STORY.find((s) => s.id === id);
        expect(scene?.chapter, `${l.id}: ${id}`).toBe('Chapter 4: Coral Deep');
      }
    }
    expect(chapter4).toHaveLength(10);
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer`, () => {
    for (const scene of chapter4) for (const line of scene.lines) expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
    for (const l of coral.levels) for (const text of [l.intro, l.clearLine]) expect(wordCount(text), text).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('only lets the heroes and Emperor Null talk (robots are just the enemies)', () => {
    const cast = new Set(['pilot', 'droid', 'mentor', 'null']);
    for (const scene of chapter4) for (const line of scene.lines) expect(cast.has(line.who), `${scene.id}: ${line.who}`).toBe(true);
  });

  it('starts as if the pilot just left the jungle planet', () => {
    const first = STORY.find((s) => s.id === 'coral-deep-1-before')!;
    expect(first.lines.some((l) => /jungle/i.test(l.text))).toBe(true);
  });

  it('ends with an ending card that points to the next planet', () => {
    expect(STORY.find((s) => s.id === 'coral-deep-4-after')?.ending).toMatch(/^End of Chapter 4/);
  });
});

describe('the Coral Deep shop parts', () => {
  it('go after the older worlds\' parts in their lists (save codes number them by place)', () => {
    // Verdance (World 3) came before Coral Deep, so its parts sit just before these
    expect(CATALOG.shields.indexOf('shield.bubble-wrap')).toBe(CATALOG.shields.indexOf('shield.bark-shield') + 1);
    expect(CATALOG.wings.indexOf('wing.torpedo-pup')).toBe(CATALOG.wings.indexOf('wing.bumble-bot') + 1);
    expect(CATALOG.tails.indexOf('tail.back-splash')).toBe(CATALOG.tails.indexOf('tail.seed-spitter') + 1);
    // ...and still fit in a save code (5 bits each, with 0 meaning "none" for tails and wings)
    expect(CATALOG.tails.length).toBeLessThanOrEqual(31);
    expect(CATALOG.wings.length).toBeLessThanOrEqual(31);
    expect(CATALOG.shields.length).toBeLessThanOrEqual(32);
  });

  it('are unlocked by Coral Deep levels', () => {
    const unlockLevel = (id: string) => {
      const rule = getItem(id).unlock;
      return rule.kind === 'level' ? rule.level : null;
    };
    expect(unlockLevel('shield.bubble-wrap')).toBe('coral-deep-1');
    expect(unlockLevel('wing.torpedo-pup')).toBe('coral-deep-2');
    expect(unlockLevel('tail.back-splash')).toBe('coral-deep-3');
    expect(isUnlocked(getItem('tail.back-splash').unlock, progress(earlier))).toBe(false);
    expect(isUnlocked(getItem('tail.back-splash').unlock, progress([...earlier, ...CORAL]))).toBe(true);
  });

  it('Bubble Wrap holds more than the Hubcap, and drinks more energy refilling', () => {
    const hubcap = SHIELD_CORES.find((s) => s.id === 'shield.hubcap')!;
    const wrap = SHIELD_CORES.find((s) => s.id === 'shield.bubble-wrap')!;
    expect(wrap.capacity).toBeGreaterThan(hubcap.capacity);
    expect(shieldDemand(wrap)).toBeGreaterThan(shieldDemand(hubcap));
    // The best Power Core can still refill it with plenty left over for a gun
    const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));
    expect(shieldDemand(wrap)).toBeLessThan(best / 2);
  });

  it('the Torpedo Pup hits harder than the Rocket Pod and keeps building torpedoes', () => {
    const pup = WINGBOTS.find((w) => w.id === 'wing.torpedo-pup')!.behavior;
    const pod = WINGBOTS.find((w) => w.id === 'wing.rocket-pod')!.behavior;
    if (pup.kind !== 'launcher' || pod.kind !== 'launcher') throw new Error('wrong kinds');
    expect(pup.damage).toBeGreaterThan(pod.damage);
    expect(pup.damage / pup.fireEvery).toBeGreaterThan(pod.damage / pod.fireEvery);
    expect(pup.reload ?? 0).toBeGreaterThan(0);
  });

  it('Back Splash has 11 power levels that never get worse, and the best core can run them', () => {
    const splash = TAIL_GUNS.find((t) => t.id === 'tail.back-splash')!;
    const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));
    for (const mode of splash.modes) {
      expect(mode.levels, mode.label).toHaveLength(11);
      mode.levels.forEach((lv, i) => {
        const drain = gunDrain(lv.fireRate, lv.energyPerShot);
        expect(drain, `${mode.label} ${i + 1}`).toBeLessThanOrEqual(best);
        if (i === 0) return;
        const prev = mode.levels[i - 1];
        expect(lv.fireRate * lv.damage * lv.shots.length, `${mode.label} ${i + 1}`).toBeGreaterThanOrEqual(prev.fireRate * prev.damage * prev.shots.length);
      });
    }
  });

  it('Back Splash sprays wider than the Back Blaster at every power level', () => {
    /** How far the widest shot is from straight back, in degrees. */
    const widest = (angles: number[]) => Math.max(...angles.map((a) => Math.abs(180 - ((a + 360) % 360))));
    const splash = TAIL_GUNS.find((t) => t.id === 'tail.back-splash')!.modes[0].levels;
    const blaster = TAIL_GUNS.find((t) => t.id === 'tail.back-blaster')!.modes[0].levels;
    splash.forEach((lv, i) => {
      expect(widest(lv.shots.map((s) => s.angle)), `power ${i + 1}`).toBeGreaterThan(widest(blaster[i].shots.map((s) => s.angle)));
    });
  });

  it('come back from a save code', () => {
    const p = newProfile(1, 'Splash', AVATARS[0], 'ace');
    p.scrap = 50000;
    const mult = DIFFICULTY.ace.priceMult;
    buyItem(p, 'shield', getItem('shield.bubble-wrap'), mult);
    buyItem(p, 'tail', getItem('tail.back-splash'), mult);
    for (let i = 0; i < 3; i++) buyPowerLevel(p, 'tail', TAIL_GUNS.find((t) => t.id === 'tail.back-splash')!, mult);
    buyItem(p, 'wingL', getItem('wing.torpedo-pup'), mult);
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.loadout).toEqual(p.loadout);
  });
});

describe('Memory Chips 8 and 9: the helpers', () => {
  const chips = MEMORY_CHIPS.filter((c) => c.levelId.startsWith('coral-deep-'));

  it('are hidden in Coral Deep levels, after the chips already there', () => {
    expect(chips.map((c) => c.id)).toEqual(['chip-8', 'chip-9']);
    expect(chips.map((c) => c.levelId)).toEqual(['coral-deep-2', 'coral-deep-4']);
    // Save codes number chips by place, so chip 8 must be 8th and chip 9 must be 9th
    expect(CATALOG.chips.indexOf('chip-8')).toBe(7);
    expect(CATALOG.chips.indexOf('chip-9')).toBe(8);
  });

  it('tell how Null built helpers that follow orders a bit too well', () => {
    const text = chips.flatMap((c) => c.scene.lines.map((l) => l.text)).join(' ');
    expect(text).toMatch(/HELPER/);
    for (const chip of chips) expect(chip.scene.lines.some((l) => l.who === 'null'), chip.id).toBe(true);
  });
});

describe('save codes with Coral Deep', () => {
  it('number Coral Deep after the worlds before it', () => {
    const at = CATALOG.levels.indexOf('coral-deep-1');
    expect(CATALOG.levels.slice(at, at + 5)).toEqual([...CORAL, 'coral-deep-grotto']);
    expect(CATALOG.levels.slice(0, at)).toEqual(WORLD_MODULES.slice(0, place).flatMap((m) => m.levels.map((l) => l.id)));
    expect(CATALOG.secrets).toContain('coral-deep-2-peekers');
    // Still room in the save code: 7 bits for levels, 6 for secrets and chips
    expect(CATALOG.levels.length).toBeLessThanOrEqual(127);
    expect(CATALOG.secrets.length).toBeLessThanOrEqual(63);
    expect(CATALOG.chips.length).toBeLessThanOrEqual(63);
  });

  it('bring back Coral Deep progress and the Pearl Grotto', () => {
    const p = newProfile(1, 'Coral', AVATARS[0], 'cadet');
    p.campaign.levelsDone = [...earlier, 'coral-deep-1', 'coral-deep-2'];
    p.campaign.secretsFound = ['coral-deep-2-peekers'];
    p.campaign.memoryChips = ['chip-8'];
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.campaign.levelsDone).toEqual(p.campaign.levelsDone);
    expect(back.profile.campaign.levelsOpen).toContain('coral-deep-grotto');
    expect(back.profile.campaign.memoryChips).toEqual(['chip-8']);
    expect(openLevels(back.profile.campaign, WORLDS)).toContain('coral-deep-3');
  });
});
