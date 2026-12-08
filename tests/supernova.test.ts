/**
 * SUPERNOVA MODE: how it unlocks, the switch, its own progress, how tough it
 * is (stacked on Cadet or Ace), elite robots, the extra boss phase, extra
 * waves, the Supernova Hangar tier, the big news (Far Rift, true ending),
 * the Spark shield helper, and save codes version 3 (still reading 1 and 2).
 */
import { describe, expect, it } from 'vitest';
import { DIFFICULTY, SUPERNOVA, SUPERNOVA_CARRY_OVER } from '../src/data/difficulty';
import { PAINTS } from '../src/data/cosmetics';
import { HULLS } from '../src/data/hulls';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { SHIELD_CORES } from '../src/data/cores';
import { WINGBOTS } from '../src/data/wingbots';
import { ITEMS } from '../src/data/items';
import { getBoss, getEnemy, getItem, getLevel, getStory } from '../src/data/registry';
import { BOSSES, ENEMIES, LEVELS, WORLDS } from '../src/data/worlds';
import type { EnemyAttack, Level } from '../src/data/types';
import { ECHO_DELAY, ECHO_EVERY, ELITE, SUPERNOVA_PHASE, bossFor, eliteOf, isEliteFlyer, isEliteSlot, levelFor, toughenAttack, wavesFor } from '../src/systems/elites';
import { newProfile, type Profile } from '../src/systems/save';
import { CATALOG, CODE_VERSION, cleanCode, makeSaveCode, readSaveCode, type CodeVersion } from '../src/systems/saveCode';
import { FIRST_SHARD_AFTER, REMIND_EVERY, SHARD_EVERY, SparkShieldHelper } from '../src/systems/sparkShield';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import {
  FAR_RIFT_FINALE,
  FAR_RIFT_FIRST,
  FINAL_LEVEL,
  GOLD_PAINT,
  LEGEND_HULL,
  NEWS_SCENES,
  chipsFound,
  difficultyFor,
  isCampaignBeaten,
  isPlaying,
  isSupernovaPart,
  needsSupernovaIntro,
  progressOf,
  setPlaying,
  shownInShop,
  supernovaClear,
  unlockSupernova,
  worldsFor,
} from '../src/systems/supernova';
import { isLevelOpen, isUnlocked } from '../src/systems/unlocks';

const pilot = (): Profile => newProfile(1, 'Nova', 'hero-2', 'cadet');

/** A pilot who has just beaten Emperor Null (the campaign). */
function champion(): Profile {
  const p = pilot();
  p.campaignBeaten = true;
  p.scrap = 4321;
  p.loadout.hull = 'hull.tin-turtle';
  return p;
}

describe('unlocking Supernova', () => {
  it('reads the end of the campaign from ONE place (FINAL_LEVEL)', () => {
    expect(FINAL_LEVEL).toBe('null-citadel-4');
  });

  it('opens when the campaign is beaten: by the flag, or by clearing the final level', () => {
    const p = pilot();
    expect(isCampaignBeaten(p)).toBe(false);
    expect(needsSupernovaIntro(p)).toBe(false);
    p.campaign.levelsDone.push(FINAL_LEVEL);
    expect(isCampaignBeaten(p)).toBe(true);
    expect(needsSupernovaIntro(champion())).toBe(true);
  });

  it('plays the unlock scene once, then switches Supernova on with Rustfall 1 open', () => {
    const p = champion();
    unlockSupernova(p);
    expect(needsSupernovaIntro(p)).toBe(false);
    expect(isPlaying(p)).toBe(true);
    expect(p.supernova.levelsOpen).toContain('rustfall-1');
  });

  it('carries the ship and scrap over (decision D4: one switch)', () => {
    expect(SUPERNOVA_CARRY_OVER).toBe(true);
    const p = champion();
    unlockSupernova(p);
    expect(p.scrap).toBe(4321);
    expect(p.loadout.hull).toBe('hull.tin-turtle');
  });

  it('starts fresh (keeping paint and stickers) if carry-over is ever switched off', () => {
    const p = champion();
    p.loadout.paint = 'paint.sky-blue';
    unlockSupernova(p, false);
    expect(p.scrap).toBe(0);
    expect(p.loadout.hull).toBe('hull.scrapper');
    expect(p.loadout.paint).toBe('paint.sky-blue');
  });
});

describe('the Supernova switch', () => {
  it("can't be switched on before Supernova is unlocked", () => {
    const p = pilot();
    setPlaying(p, true);
    expect(isPlaying(p)).toBe(false);
  });

  it('swaps between campaign progress and Supernova progress', () => {
    const p = champion();
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2'];
    unlockSupernova(p);
    expect(progressOf(p)).toBe(p.supernova);
    expect(isLevelOpen(progressOf(p), WORLDS, 'rustfall-2')).toBe(false); // Supernova starts at the beginning
    setPlaying(p, false);
    expect(progressOf(p)).toBe(p.campaign);
    expect(isLevelOpen(progressOf(p), WORLDS, 'rustfall-3')).toBe(true);
  });

  it('only shows the Far Rift on the galaxy map in Supernova', () => {
    const p = champion();
    expect(worldsFor(p, WORLDS).map((w) => w.id)).not.toContain('far-rift');
    unlockSupernova(p);
    expect(worldsFor(p, WORLDS).map((w) => w.id)).toContain('far-rift');
  });

  it('shows Memory Chips found in either mode, each once', () => {
    const p = champion();
    p.campaign.memoryChips = ['chip-1', 'chip-2'];
    p.supernova.memoryChips = ['chip-2', 'chip-14'];
    expect(chipsFound(p)).toEqual(['chip-1', 'chip-2', 'chip-14']);
  });
});

describe('how tough Supernova is', () => {
  it('stacks on top of Cadet and Ace (PLAN 3.5)', () => {
    expect(SUPERNOVA).toMatchObject({ enemyArmor: 1.6, bulletSpeed: 1.25, waveDensity: 1.4, scrapMult: 2.5, extraWaves: true, eliteVariants: true });
    for (const id of ['cadet', 'ace'] as const) {
      const base = DIFFICULTY[id];
      const sn = difficultyFor(id, true);
      expect(sn.enemyArmor).toBeCloseTo(base.enemyArmor * 1.6);
      expect(sn.bulletSpeed).toBeCloseTo(base.bulletSpeed * 1.25);
      expect(sn.waveDensity).toBeCloseTo(base.waveDensity * 1.4);
      expect(sn.scrapMult).toBeCloseTo(base.scrapMult * 2.5);
      // The pilot's own helps stay the same
      expect(sn.priceMult).toBe(base.priceMult);
      expect(sn.bonusShield).toBe(base.bonusShield);
      expect(sn.magnet).toBe(base.magnet);
      expect(difficultyFor(id, false)).toBe(base);
    }
  });
});

describe('elite robots', () => {
  const aimed: EnemyAttack = { kind: 'aimed', every: [2, 3], bulletSpeed: 300 };

  it('turn an aimed shot into a fan of 3, and fire a bit more often', () => {
    const tough = toughenAttack(aimed);
    expect(tough.kind).toBe('spread');
    if (tough.kind !== 'spread') return;
    expect(tough.count).toBe(ELITE.aimedFan);
    expect(tough.every[0]).toBeLessThan(2);
  });

  it('add shots to fans and rings, and leave quiet robots quiet', () => {
    const fan = toughenAttack({ kind: 'spread', every: [2, 3], bulletSpeed: 300, count: 3, angle: 12 });
    const ring = toughenAttack({ kind: 'ring', every: [2, 3], bulletSpeed: 200, count: 8 });
    expect(fan.kind === 'spread' && fan.count).toBe(5);
    expect(ring.kind === 'ring' && ring.count).toBe(12);
    expect(toughenAttack({ kind: 'none' })).toEqual({ kind: 'none' });
  });

  it('work for EVERY robot (the general rule), with more armor and scrap', () => {
    for (const e of ENEMIES) {
      const elite = eliteOf(e);
      expect(elite.id).toBe(e.id); // same id: secrets and co-op still work
      if (e.elite?.armor === undefined) expect(elite.armor, e.id).toBeGreaterThan(e.armor);
      expect(eliteOf(e)).toBe(elite); // made once, then kept
    }
  });

  it("let one robot change the rule for itself (the Spark Plug's elite stays easy)", () => {
    const plug = getEnemy('far-rift-spark-plug');
    expect(eliteOf(plug).armor).toBe(plug.armor);
    expect(eliteOf(plug).attack).toEqual({ kind: 'none' }); // still never shoots
  });

  it('lead every formation, and every 4th loose flyer', () => {
    expect(isEliteSlot(0)).toBe(true);
    expect(isEliteSlot(1)).toBe(false);
    expect([0, 1, 2, 3, 4, 5, 6, 7].map(isEliteFlyer)).toEqual([false, false, false, true, false, false, false, true]);
  });
});

describe('the extra boss phase', () => {
  it('gives every boss one more gold phase in Supernova (and none in the campaign)', () => {
    for (const boss of BOSSES) {
      expect(bossFor(boss, false)).toBe(boss);
      const sn = bossFor(boss, true);
      if (boss.supernovaPhase === 'none') {
        expect(sn.phases.length, boss.id).toBe(boss.phases.length);
        continue;
      }
      expect(sn.phases.length, boss.id).toBe(boss.phases.length + 1);
      const extra = sn.phases[sn.phases.length - 1];
      const last = boss.phases[boss.phases.length - 1];
      if (!boss.supernovaPhase) {
        expect(extra.armor).toBeLessThan(last.armor); // so the fight isn't twice as long
        expect(extra.glow).toBeDefined();
        expect(extra.attacks.length).toBe(last.attacks.length + 1);
        expect(extra.move.range).toBeLessThanOrEqual(SUPERNOVA_PHASE.maxRange);
      }
    }
  });

  it("has a droid line that's short enough", () => {
    expect(wordCount(SUPERNOVA_PHASE.line)).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('can be set per boss, or switched off (Static Prime)', () => {
    const prime = getBoss('far-rift-static-prime');
    expect(prime.supernovaPhase).toBe('none');
    const own = { ...getBoss('rustfall-scrapjaw'), supernovaPhase: { ...getBoss('rustfall-scrapjaw').phases[0], line: 'Mine!' } };
    expect(bossFor(own, true).phases.at(-1)?.line).toBe('Mine!');
  });
});

describe('extra waves', () => {
  const rust1 = getLevel('rustfall-1');

  it('leaves Supernova-only waves out of the campaign', () => {
    expect(rust1.waves.some((w) => w.supernovaOnly)).toBe(true);
    expect(wavesFor(rust1, false).some((w) => w.supernovaOnly)).toBe(false);
  });

  it('brings them in Supernova, plus an echo of every 4th wave', () => {
    const sn = wavesFor(rust1, true);
    const echoes = sn.length - rust1.waves.length;
    expect(echoes).toBeGreaterThan(0);
    expect(echoes).toBeLessThanOrEqual(Math.ceil(rust1.waves.length / ECHO_EVERY));
    expect(levelFor(rust1, true).waves).toEqual(sn);
  });

  it('never echoes secret robots or robots sneaking up from behind, and every echo is in time', () => {
    for (const l of LEVELS) {
      const added = wavesFor(l, true).slice(l.waves.length);
      for (const w of added) {
        expect(w.tag, l.id).toBeUndefined();
        expect(w.path, l.id).not.toBe('rise');
        expect(w.at, l.id).toBeLessThan(l.lengthSecs);
      }
    }
  });

  it('echoes come 2 seconds after the wave they copy', () => {
    const l: Level = { ...rust1, waves: rust1.waves.filter((w) => !w.supernovaOnly && !w.tag) };
    const sorted = [...l.waves].sort((a, b) => a.at - b.at);
    const echo = wavesFor(l, true)[l.waves.length];
    expect(echo.at).toBe(sorted[ECHO_EVERY - 1].at + ECHO_DELAY);
  });
});

describe('the Supernova Hangar tier', () => {
  const tier = ITEMS.filter(isSupernovaPart);

  it('has a nose cannon, a shield core and a wingbot, plus the legendary hull', () => {
    expect(tier.map((i) => i.id).sort()).toEqual(['hull.rift-runner', 'nose.star-shower', 'shield.halo', 'wing.twinkle'].sort());
    expect(getItem(LEGEND_HULL).unlock).toEqual({ kind: 'trueEnding' });
  });

  it('went on the END of each list, and keeps its place (save codes number parts by place)', () => {
    // Each Supernova part comes right after the last campaign part that was there before it...
    expect(CATALOG.noses.indexOf('nose.star-shower')).toBe(CATALOG.noses.indexOf('nose.cog-cannon') + 1);
    expect(CATALOG.shields.indexOf('shield.halo')).toBe(CATALOG.shields.indexOf('shield.couch-cushion') + 1);
    expect(CATALOG.wings.indexOf('wing.twinkle')).toBe(CATALOG.wings.indexOf('wing.vac-pup') + 1);
    expect(CATALOG.hulls.indexOf(LEGEND_HULL)).toBe(CATALOG.hulls.indexOf('hull.tin-turtle') + 1);
    // (The gold paint was last until the earned paints came, after it: src/systems/milestones.ts)
    expect(PAINTS.filter((p) => !p.earn).at(-1)?.id).toBe(GOLD_PAINT);
    expect(CATALOG.paints.indexOf(GOLD_PAINT)).toBe(CATALOG.paints.indexOf('paint.robot-chrome') + 1);
    // ...and only the depth pass's world parts came after it
    const DEPTH_PASS = ['nose.thistle-blaster', 'nose.bubble-popper', 'shield.snow-globe'];
    const after = (list: { id: string }[], id: string) => list.slice(list.findIndex((i) => i.id === id) + 1).map((i) => i.id);
    for (const id of [...after(NOSE_CANNONS, 'nose.star-shower'), ...after(SHIELD_CORES, 'shield.halo')]) expect(DEPTH_PASS, id).toContain(id);
    expect(after(WINGBOTS, 'wing.twinkle')).toEqual([]);
    for (const hull of HULLS.slice(HULLS.findIndex((h) => h.id === LEGEND_HULL) + 1)) expect(hull.unlock.kind, hull.id).toBe('level');
  });

  it('stays a surprise until Supernova is unlocked; the legendary hull waits for the true ending', () => {
    const p = champion();
    const star = getItem('nose.star-shower');
    expect(shownInShop(star, p)).toBe(false);
    expect(isUnlocked(star.unlock, p.campaign, p.supernova)).toBe(false);
    unlockSupernova(p);
    expect(shownInShop(star, p)).toBe(true);
    expect(isUnlocked(star.unlock, p.campaign, p.supernova)).toBe(true);
    const hull = getItem(LEGEND_HULL);
    expect(isUnlocked(hull.unlock, p.campaign, p.supernova)).toBe(false);
    p.supernova.trueEnding = true;
    expect(isUnlocked(hull.unlock, p.campaign, p.supernova)).toBe(true);
    // Without the Supernova flags, Supernova parts stay locked
    expect(isUnlocked(star.unlock, p.campaign)).toBe(false);
  });

  it('costs more than the campaign parts in the same slot (tier 2 to 3)', () => {
    for (const part of tier.filter((i) => i.unlock.kind === 'supernova')) {
      const campaign = ITEMS.filter((i) => i.slot === part.slot && !isSupernovaPart(i));
      expect(part.price, part.id).toBeGreaterThan(Math.max(...campaign.map((i) => i.price)));
    }
  });
});

describe('the big news', () => {
  it('opens the Far Rift the first time Emperor Null falls in Supernova', () => {
    const p = champion();
    unlockSupernova(p);
    expect(supernovaClear(p, 'rustfall-1')).toBeNull();
    expect(supernovaClear(p, FINAL_LEVEL)).toBe('farRift');
    expect(p.supernova.farRiftUnlocked).toBe(true);
    expect(p.supernova.levelsOpen).toContain(FAR_RIFT_FIRST);
    expect(supernovaClear(p, FINAL_LEVEL)).toBeNull(); // only once
  });

  it('gives the true ending (and the gold paint, worn) for beating Static Prime', () => {
    const p = champion();
    unlockSupernova(p);
    expect(supernovaClear(p, FAR_RIFT_FINALE)).toBe('trueEnding');
    expect(p.supernova.trueEnding).toBe(true);
    expect(p.cosmeticsOwned).toContain(GOLD_PAINT);
    expect(p.loadout.paint).toBe(GOLD_PAINT);
    expect(supernovaClear(p, FAR_RIFT_FINALE)).toBeNull();
  });

  it('plays story scenes that exist', () => {
    for (const ids of Object.values(NEWS_SCENES)) for (const id of ids) expect(getStory(id).id).toBe(id);
  });
});

describe('the Spark shield helper (nobody gets stuck)', () => {
  /** Runs the helper for `secs` seconds in 0.1s steps; counts shards and reminders. */
  function run(secs: number, full: (t: number) => boolean) {
    const help = new SparkShieldHelper();
    let shards = 0;
    let reminders = 0;
    for (let t = 0; t < secs; t += 0.1) {
      const h = help.update(0.1, full(t));
      if (h.shard) shards++;
      if (h.remind) reminders++;
    }
    return { shards, reminders };
  }

  it('beams down Spark shards every few seconds while the meter is empty', () => {
    const { shards } = run(FIRST_SHARD_AFTER + SHARD_EVERY * 3 + 0.5, () => false);
    expect(shards).toBe(4);
  });

  it('stops sending shards once the meter is full', () => {
    expect(run(30, () => true).shards).toBe(0);
  });

  it('reminds the pilot what to do now and then', () => {
    expect(run(REMIND_EVERY * 2 + 0.5, () => false).reminders).toBe(2);
  });
});

describe('save codes, version 3', () => {
  /** A Supernova pilot with everything filled in. */
  function supernovaPilot(): Profile {
    const p = champion();
    unlockSupernova(p);
    supernovaClear(p, FINAL_LEVEL);
    supernovaClear(p, FAR_RIFT_FINALE);
    p.supernova.levelsDone = ['rustfall-1', 'rustfall-2', 'far-rift-1'];
    p.supernova.secretsFound = [CATALOG.secrets[0]];
    p.supernova.memoryChips = ['chip-14', 'chip-15'];
    return p;
  }

  function roundTrip(p: Profile, version: CodeVersion = CODE_VERSION): Profile {
    const result = readSaveCode(makeSaveCode(p, version), p.slot);
    if (!result.ok) throw new Error(`could not read: ${result.reason}`);
    return result.profile;
  }

  it('is version 4 (the garage came after Supernova)', () => {
    expect(CODE_VERSION).toBe(4);
  });

  it('brings back Supernova progress, the Far Rift and the true ending', () => {
    const p = supernovaPilot();
    const back = roundTrip(p);
    expect(back.campaignBeaten).toBe(true);
    expect(back.supernova.unlocked).toBe(true);
    expect(back.supernova.farRiftUnlocked).toBe(true);
    expect(back.supernova.trueEnding).toBe(true);
    expect(back.supernova.levelsDone).toEqual(p.supernova.levelsDone);
    expect(back.supernova.secretsFound).toEqual(p.supernova.secretsFound);
    expect(back.supernova.memoryChips).toEqual(['chip-14', 'chip-15']);
    expect(back.loadout.paint).toBe(GOLD_PAINT);
    // Open levels are worked out again: the start, the Far Rift, and the secret level found
    expect(back.supernova.levelsOpen).toEqual(expect.arrayContaining(['rustfall-1', FAR_RIFT_FIRST, 'rustfall-vault']));
    expect(isLevelOpen(back.supernova, WORLDS, 'far-rift-2')).toBe(true); // far-rift-1 is done
    expect(back.supernova.playing).toBe(false); // a restored pilot starts with the switch off
  });

  it('keeps a beaten campaign without Supernova, and makes a code at most one letter longer', () => {
    const p = champion();
    const back = roundTrip(p);
    expect(back.campaignBeaten).toBe(true);
    expect(back.supernova.unlocked).toBe(false);
    expect(back.supernova.levelsOpen).toEqual([]);
    const grew = cleanCode(makeSaveCode(p, 3)).length - cleanCode(makeSaveCode(p, 2)).length;
    expect(grew).toBeLessThanOrEqual(1);
  });

  it('keeps the Far Rift closed for a Supernova pilot who has not reached it', () => {
    const p = champion();
    unlockSupernova(p);
    const back = roundTrip(p);
    expect(back.supernova.unlocked).toBe(true);
    expect(back.supernova.farRiftUnlocked).toBe(false);
    expect(back.supernova.levelsOpen).not.toContain(FAR_RIFT_FIRST);
  });

  it('still reads version 1 and version 2 codes (made by this game today)', () => {
    const p = supernovaPilot();
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2'];
    p.campaign.memoryChips = ['chip-1'];
    for (const version of [1, 2] as const) {
      const back = roundTrip(p, version);
      expect(back.name, `v${version}`).toBe('Nova');
      expect(back.scrap).toBe(p.scrap);
      expect(back.campaign.levelsDone).toEqual(['rustfall-1', 'rustfall-2']);
      expect(back.supernova.unlocked).toBe(false); // old codes know nothing of Supernova
    }
    expect(roundTrip(p, 2).campaign.memoryChips).toEqual(['chip-1']);
    expect(roundTrip(p, 1).campaign.memoryChips).toEqual([]);
  });

  it('reads a real version 2 code letter for letter (from tests/saveCode.test.ts)', () => {
    const result = readSaveCode('8B8J-0Q5S-G000-0000-0010-00C0-4268-C3', 1);
    expect(result.ok && result.profile.campaign.levelsDone).toEqual(['rustfall-1']);
    expect(result.ok && result.profile.supernova.unlocked).toBe(false);
  });

  it.runIf(CATALOG.levels.includes(FINAL_LEVEL))('knows an old code beat the campaign from its cleared levels', () => {
    const p = pilot();
    p.campaign.levelsDone = [FINAL_LEVEL];
    expect(roundTrip(p, 2).campaignBeaten).toBe(true);
  });
});
