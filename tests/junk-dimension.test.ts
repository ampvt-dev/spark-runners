/**
 * THE JUNK DIMENSION (the secret world) and Rustfall's three new secrets
 * that lead into it: the Odd Drone, the spark keys and the cracked wall.
 *
 * Covers the two new secret kinds (sparkKeys, flyThrough), the hidden-world
 * threshold (5 secrets, even after a save code), the save-code order, and the
 * world itself: rule-breaking levels, Sir Lintsalot, the shop, Chip 13.
 */
import { describe, expect, it } from 'vitest';
import { getAsset } from '../src/data/assets';
import { SHIELD_CORES } from '../src/data/cores';
import { HULLS } from '../src/data/hulls';
import { MEMORY_CHIPS } from '../src/data/memoryChips';
import { AVATARS } from '../src/data/names';
import type { Level, SecretTrigger } from '../src/data/types';
import { WINGBOTS } from '../src/data/wingbots';
import { BOSSES, ENEMIES, LEVELS, SCENERY, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { JUNK_DIMENSION_SECRETS_NEEDED } from '../src/data/worlds/junk-dimension';
import { currentWorld, isWorldOpen } from '../src/systems/galaxy';
import { newProfile, type Progress } from '../src/systems/save';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import {
  SECRET_FAR_AWAY,
  SECRET_NEW_PLANET,
  clueText,
  levelClues,
  newlyFoundSecrets,
  secretNews,
  secretSaveOrder,
} from '../src/systems/secrets';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import { hiddenWorldOpen, isLevelOpen, nextLevel, openLevels, secretsToGo, trail } from '../src/systems/unlocks';

const level = (id: string): Level => {
  const found = LEVELS.find((l) => l.id === id);
  if (!found) throw new Error(`No level ${id}`);
  return found;
};
const secret = (id: string): SecretTrigger => {
  const found = LEVELS.flatMap((l) => l.secrets ?? []).find((s) => s.id === id);
  if (!found) throw new Error(`No secret ${id}`);
  return found;
};
const progress = (levelsDone: string[], secretsFound: string[] = []): Progress => ({ levelsDone, levelsOpen: [], secretsFound, memoryChips: [] });

const junk = WORLD_MODULES.find((m) => m.world.id === 'junk-dimension')!;
const JUNK = junk.world;
const SECRET_LEVELS = ['junk-dimension-drawer', 'junk-dimension-lost-found', 'junk-dimension-night'];
/** The secrets that were in the game before the Junk Dimension, in save-code order. */
const OLDER_SECRETS = ['rustfall-2-glints', 'frostline-2-jammers', 'verdance-2-seeds', 'coral-deep-2-peekers', 'neon-bazaar-2-letters'];
const JUNK_SECRETS = ['rustfall-1-odd-drone', 'rustfall-3-keys', 'rustfall-4-wall'];
/** Four and five secrets, mixing old ones and Junk Dimension ones. */
const FOUR = ['rustfall-2-glints', 'frostline-2-jammers', 'rustfall-1-odd-drone', 'rustfall-3-keys'];
const FIVE = [...FOUR, 'rustfall-4-wall'];

describe('the two new secret kinds', () => {
  const keys = secret('rustfall-3-keys');
  const wall = secret('rustfall-4-wall');

  it('sparkKeys: found only once ALL three keys are grabbed, in any order', () => {
    expect(keys.kind).toBe('sparkKeys');
    expect(newlyFoundSecrets([keys], ['spark-key-1', 'spark-key-3'], [])).toEqual([]);
    expect(newlyFoundSecrets([keys], ['spark-key-3', 'spark-key-1', 'spark-key-2'], [])).toEqual([keys]);
    expect(newlyFoundSecrets([keys], ['spark-key-1', 'spark-key-2', 'spark-key-3'], [keys.id])).toEqual([]); // not twice
  });

  it('flyThrough: found by flying through the cracked wall', () => {
    expect(wall.kind).toBe('flyThrough');
    expect(newlyFoundSecrets([wall], [], [])).toEqual([]);
    expect(newlyFoundSecrets([wall], ['cracked-wall'], [])).toEqual([wall]);
  });

  it('give every key and wall its own spot: one spot per tag, nothing extra', () => {
    for (const s of [keys, wall]) {
      expect(s.spots!.map((spot) => spot.tag).sort(), s.id).toEqual([...s.tags].sort());
    }
  });

  it('put the keys near the edges (the middle lane stays calm), during the waves', () => {
    const storm = level('rustfall-3');
    for (const spot of keys.spots!) {
      expect(spot.x <= 160 || spot.x >= 768 - 160, spot.tag).toBe(true);
      expect(spot.at, spot.tag).toBeGreaterThan(0);
      expect(spot.at, spot.tag).toBeLessThan(storm.lengthSecs - 10); // before the Magnet Crane
    }
  });

  it('scroll the cracked wall past the left edge, close enough to fly into, before Scrapjaw', () => {
    const spot = wall.spots![0];
    expect(spot.art).toBe('prop-rustfall-cracked-wall');
    expect(getAsset(spot.art!).kind).toBe('image');
    expect(spot.x).toBeLessThanOrEqual(120);
    expect(spot.x).toBeGreaterThanOrEqual(44); // the ship can fly this far left
    expect(spot.at).toBeLessThan(level('rustfall-4').lengthSecs);
  });

  it('count keys and walls as clues of their level (with the tagged robots)', () => {
    expect(levelClues(level('rustfall-3'))).toEqual(expect.arrayContaining(['spark-key-1', 'spark-key-2', 'spark-key-3']));
    expect(levelClues(level('rustfall-4'))).toContain('cracked-wall');
    expect(levelClues(level('rustfall-2'))).toEqual(expect.arrayContaining(['glint-1', 'glint-2', 'glint-3']));
  });

  it('say how many keys you have so far, and cheer for the wall', () => {
    expect(clueText(level('rustfall-3'), 'spark-key-2', ['spark-key-2'])).toBe('Spark key 1 of 3!');
    expect(clueText(level('rustfall-3'), 'spark-key-3', ['spark-key-2', 'spark-key-1', 'spark-key-3'])).toBe('Spark key 3 of 3!');
    expect(clueText(level('rustfall-4'), 'cracked-wall', ['cracked-wall'])).toMatch(/crumbled/i);
  });
});

describe("Rustfall's Odd Drone", () => {
  const junkRun = level('rustfall-1');
  const waves = junkRun.waves.filter((w) => w.tag === 'odd-drone');

  it('flies in exactly one wave of Junk Run: one drone, not mirrored, off to the side of a drone V', () => {
    expect(waves).toHaveLength(1);
    const odd = waves[0];
    expect(odd.enemy).toBe('junk-dimension-odd-drone');
    expect(odd.count).toBe(1);
    expect(odd.mirror).toBeFalsy();
    expect(junkRun.waves.some((w) => w.at === odd.at && w.enemy === 'rustfall-drone' && w.formation === 'v')).toBe(true);
    expect(Math.abs(odd.x - 384)).toBeGreaterThanOrEqual(150); // you have to go after it
  });

  it('uses the real Odd Drone picture, never shoots, and is worth chasing', () => {
    const drone = ENEMIES.find((e) => e.id === 'junk-dimension-odd-drone')!;
    expect(drone.sprite).toBe('enemy-rustfall-drone-odd');
    expect(drone.attack.kind).toBe('none');
    expect(drone.scrap).toBeGreaterThanOrEqual(40);
  });

  it('gives Cadets a hint, and each secret a short hint on the map', () => {
    expect(junkRun.tagHints?.['odd-drone']).toBeDefined();
    for (const id of JUNK_SECRETS) {
      const s = secret(id);
      for (const hint of [s.hint.cadet, s.hint.ace]) expect(wordCount(hint), hint).toBeLessThanOrEqual(12);
    }
  });

  it('only adds secrets to Rustfall: one door for each Junk Dimension secret level', () => {
    expect(JUNK_SECRETS.map((id) => secret(id).destination).sort()).toEqual([...SECRET_LEVELS].sort());
    expect(level('rustfall-1').secrets).toContainEqual(secret('rustfall-1-odd-drone'));
    expect(level('rustfall-3').secrets).toContainEqual(secret('rustfall-3-keys'));
    expect(level('rustfall-4').secrets).toContainEqual(secret('rustfall-4-wall'));
  });
});

describe('THE THRESHOLD: the Junk Dimension opens after 5 secrets', () => {
  it('is a hidden world that needs 5 secrets', () => {
    expect(JUNK.hidden?.secretsNeeded).toBe(5);
    expect(JUNK_DIMENSION_SECRETS_NEEDED).toBe(5);
  });

  it('stays closed with 4 secrets, and opens with the 5th', () => {
    expect(hiddenWorldOpen(progress([], FOUR), JUNK)).toBe(false);
    expect(hiddenWorldOpen(progress([], FIVE), JUNK)).toBe(true);
    expect(isLevelOpen(progress([], FOUR), WORLDS, 'junk-dimension-1')).toBe(false);
    expect(isLevelOpen(progress([], FIVE), WORLDS, 'junk-dimension-1')).toBe(true);
    expect(isWorldOpen(progress([], FIVE), WORLDS, JUNK)).toBe(true);
  });

  it('counts any secrets, from any world, each one only once', () => {
    expect(secretsToGo(progress([]), JUNK)).toBe(5);
    expect(secretsToGo(progress([], ['rustfall-2-glints', 'rustfall-2-glints']), JUNK)).toBe(4);
    expect(secretsToGo(progress([], OLDER_SECRETS), JUNK)).toBe(0);
    expect(secretsToGo(progress([], [...OLDER_SECRETS, ...JUNK_SECRETS]), JUNK)).toBe(0); // never below zero
  });

  it('says yes for worlds that are not hidden (they open by the trail)', () => {
    expect(hiddenWorldOpen(progress([]), WORLDS[0])).toBe(true);
  });

  it('works after a save code: 5 secrets bring the world back, 4 do not', () => {
    for (const [found, open] of [[FIVE, true], [FOUR, false]] as const) {
      const p = newProfile(1, 'Sock', AVATARS[0], 'cadet');
      p.campaign.levelsDone = ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'];
      p.campaign.secretsFound = [...found];
      const back = readSaveCode(makeSaveCode(p), 1);
      if (!back.ok) throw new Error(back.reason);
      expect([...back.profile.campaign.secretsFound].sort()).toEqual([...found].sort());
      expect(isLevelOpen(back.profile.campaign, WORLDS, 'junk-dimension-1'), `${found.length} secrets`).toBe(open);
    }
  });

  it('opens its own trail level by level, and keeps secret levels for their secrets', () => {
    const open = openLevels(progress([], FOUR.slice(0, 2).concat(OLDER_SECRETS.slice(2))), WORLDS);
    expect(open).toContain('junk-dimension-1');
    for (const id of SECRET_LEVELS) expect(open).not.toContain(id); // their secrets weren't found
  });

  it('leaves enough secrets to find outside it (you can miss a few)', () => {
    const outside = WORLDS.filter((w) => !w.hidden).flatMap((w) => [...w.levels, ...(w.secretLevels ?? [])]);
    const findable = LEVELS.filter((l) => outside.includes(l.id)).flatMap((l) => l.secrets ?? []);
    expect(findable.length).toBeGreaterThanOrEqual(JUNK_DIMENSION_SECRETS_NEEDED + 2);
  });
});

describe('a hidden world is off the trail', () => {
  it('keeps its levels off the trail, so it never blocks the next world', () => {
    for (const id of junk.levels.map((l) => l.id)) expect(trail(WORLDS)).not.toContain(id);
    expect(nextLevel('neon-bazaar-4', WORLDS)).not.toBe('junk-dimension-1');
  });

  it('is never the world shown first, unless your checkpoint is there', () => {
    const all = progress(trail(WORLDS), FIVE);
    expect(currentWorld(all, WORLDS).id).not.toBe('junk-dimension');
    const resting: Progress = { ...all, checkpoint: { level: 'junk-dimension-1', time: 50, armor: 10 } };
    expect(currentWorld(resting, WORLDS).id).toBe('junk-dimension');
  });

  it('goes after Neon Bazaar in the world list (save codes number levels by place)', () => {
    const ids = WORLDS.map((w) => w.id);
    expect(ids.indexOf('junk-dimension')).toBeGreaterThan(ids.indexOf('neon-bazaar'));
  });
});

describe('save codes', () => {
  it('number the new Rustfall secrets AFTER every older secret (by the world they lead to)', () => {
    expect(CATALOG.secrets.slice(0, OLDER_SECRETS.length)).toEqual(OLDER_SECRETS);
    const at = CATALOG.secrets.indexOf('rustfall-1-odd-drone');
    expect(CATALOG.secrets.slice(at, at + 3)).toEqual(JUNK_SECRETS);
  });

  it('group secrets by destination world, even when they hide in older levels', () => {
    const fake = [
      { ...level('rustfall-1'), secrets: [{ ...secret('rustfall-1-odd-drone') }] },
      { ...level('rustfall-2') },
    ];
    expect(secretSaveOrder(fake, WORLDS)).toEqual(['rustfall-2-glints', 'rustfall-1-odd-drone']);
  });

  it('number the new levels after the older ones', () => {
    const at = CATALOG.levels.indexOf('junk-dimension-1');
    expect(at).toBeGreaterThan(CATALOG.levels.indexOf('neon-bazaar-shop'));
    expect(CATALOG.levels.slice(at, at + 4)).toEqual(['junk-dimension-1', ...SECRET_LEVELS]);
  });

  it('still fit in their bits', () => {
    expect(CATALOG.levels.length).toBeLessThanOrEqual(127);
    expect(CATALOG.secrets.length).toBeLessThanOrEqual(63);
    expect(CATALOG.chips.length).toBeLessThanOrEqual(63);
    expect(CATALOG.shields.length).toBeLessThanOrEqual(32);
    expect(CATALOG.wings.length).toBeLessThanOrEqual(31);
  });
});

describe('what the droid says when a secret is found', () => {
  const odd = secret('rustfall-1-odd-drone');
  const grotto = secret('coral-deep-2-peekers');

  it('a normal secret: its level is open on the map', () => {
    const news = secretNews(grotto, ['coral-deep-2-peekers'], WORLDS, 'Pearl Grotto');
    expect(news.results).toEqual(['Pearl Grotto is open on the map!']);
    expect(news.droid).toMatch(/hidden level/);
  });

  it('a door into the Junk Dimension while it is still hidden: somewhere strange', () => {
    const news = secretNews(odd, ['rustfall-2-glints', odd.id], WORLDS, 'The Odd Sock Drawer');
    expect(news.results).toEqual([SECRET_FAR_AWAY]);
    expect(news.droid).toMatch(/strange door/);
  });

  it('the 5th secret: a strange new planet appears', () => {
    const viaJunk = secretNews(secret('rustfall-4-wall'), FIVE, WORLDS, 'Topsy-Turvy Night');
    expect(viaJunk.results).toEqual(['Topsy-Turvy Night is open on the map!', SECRET_NEW_PLANET]);
    expect(viaJunk.droid).toMatch(/new planet/);
    const viaGrotto = secretNews(grotto, [...FOUR, grotto.id], WORLDS, 'Pearl Grotto');
    expect(viaGrotto.results).toEqual(['Pearl Grotto is open on the map!', SECRET_NEW_PLANET]);
  });

  it('after that, Junk Dimension secrets just open their level', () => {
    const news = secretNews(odd, [...FIVE.filter((id) => id !== odd.id), 'verdance-2-seeds', odd.id], WORLDS, 'The Odd Sock Drawer');
    expect(news.results).toEqual(['The Odd Sock Drawer is open on the map!']);
  });
});

describe('The Junk Dimension, the secret world', () => {
  it('has one trail level with a boss, and three secret levels', () => {
    expect(JUNK.levels).toEqual(['junk-dimension-1']);
    expect(JUNK.secretLevels).toEqual(SECRET_LEVELS);
    expect(level('junk-dimension-1').boss).toBe('junk-dimension-vacuum');
  });

  it('breaks a rule in every level', () => {
    // Sideways currents: lots of robots drift in from the sides
    expect(level('junk-dimension-1').waves.filter((w) => w.path === 'cross').length).toBeGreaterThanOrEqual(4);
    // Scrap rush: triple scrap, and most robots never shoot
    const drawer = level('junk-dimension-drawer');
    const quiet = drawer.waves.filter((w) => ENEMIES.find((e) => e.id === w.enemy)?.attack.kind === 'none');
    expect(drawer.scrapBonus).toBe(3);
    expect(quiet.length / drawer.waves.length).toBeGreaterThan(0.6);
    // Time limit: the clock ends the level
    expect(level('junk-dimension-lost-found').timeLimit).toBe(true);
    // Upside down: the ground scrolls the wrong way, robots climb up from below
    const night = level('junk-dimension-night');
    expect(SCENERY[night.scenery].reverse).toBe(true);
    expect(night.waves.filter((w) => w.path === 'rise').length).toBeGreaterThanOrEqual(4);
  });

  it('starts every rising robot below the screen', () => {
    for (const w of level('junk-dimension-night').waves.filter((wave) => wave.path === 'rise')) {
      const top = (w.y ?? 0) - (w.count - 1) * (w.spacing ?? 90); // a column stacks upward
      expect(top, `wave at ${w.at}`).toBeGreaterThanOrEqual(1024);
    }
  });

  it('shows the real Rustfall night ground in Topsy-Turvy Night', () => {
    expect(SCENERY['junk-dimension-night'].ground).toBe('bg-rustfall-night-far');
  });

  it('keeps robots coming until the clock runs out in the Lost and Found', () => {
    const lostFound = level('junk-dimension-lost-found');
    const last = Math.max(...lostFound.waves.map((w) => w.at));
    expect(last).toBeGreaterThan(lostFound.lengthSecs - 8);
    for (const a of lostFound.announcements ?? []) {
      expect(a.text, a.text).toBe(a.text.toUpperCase());
      expect(wordCount(a.text), a.text).toBeLessThanOrEqual(12);
    }
  });

  it('is about as tough as Frostline (you can get here early)', () => {
    const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
    const perMinute = (l: Level) => (l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0) / l.lengthSecs) * 60;
    for (const l of junk.levels) {
      expect(perMinute(l), l.id).toBeGreaterThan(200);
      expect(perMinute(l), l.id).toBeLessThan(360);
    }
  });
});

describe('Sir Lintsalot', () => {
  const boss = BOSSES.find((b) => b.id === 'junk-dimension-vacuum')!;

  it('is the real robot vacuum picture, with three phases and his own song', () => {
    expect(boss.name).toBe('Sir Lintsalot');
    expect(boss.phases).toHaveLength(3);
    for (const phase of boss.phases) expect(phase.sprite).toBe('enemy-secret-vacuum');
    expect(boss.music).toBe('lintsalot');
    expect(getAsset('enemy-secret-vacuum').file).toBe('assets/enemies/enemy-secret-vacuum.png'); // where the real picture is
  });

  it('sucks you in, then his bag bursts and blows you away', () => {
    expect(boss.phases[0].pull ?? 0).toBe(0);
    expect(boss.phases[1].pull).toBeGreaterThan(0);
    expect(boss.phases[2].pull).toBeLessThan(0);
  });

  it('calls in Junk Dimension robots', () => {
    const summons = boss.phases.flatMap((p) => p.attacks).filter((a) => a.kind === 'summon');
    expect(summons.length).toBeGreaterThan(0);
    for (const s of summons) if (s.kind === 'summon') expect(s.enemy.startsWith('junk-dimension-'), s.enemy).toBe(true);
  });
});

describe('the Secret Chapter and Memory Chip 13', () => {
  const chapter = STORY.filter((s) => s.chapter === 'Secret Chapter: The Junk Dimension');

  it('has a scene before and after every Junk Dimension level', () => {
    for (const l of junk.levels) {
      expect(chapter.some((s) => s.id === l.story?.before), l.id).toBe(true);
      expect(chapter.some((s) => s.id === l.story?.after), l.id).toBe(true);
    }
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer, and Null in CAPITALS`, () => {
    for (const scene of chapter) {
      for (const line of scene.lines) {
        expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
        if (line.who === 'null') expect(line.text, line.text).toBe(line.text.toUpperCase());
      }
    }
  });

  it('hides Chip 13 in the Lost and Found, after the older chips', () => {
    const chip = MEMORY_CHIPS.find((c) => c.id === 'chip-13')!;
    expect(chip.levelId).toBe('junk-dimension-lost-found');
    expect(MEMORY_CHIPS.indexOf(chip)).toBeGreaterThan(MEMORY_CHIPS.findIndex((c) => c.id === 'chip-11'));
    expect(chip.scene.lines.some((l) => /AWAY/.test(l.text))).toBe(true); // it's about what Null threw away
  });
});

describe('the Junk Dimension shop', () => {
  const pup = WINGBOTS.find((w) => w.id === 'wing.vac-pup')!;
  const cushion = SHIELD_CORES.find((s) => s.id === 'shield.couch-cushion')!;

  it('adds two parts at the END of their lists, unlocked in the Junk Dimension, and no hulls', () => {
    expect(CATALOG.wings.indexOf(pup.id)).toBeGreaterThan(CATALOG.wings.indexOf('wing.firework-pod'));
    expect(CATALOG.shields.indexOf(cushion.id)).toBeGreaterThan(CATALOG.shields.indexOf('shield.umbrella'));
    for (const item of [pup, cushion]) {
      expect(item.unlock.kind === 'level' && item.unlock.level.startsWith('junk-dimension-'), item.id).toBe(true);
      expect(wordCount(item.blurb), item.id).toBeLessThanOrEqual(12);
    }
    for (const hull of HULLS) expect(hull.unlock.kind === 'level' && hull.unlock.level.startsWith('junk-dimension'), hull.id).toBe(false);
  });

  it('makes the Vac Pup a hungrier Saw Bot', () => {
    const saw = WINGBOTS.find((w) => w.id === 'wing.saw-bot')!.behavior;
    const vac = pup.behavior;
    if (saw.kind !== 'saw' || vac.kind !== 'saw') throw new Error('wrong kinds');
    expect(vac.biteRate * vac.damage).toBeGreaterThan(saw.biteRate * saw.damage);
  });

  it('makes the Couch Cushion big but slow to fluff back up', () => {
    const hubcap = SHIELD_CORES.find((s) => s.id === 'shield.hubcap')!;
    expect(cushion.capacity).toBeGreaterThan(hubcap.capacity);
    for (const other of SHIELD_CORES) if (other !== cushion) expect(cushion.rechargeDelay, other.id).toBeGreaterThan(other.rechargeDelay);
  });
});
