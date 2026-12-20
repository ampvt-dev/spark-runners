/**
 * ENDLESS MODE RULES: when it opens, how heat climbs (robots never stop getting
 * stronger, but there's always a way to dodge), the score, the scrap, the
 * pilot's best and callsign, and that old saves get the new Endless fields by
 * themselves.
 */
import { describe, expect, it } from 'vitest';
import {
  BUSY_PEAK,
  BUSY_RAMP_SECS,
  BUSY_START,
  STRENGTH,
  bankEndlessRun,
  bossHeat,
  busyLevel,
  MAX_SCORE,
  METRES_PER_SEC,
  POINTS_PER_BOSS,
  POINTS_PER_ROBOT,
  callsignOf,
  distanceText,
  endlessOpen,
  endlessScore,
  endlessScrap,
  heatAt,
  metresFlown,
  newEndlessRecord,
  recordRun,
  setCallsign,
} from '../src/systems/endless';
import { isCallsign } from '../src/systems/callsigns';
import { newProfile, newSaveFile, repairSave } from '../src/systems/save';
import { difficultyFor, unlockSupernova, supernovaClear, FAR_RIFT_FINALE } from '../src/systems/supernova';
import { DIFFICULTY } from '../src/data/difficulty';
import { evenOut } from '../src/systems/endlessPlan';
import { robotArmorMult, threatFor, withThreat } from '../src/systems/toughness';

describe('opening Endless', () => {
  it('opens only with the true ending (Static Prime beaten)', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    expect(endlessOpen(p)).toBe(false);
    unlockSupernova(p);
    expect(endlessOpen(p)).toBe(false); // Supernova alone isn't enough
    p.supernova.farRiftUnlocked = true;
    supernovaClear(p, FAR_RIFT_FINALE);
    expect(p.supernova.trueEnding).toBe(true);
    expect(endlessOpen(p)).toBe(true);
  });
});

describe('heat', () => {
  const BOTH = ['cadet', 'ace'] as const;

  it('robots get twice the armor every so many seconds, and it never stops', () => {
    for (const id of BOTH) {
      const { toughness, toughnessDoubles } = STRENGTH[id];
      expect(heatAt(0, id).toughness).toBe(toughness);
      expect(heatAt(toughnessDoubles, id).toughness).toBeCloseTo(toughness * 2);
      expect(heatAt(toughnessDoubles * 2, id).toughness).toBeCloseTo(toughness * 4);
      expect(heatAt(toughnessDoubles * 10, id).toughness).toBeCloseTo(toughness * 1024);
    }
  });

  it('bullets hurt more and more, and that never stops either', () => {
    for (const id of BOTH) {
      const { punch, punchDoubles } = STRENGTH[id];
      expect(heatAt(0, id).punch).toBe(punch);
      expect(heatAt(punchDoubles, id).punch).toBeCloseTo(punch * 2);
      expect(heatAt(punchDoubles * 5, id).punch).toBeCloseTo(punch * 32);
    }
  });

  it('gets busier for a few minutes, then stops, so there is always a way to dodge', () => {
    for (const id of BOTH) {
      expect(busyLevel(0, id)).toBe(0);
      expect(busyLevel(BUSY_RAMP_SECS[id] / 2, id)).toBeCloseTo(0.5);
      expect(busyLevel(BUSY_RAMP_SECS[id] * 10, id)).toBe(1);
      expect(heatAt(0, id)).toMatchObject(BUSY_START);
      expect(heatAt(5 * 60 * 60, id)).toMatchObject(BUSY_PEAK[id]);
      // Never faster or more often than the Far Rift in Supernova, the hardest world there is
      const farRift = withThreat(difficultyFor(id, true), threatFor('far-rift', id, true));
      expect(DIFFICULTY[id].bulletSpeed * BUSY_PEAK[id].bulletSpeed).toBeLessThanOrEqual(farRift.bulletSpeed);
      expect(DIFFICULTY[id].enemyFireRate * BUSY_PEAK[id].fireRate).toBeLessThanOrEqual(farRift.enemyFireRate);
    }
  });

  it('never gets easier as you fly', () => {
    for (const id of BOTH) {
      for (let s = 0; s < 900; s += 10) {
        const now = heatAt(s, id);
        const soon = heatAt(s + 10, id);
        for (const f of ['toughness', 'punch', 'bulletSpeed', 'fireRate', 'extraRobots', 'flyerRate'] as const) expect(soon[f], f).toBeGreaterThanOrEqual(now[f]);
        expect(soon.gap).toBeLessThanOrEqual(now.gap); // (less quiet between bunches)
      }
    }
  });

  it('is a real challenge for a Supernova ship: tougher than the hardest world within 5 minutes', () => {
    for (const id of BOTH) {
      // Robots from the Far Rift in Supernova, against the same robots in Endless
      const supernova = robotArmorMult('far-rift', difficultyFor(id, false).enemyArmor, true);
      const endless = (secs: number) => heatAt(secs, id).toughness * evenOut('far-rift') * DIFFICULTY[id].enemyArmor;
      expect(endless(0)).toBeLessThan(supernova / 2); // there's a warm-up
      expect(endless(5 * 60)).toBeGreaterThan(supernova);
      expect(endless(10 * 60)).toBeGreaterThan(supernova * 4);
    }
  });

  it('is gentler for Cadets than for Aces, all the way', () => {
    for (let s = 0; s < 1200; s += 30) {
      const c = heatAt(s, 'cadet');
      const a = heatAt(s, 'ace');
      for (const f of ['toughness', 'punch'] as const) expect(c[f], f).toBeLessThan(a[f]);
      for (const f of ['bulletSpeed', 'fireRate', 'extraRobots', 'flyerRate'] as const) expect(c[f], f).toBeLessThanOrEqual(a[f]);
      expect(c.gap).toBeGreaterThanOrEqual(a.gap);
    }
  });

  it('bosses get tougher too, but more slowly than the robots', () => {
    for (const id of BOTH) {
      expect(bossHeat(240, id)).toBe(heatAt(120, id).toughness);
      expect(bossHeat(600, id)).toBeGreaterThan(bossHeat(300, id));
      expect(bossHeat(600, id)).toBeLessThan(heatAt(600, id).toughness / 2);
    }
  });
});

describe('the score', () => {
  it('is robots plus bosses plus distance', () => {
    expect(metresFlown(60)).toBe(60 * METRES_PER_SEC);
    expect(endlessScore({ robots: 12, bosses: 1, secs: 60 })).toBe(12 * POINTS_PER_ROBOT + POINTS_PER_BOSS + 120);
    expect(endlessScore({ robots: 0, bosses: 0, secs: 0 })).toBe(0);
  });

  it('never goes below 0 or above the cap', () => {
    expect(endlessScore({ robots: -5, bosses: -1, secs: -10 })).toBe(0);
    expect(endlessScore({ robots: 10_000_000, bosses: 0, secs: 0 })).toBe(MAX_SCORE);
  });

  it('says the distance in metres, then kilometres', () => {
    expect(distanceText(850)).toBe('850 m');
    expect(distanceText(1000)).toBe('1.0 km');
    expect(distanceText(12_345)).toBe('12.3 km');
  });
});

describe('scrap from Endless', () => {
  it('keeps everything you collected, however much that is', () => {
    expect(endlessScrap(450)).toBe(450);
    expect(endlessScrap(12_345.6)).toBe(12_345);
    expect(endlessScrap(-3)).toBe(0);
  });
});

describe('banking a run', () => {
  it('adds all the scrap, the stats and the best score to the pilot', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'ace');
    p.scrap = 100;
    const report = { score: 2000, metres: 3000, robots: 90, bosses: 2, secs: 150.4, collected: 8700 };
    const banked = bankEndlessRun(p, report);
    expect(banked).toMatchObject({ scrap: 8700, newBest: true });
    expect(p.scrap).toBe(8800);
    expect(p.stats.robotsScrapped).toBe(92);
    expect(p.stats.playSecs).toBe(150);
    expect(p.endless.best).toBe(2000);
    // A worse run banks its scrap but isn't a new best
    expect(bankEndlessRun(p, { ...report, score: 10, collected: 40 })).toMatchObject({ scrap: 40, newBest: false });
    expect(p.endless.runs).toBe(2);
  });
});

describe("the pilot's record", () => {
  it('counts runs and keeps the best', () => {
    const rec = newEndlessRecord();
    expect(recordRun(rec, { score: 500, metres: 1200, robots: 30 })).toBe(true);
    expect(recordRun(rec, { score: 300, metres: 900, robots: 20 })).toBe(false);
    expect(recordRun(rec, { score: 500, metres: 1500, robots: 31 })).toBe(false); // a tie isn't a new best
    expect(rec).toMatchObject({ best: 500, bestMetres: 1200, bestRobots: 30, runs: 3 });
  });

  it('picks a callsign the first time, then keeps it', () => {
    const rec = newEndlessRecord();
    const first = callsignOf(rec, () => 0.5);
    expect(isCallsign(first)).toBe(true);
    expect(callsignOf(rec, () => 0)).toEqual(first);
  });

  it('replaces a broken callsign, and only saves real words', () => {
    const rec = { ...newEndlessRecord(), adj: 99, noun: 3 };
    expect(isCallsign(callsignOf(rec, () => 0))).toBe(true);
    setCallsign(rec, { adj: 2, noun: 5 });
    expect(rec).toMatchObject({ adj: 2, noun: 5 });
    setCallsign(rec, { adj: -1, noun: 5 });
    setCallsign(rec, { adj: 2.5, noun: 5 });
    expect(rec).toMatchObject({ adj: 2, noun: 5 });
  });
});

describe('saves', () => {
  it('give an old pilot (from before Endless) a fresh Endless record, and turn online scores on', () => {
    const old = JSON.parse(JSON.stringify(newSaveFile()));
    const pilot = JSON.parse(JSON.stringify(newProfile(1, 'Bolt', 'hero-1', 'ace')));
    delete pilot.endless;
    old.profiles[0] = pilot;
    delete old.settings.onlineScores;
    const save = repairSave(old);
    expect(save.profiles[0]!.endless).toEqual(newEndlessRecord());
    expect(save.settings.onlineScores).toBe(true);
  });

  it("keep a pilot's Endless record and a switched-off leaderboard", () => {
    const file = newSaveFile();
    file.profiles[1] = newProfile(2, 'Ziggy', 'hero-2', 'cadet');
    file.profiles[1].endless.best = 4321;
    file.settings.onlineScores = false;
    const save = repairSave(JSON.parse(JSON.stringify(file)));
    expect(save.profiles[1]!.endless.best).toBe(4321);
    expect(save.settings.onlineScores).toBe(false);
  });
});
