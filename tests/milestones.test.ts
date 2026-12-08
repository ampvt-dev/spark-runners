/**
 * MILESTONES (src/systems/milestones.ts): paints and stickers you earn by
 * playing, from counts over all your play. (Playtest, Dec 2026.)
 */
import { describe, expect, it } from 'vitest';
import { COSMETICS, DECALS, PAINTS } from '../src/data/cosmetics';
import { getAsset } from '../src/data/assets';
import { LEVELS } from '../src/data/levels';
import { MEMORY_CHIPS } from '../src/data/memoryChips';
import type { MilestoneStat } from '../src/data/types';
import { buyCosmetic, equipCosmetic, ownsCosmetic } from '../src/systems/cosmetics';
import {
  EARNABLE,
  countRun,
  earnCosmetics,
  earnedLine,
  goalText,
  progressToward,
  repairMilestones,
  statValue,
} from '../src/systems/milestones';
import { newProfile, repairSave } from '../src/systems/save';
import { makeSaveCode, readSaveCode } from '../src/systems/saveCode';

const pilot = () => newProfile(1, 'Mo', 'hero-1', 'ace');
const words = (line: string) => line.split(/\s+/).filter(Boolean).length;
const ALL_STATS: MilestoneStat[] = ['robots', 'scrap', 'secrets', 'chips', 'closeCalls', 'flawless', 'bosses', 'stars'];

describe('the earned paints and stickers', () => {
  it('has goals for every kind of count the playtest asked for', () => {
    const stats = new Set(EARNABLE.map((e) => e.earn.stat));
    for (const stat of ALL_STATS) expect(stats.has(stat), stat).toBe(true);
    expect(EARNABLE.filter((e) => e.kind === 'paint').length).toBeGreaterThanOrEqual(5);
    expect(EARNABLE.filter((e) => e.kind === 'decal').length).toBeGreaterThanOrEqual(5);
  });

  it('only asks for what the game has: no more secrets, chips or stars than exist', () => {
    const secrets = LEVELS.flatMap((l) => l.secrets ?? []).length;
    for (const e of EARNABLE) {
      if (e.earn.stat === 'secrets') expect(e.earn.count, e.id).toBeLessThanOrEqual(secrets);
      if (e.earn.stat === 'chips') expect(e.earn.count, e.id).toBeLessThanOrEqual(MEMORY_CHIPS.length);
      if (e.earn.stat === 'stars') expect(e.earn.count, e.id).toBeLessThanOrEqual(LEVELS.length * 3);
      expect(e.earn.count, e.id).toBeGreaterThan(0);
    }
  });

  it('come after every paint and sticker that is sold (save codes number them by place)', () => {
    const firstEarnedPaint = PAINTS.findIndex((p) => p.earn);
    const firstEarnedDecal = DECALS.findIndex((d) => d.earn);
    expect(PAINTS.slice(firstEarnedPaint).every((p) => p.earn)).toBe(true);
    expect(DECALS.slice(firstEarnedDecal).every((d) => d.earn)).toBe(true);
  });

  it('give every earned sticker a picture in the asset list, and short words', () => {
    for (const e of EARNABLE) {
      if (e.kind === 'decal') expect(() => getAsset(e.art), e.id).not.toThrow();
      expect(words(goalText(e.earn)), e.id).toBeLessThanOrEqual(12);
      expect(words(earnedLine(e)), e.id).toBeLessThanOrEqual(12);
      expect(words(e.blurb), e.id).toBeLessThanOrEqual(12);
    }
  });

  it("can't be bought, and aren't owned until earned", () => {
    const p = pilot();
    p.scrap = 1_000_000;
    for (const e of EARNABLE) {
      expect(ownsCosmetic(p, e), e.id).toBe(false);
      expect(buyCosmetic(p, e, 1)).toEqual({ ok: false, reason: 'earn-it' });
      expect(equipCosmetic(p, e).ok).toBe(false);
    }
    expect(p.scrap).toBe(1_000_000);
  });
});

describe('counting', () => {
  it('works out secrets, chips and stars from progress (each secret and chip once)', () => {
    const p = pilot();
    p.campaign.secretsFound = ['a', 'b'];
    p.supernova.secretsFound = ['b', 'c'];
    p.campaign.memoryChips = ['x'];
    p.supernova.memoryChips = ['x', 'y'];
    p.campaign.stars = { one: 3, two: 1 };
    p.supernova.stars = { one: 2 };
    expect(statValue(p, 'secrets')).toBe(3);
    expect(statValue(p, 'chips')).toBe(2);
    expect(statValue(p, 'stars')).toBe(6);
  });

  it('adds a run to the counts', () => {
    const p = pilot();
    countRun(p, { robots: 40, scrap: 300, closeCalls: 12, flawless: true, bosses: 1, secs: 95.6 });
    countRun(p, { robots: 10, scrap: 50, closeCalls: 3 });
    expect(p.stats).toEqual({ playSecs: 96, robotsScrapped: 50, scrapEarned: 350, closeCalls: 15, flawless: 1, bossesBeaten: 1 });
  });

  it('ignores strange numbers', () => {
    const p = pilot();
    countRun(p, { robots: -5, scrap: Number.NaN, closeCalls: 2.9 });
    expect(p.stats.robotsScrapped).toBe(0);
    expect(p.stats.scrapEarned).toBe(0);
    expect(p.stats.closeCalls).toBe(2);
  });
});

describe('earning', () => {
  it('hands out a paint the moment its goal is reached, once', () => {
    const p = pilot();
    const steel = COSMETICS.find((c) => c.id === 'paint.scrapper-steel')!;
    expect(countRun(p, { robots: 499, scrap: 0, closeCalls: 0 })).toEqual([]);
    expect(progressToward(p, steel.earn!)).toEqual({ have: 499, need: 500, done: false });
    expect(countRun(p, { robots: 1, scrap: 0, closeCalls: 0 })).toEqual([steel]);
    expect(ownsCosmetic(p, steel)).toBe(true);
    expect(equipCosmetic(p, steel).ok).toBe(true);
    expect(countRun(p, { robots: 50, scrap: 0, closeCalls: 0 })).toEqual([]); // not twice
    expect(p.cosmeticsOwned.filter((id) => id === steel.id)).toHaveLength(1);
  });

  it('can earn several at once (a big Endless run)', () => {
    const p = pilot();
    const earned = countRun(p, { robots: 2000, scrap: 6000, closeCalls: 150 });
    expect(earned.map((e) => e.id).sort()).toEqual(['decal.bolt-jar', 'decal.close-call', 'decal.wrench', 'paint.scrapper-steel']);
  });

  it('progress never shows more than the goal', () => {
    const p = pilot();
    p.stats.robotsScrapped = 9999;
    expect(progressToward(p, { stat: 'robots', count: 500 })).toEqual({ have: 500, need: 500, done: true });
  });
});

describe('saves and codes', () => {
  it("gives an old pilot what they've already earned when the save loads", () => {
    const old = pilot();
    const raw = JSON.parse(JSON.stringify(old));
    raw.stats = { playSecs: 100, robotsScrapped: 600 }; // a save from before milestones
    raw.campaign.secretsFound = ['s1', 's2', 's3'];
    const save = repairSave({ version: 1, profiles: [raw, null], settings: {} });
    const p = save.profiles[0]!;
    expect(p.stats.scrapEarned).toBe(0);
    expect(p.cosmeticsOwned).toContain('paint.scrapper-steel');
    expect(p.cosmeticsOwned).toContain('decal.treasure-map');
  });

  it('keeps earned paints and stickers in a save code, and the counts they prove', () => {
    const p = pilot();
    countRun(p, { robots: 1600, scrap: 5200, closeCalls: 40 });
    expect(p.cosmeticsOwned).toEqual(expect.arrayContaining(['paint.scrapper-steel', 'decal.wrench', 'decal.bolt-jar']));
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.cosmeticsOwned).toEqual(expect.arrayContaining(['paint.scrapper-steel', 'decal.wrench', 'decal.bolt-jar']));
    // Counts aren't in codes, but the earned ones prove at least this much
    expect(back.profile.stats.robotsScrapped).toBe(1500);
    expect(back.profile.stats.scrapEarned).toBe(5000);
    expect(back.profile.stats.closeCalls).toBe(0);
  });

  it('repairs counts to whole numbers and never takes away an earned one', () => {
    const p = pilot();
    p.stats.robotsScrapped = 12.7;
    p.cosmeticsOwned.push('paint.rumble-orange');
    repairMilestones(p);
    expect(p.stats.robotsScrapped).toBe(5000);
    expect(p.cosmeticsOwned).toContain('paint.rumble-orange');
    expect(p.cosmeticsOwned).toContain('paint.scrapper-steel'); // 5000 is past 500 too
    expect(earnCosmetics(p)).toEqual([]);
  });
});
