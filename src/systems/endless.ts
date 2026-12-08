/**
 * ENDLESS MODE: the rules (no Phaser here, so tests/endless.test.ts can check them).
 *
 * Endless opens after the TRUE ENDING (beating Static Prime in the Far Rift).
 * You fly through the worlds one after another, with your own ship, and it
 * keeps getting harder until you're knocked out. Then you get a score.
 *
 * HEAT: how hard it is right now, from 0 (just started) to 1 (as hard as it
 * gets). It climbs smoothly with time, then stays at 1, so a run is always
 * fair: Cadets top out lower than Aces. Heat makes robots:
 *   - tougher (more armor),
 *   - shoot faster bullets, and more often,
 *   - come closer together, in bigger groups.
 *
 * SCORE: 10 points for every robot you scrap, 250 for a boss, and 1 point
 * for every 10 metres you fly.
 *
 * SCRAP: you keep the scrap you collect, like in a normal level, but only
 * up to ENDLESS_SCRAP_CAP each run. Otherwise flying Endless for hours would
 * buy the whole shop.
 *
 * Each pilot keeps their best score, and a made-up callsign for the world
 * leaderboard (src/systems/callsigns.ts), in profile.endless.
 */
import type { Cosmetic } from '../data/types';
import { countRun } from './milestones';
import type { Profile } from './save';
import type { DifficultyId } from '../data/difficulty';
import { isCallsign, rollCallsign, type Callsign, type Rng } from './callsigns';

/** The level id Endless runs under (it's made up as you fly: there's no level file). */
export const ENDLESS_LEVEL_ID = 'endless';

// --- Opening Endless ----------------------------------------------------------------

/** Endless is open once the pilot has the true ending (Static Prime is beaten). */
export function endlessOpen(p: { supernova: { trueEnding: boolean } }): boolean {
  return p.supernova.trueEnding === true;
}

// --- Heat: how hard it is right now ------------------------------------------------

/** Everything heat changes. */
export interface HeatNumbers {
  toughness: number; // × robot armor (like a world's toughness, src/systems/toughness.ts)
  bulletSpeed: number; // × robot bullet speed (on top of Cadet or Ace)
  fireRate: number; // × how often robots shoot (on top of Cadet or Ace)
  punch: number; // × how much robot bullets hurt (like a world's punch, src/systems/toughness.ts)
  gap: number; // seconds of quiet between one bunch of robots and the next
  extraRobots: number; // robots added to each formation
  flyerRate: number; // × how often loose flyers come
}

/** How it starts, for everyone: a warm-up. */
export const HEAT_START: HeatNumbers = { toughness: 2, bulletSpeed: 1, fireRate: 1, punch: 2, gap: 5, extraRobots: 0, flyerRate: 1 };

/** The hardest it ever gets (heat 1). Cadets stop lower, so it stays fair. */
export const HEAT_PEAK: Record<DifficultyId, HeatNumbers> = {
  cadet: { toughness: 5, bulletSpeed: 1.15, fireRate: 1.2, punch: 3, gap: 2.8, extraRobots: 2, flyerRate: 1.5 },
  ace: { toughness: 7.5, bulletSpeed: 1.3, fireRate: 1.4, punch: 5, gap: 2, extraRobots: 3, flyerRate: 2 },
};

/** Seconds of flying until heat reaches 1 (the peak). Cadets warm up more slowly. */
export const HEAT_RAMP_SECS: Record<DifficultyId, number> = { cadet: 600, ace: 480 };

/** Heat after `secs` seconds: 0 at the start, rising steadily, then 1 for good. */
export function heatLevel(secs: number, difficulty: DifficultyId): number {
  return Math.min(1, Math.max(0, secs / HEAT_RAMP_SECS[difficulty]));
}

/** Slides from `a` (heat 0) to `b` (heat 1). */
const slide = (a: number, b: number, heat: number) => a + (b - a) * heat;

/** All the heat numbers after `secs` seconds. */
export function heatAt(secs: number, difficulty: DifficultyId): HeatNumbers {
  const h = heatLevel(secs, difficulty);
  const peak = HEAT_PEAK[difficulty];
  return {
    toughness: slide(HEAT_START.toughness, peak.toughness, h),
    bulletSpeed: slide(HEAT_START.bulletSpeed, peak.bulletSpeed, h),
    fireRate: slide(HEAT_START.fireRate, peak.fireRate, h),
    punch: slide(HEAT_START.punch, peak.punch, h),
    gap: slide(HEAT_START.gap, peak.gap, h),
    extraRobots: Math.round(slide(HEAT_START.extraRobots, peak.extraRobots, h)),
    flyerRate: slide(HEAT_START.flyerRate, peak.flyerRate, h),
  };
}

/**
 * Bosses in Endless have a bit more than half their usual armor (after
 * toughness), so a boss is a fun break in the run, not a long stop.
 */
export const BOSS_ARMOR_SHARE = 0.6;

// --- Score ------------------------------------------------------------------------------

export const POINTS_PER_ROBOT = 10;
export const POINTS_PER_BOSS = 250;
/** How far the ship flies each second. */
export const METRES_PER_SEC = 20;
/** One point for every this many metres. */
export const METRES_PER_POINT = 10;
/** No score is ever bigger than this (the leaderboard server has the same limit). */
export const MAX_SCORE = 999_999;

/** What a run is scored on. `robots` doesn't count the bosses: they have their own points. */
export interface RunTally {
  robots: number;
  bosses: number;
  secs: number; // seconds flown
}

/** Metres flown in `secs` seconds (whole metres). */
export function metresFlown(secs: number): number {
  return Math.max(0, Math.floor(secs * METRES_PER_SEC));
}

/** "850 m" or "12.3 km": how far, in words a kid can read. */
export function distanceText(metres: number): string {
  if (metres < 1000) return `${metres} m`;
  return `${(Math.floor(metres / 100) / 10).toFixed(1)} km`;
}

/** The score: robots, plus bosses, plus distance. Never below 0 or above MAX_SCORE. */
export function endlessScore(t: RunTally): number {
  const robots = Math.max(0, Math.floor(t.robots)) * POINTS_PER_ROBOT;
  const bosses = Math.max(0, Math.floor(t.bosses)) * POINTS_PER_BOSS;
  const distance = Math.floor(metresFlown(t.secs) / METRES_PER_POINT);
  return Math.min(MAX_SCORE, robots + bosses + distance);
}

// --- Scrap ------------------------------------------------------------------------------

/**
 * The most scrap one Endless run can bank. About what a Null Citadel level
 * pays, and far less than replaying the Far Rift in Supernova, so the
 * shop's prices still mean something.
 */
export const ENDLESS_SCRAP_CAP = 3000;

/** The scrap a run banks: all you collected, up to the cap. (Being knocked out is how every run ends, so nothing is lost.) */
export function endlessScrap(collected: number): number {
  return Math.min(ENDLESS_SCRAP_CAP, Math.max(0, Math.floor(collected)));
}

// --- The pilot's record ---------------------------------------------------------------------

/** What a pilot's save keeps about Endless (profile.endless). adj/noun is the callsign, -1 = not picked yet. */
export interface EndlessRecord {
  best: number; // best score
  bestMetres: number; // how far that best run went
  bestRobots: number; // robots scrapped on that best run
  runs: number; // runs flown
  adj: number; // callsign: which adjective (-1 = not picked yet)
  noun: number; // callsign: which noun
}

export function newEndlessRecord(): EndlessRecord {
  return { best: 0, bestMetres: 0, bestRobots: 0, runs: 0, adj: -1, noun: -1 };
}

/** One finished run, for the record. */
export interface RunResult {
  score: number;
  metres: number;
  robots: number;
}

/** Counts a finished run. Returns true if it's a new best score. */
export function recordRun(rec: EndlessRecord, run: RunResult): boolean {
  rec.runs += 1;
  if (run.score <= rec.best) return false;
  rec.best = run.score;
  rec.bestMetres = run.metres;
  rec.bestRobots = run.robots;
  return true;
}

/** Everything about one finished run (handed from the level to the results screen). */
export interface EndlessReport {
  score: number;
  metres: number;
  robots: number; // robots scrapped, not counting bosses
  bosses: number; // bosses beaten
  secs: number; // seconds flown
  collected: number; // scrap picked up (before the cap)
  closeCalls?: number; // robot bullets dodged by a whisker (src/systems/closeCalls.ts)
}

/** What banking a run did. */
export interface Banked {
  scrap: number; // scrap added to the pilot (after the cap)
  capped: boolean; // true if the cap kept some back
  newBest: boolean;
  earned: Cosmetic[]; // paints and stickers this run earned (src/systems/milestones.ts)
}

/**
 * Banks a finished run into the pilot: the scrap (up to the cap), the stats,
 * and the record (best score). The results screen and quitting from pause
 * both use this, so a run is always counted the same way.
 */
export function bankEndlessRun(p: Profile, r: EndlessReport): Banked {
  const scrap = endlessScrap(r.collected);
  p.scrap += scrap;
  const earned = countRun(p, { robots: r.robots + r.bosses, scrap, closeCalls: r.closeCalls ?? 0, bosses: r.bosses, secs: r.secs });
  const newBest = recordRun(p.endless, { score: r.score, metres: r.metres, robots: r.robots });
  return { scrap, capped: r.collected > scrap, newBest, earned };
}

/** The pilot's callsign, picking a random one the first time (or if the saved one is broken). */
export function callsignOf(rec: EndlessRecord, rng: Rng = Math.random): Callsign {
  const saved = { adj: rec.adj, noun: rec.noun };
  if (isCallsign(saved)) return saved;
  const fresh = rollCallsign(rng);
  rec.adj = fresh.adj;
  rec.noun = fresh.noun;
  return fresh;
}

/** Saves a new callsign (only real words: anything else is ignored). */
export function setCallsign(rec: EndlessRecord, c: Callsign): void {
  if (!isCallsign(c)) return;
  rec.adj = c.adj;
  rec.noun = c.noun;
}
