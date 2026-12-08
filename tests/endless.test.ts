/**
 * ENDLESS MODE RULES: when it opens, how heat climbs (and stops at a fair
 * peak), the score, the scrap cap, the pilot's best and callsign, and that
 * old saves get the new Endless fields by themselves.
 */
import { describe, expect, it } from 'vitest';
import {
  ENDLESS_SCRAP_CAP,
  bankEndlessRun,
  HEAT_PEAK,
  HEAT_RAMP_SECS,
  HEAT_START,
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
  heatLevel,
  metresFlown,
  newEndlessRecord,
  recordRun,
  setCallsign,
} from '../src/systems/endless';
import { isCallsign } from '../src/systems/callsigns';
import { newProfile, newSaveFile, repairSave } from '../src/systems/save';
import { unlockSupernova, supernovaClear, FAR_RIFT_FINALE } from '../src/systems/supernova';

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
  it('starts at 0, climbs steadily, and stops at 1', () => {
    for (const id of ['cadet', 'ace'] as const) {
      expect(heatLevel(0, id)).toBe(0);
      expect(heatLevel(HEAT_RAMP_SECS[id] / 2, id)).toBeCloseTo(0.5);
      expect(heatLevel(HEAT_RAMP_SECS[id], id)).toBe(1);
      expect(heatLevel(HEAT_RAMP_SECS[id] * 10, id)).toBe(1);
      let last = -1;
      for (let s = 0; s <= HEAT_RAMP_SECS[id] + 60; s += 5) {
        const h = heatLevel(s, id);
        expect(h).toBeGreaterThanOrEqual(last); // never gets easier
        last = h;
      }
    }
  });

  it('makes robots tougher, faster-shooting and closer together as it climbs', () => {
    const start = heatAt(0, 'ace');
    const mid = heatAt(240, 'ace');
    const peak = heatAt(10_000, 'ace');
    expect(start).toEqual(HEAT_START);
    expect(mid.toughness).toBeGreaterThan(start.toughness);
    expect(peak.toughness).toBeGreaterThan(mid.toughness);
    expect(peak.bulletSpeed).toBeGreaterThan(start.bulletSpeed);
    expect(peak.fireRate).toBeGreaterThan(start.fireRate);
    expect(peak.gap).toBeLessThan(start.gap);
    expect(peak.extraRobots).toBeGreaterThan(start.extraRobots);
    expect(peak.flyerRate).toBeGreaterThan(start.flyerRate);
  });

  it('has a cap: after hours of flying it is exactly the peak, never more', () => {
    for (const id of ['cadet', 'ace'] as const) expect(heatAt(5 * 60 * 60, id)).toEqual(HEAT_PEAK[id]);
  });

  it("stays fair on Cadet: Cadet's peak is gentler than Ace's on every number", () => {
    const c = HEAT_PEAK.cadet;
    const a = HEAT_PEAK.ace;
    expect(c.toughness).toBeLessThan(a.toughness);
    expect(c.bulletSpeed).toBeLessThan(a.bulletSpeed);
    expect(c.fireRate).toBeLessThan(a.fireRate);
    expect(c.gap).toBeGreaterThan(a.gap);
    expect(c.extraRobots).toBeLessThan(a.extraRobots);
    expect(c.flyerRate).toBeLessThan(a.flyerRate);
    expect(HEAT_RAMP_SECS.cadet).toBeGreaterThan(HEAT_RAMP_SECS.ace); // and Cadets warm up slower
    // At any moment, a Cadet's run is no harder than an Ace's
    for (let s = 0; s < 900; s += 30) expect(heatAt(s, 'cadet').toughness).toBeLessThanOrEqual(heatAt(s, 'ace').toughness);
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
  it('keeps what you collected, up to the cap (so Endless is no scrap farm)', () => {
    expect(endlessScrap(450)).toBe(450);
    expect(endlessScrap(ENDLESS_SCRAP_CAP + 5000)).toBe(ENDLESS_SCRAP_CAP);
    expect(endlessScrap(-3)).toBe(0);
  });
});

describe('banking a run', () => {
  it('adds the capped scrap, the stats and the best score to the pilot', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'ace');
    p.scrap = 100;
    const report = { score: 2000, metres: 3000, robots: 90, bosses: 2, secs: 150.4, collected: ENDLESS_SCRAP_CAP + 700 };
    const banked = bankEndlessRun(p, report);
    expect(banked).toEqual({ scrap: ENDLESS_SCRAP_CAP, capped: true, newBest: true, earned: [] });
    expect(p.scrap).toBe(100 + ENDLESS_SCRAP_CAP);
    expect(p.stats.robotsScrapped).toBe(92);
    expect(p.stats.playSecs).toBe(150);
    expect(p.endless.best).toBe(2000);
    // A worse run banks its scrap but isn't a new best
    expect(bankEndlessRun(p, { ...report, score: 10, collected: 40 })).toMatchObject({ scrap: 40, capped: false, newBest: false });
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
