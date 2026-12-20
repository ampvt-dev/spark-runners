/**
 * ENDLESS MODE: the rules (no Phaser here, so tests/endless.test.ts can check them).
 *
 * Endless opens after the TRUE ENDING (beating Static Prime in the Far Rift).
 * You fly through the worlds one after another, with your own ship, and it
 * keeps getting harder until you're knocked out. Then you get a score.
 *
 * HEAT: how hard it is right now. It climbs all the time, in two ways:
 *   - STRENGTH never stops climbing. Robots get twice as much armor every
 *     couple of minutes, and their bullets hurt twice as much every three or
 *     four. However good your ship is, the robots catch up with it in the end.
 *   - BUSYNESS (how fast and how often robots shoot, and how many come) climbs
 *     for the first few minutes, then stops. That keeps it fair: there's
 *     always a way to dodge.
 * Cadets get a gentler climb than Aces in every way.
 *
 * SCORE: 10 points for every robot you scrap, 250 for a boss, and 1 point
 * for every 10 metres you fly.
 *
 * SCRAP: you keep all the scrap you collect. There's no limit. (There used to
 * be one, 3,000 a run, because a strong ship could fly forever. Now every run
 * gets too hard in the end, so nobody can sit here collecting scrap all day.)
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

/** How strong the robots are. This part climbs forever. */
export interface Strength {
  toughness: number; // × robot armor when the run starts
  toughnessDoubles: number; // ...and it's twice as much every this many seconds
  punch: number; // × how much robot bullets hurt when the run starts
  punchDoubles: number; // ...and it's twice as much every this many seconds
}

/**
 * Endless opens after the true ending, so every pilot who flies it has
 * Supernova gear. These numbers warm up for a minute or two, go past the Far
 * Rift (the hardest world) in a few minutes, and keep going.
 */
export const STRENGTH: Record<DifficultyId, Strength> = {
  cadet: { toughness: 5, toughnessDoubles: 120, punch: 1.5, punchDoubles: 240 },
  ace: { toughness: 6, toughnessDoubles: 110, punch: 2, punchDoubles: 180 },
};

/** How busy it is: everything in HeatNumbers except the strength. */
export type Busyness = Omit<HeatNumbers, 'toughness' | 'punch'>;

/** How busy it is when a run starts, for everyone. */
export const BUSY_START: Busyness = { bulletSpeed: 1, fireRate: 1, gap: 5, extraRobots: 0, flyerRate: 1 };

/** The busiest it ever gets. Cadets stop lower, so it stays fair. */
export const BUSY_PEAK: Record<DifficultyId, Busyness> = {
  cadet: { bulletSpeed: 1.2, fireRate: 1.25, gap: 2.8, extraRobots: 2, flyerRate: 1.5 },
  ace: { bulletSpeed: 1.4, fireRate: 1.5, gap: 2, extraRobots: 3, flyerRate: 2 },
};

/** Seconds of flying until it's as busy as it gets. Cadets warm up more slowly. */
export const BUSY_RAMP_SECS: Record<DifficultyId, number> = { cadet: 360, ace: 240 };

/** How far along the busy climb a run is after `secs` seconds: 0 at the start, rising steadily, then 1 for good. */
export function busyLevel(secs: number, difficulty: DifficultyId): number {
  return Math.min(1, Math.max(0, secs / BUSY_RAMP_SECS[difficulty]));
}

/** Slides from `a` (level 0) to `b` (level 1). */
const slide = (a: number, b: number, level: number) => a + (b - a) * level;

/** All the heat numbers after `secs` seconds. */
export function heatAt(secs: number, difficulty: DifficultyId): HeatNumbers {
  const flown = Math.max(0, secs);
  const strong = STRENGTH[difficulty];
  const busy = busyLevel(flown, difficulty);
  const peak = BUSY_PEAK[difficulty];
  return {
    toughness: strong.toughness * 2 ** (flown / strong.toughnessDoubles), // ×2, ×4, ×8...
    punch: strong.punch * 2 ** (flown / strong.punchDoubles),
    bulletSpeed: slide(BUSY_START.bulletSpeed, peak.bulletSpeed, busy),
    fireRate: slide(BUSY_START.fireRate, peak.fireRate, busy),
    gap: slide(BUSY_START.gap, peak.gap, busy),
    extraRobots: Math.round(slide(BUSY_START.extraRobots, peak.extraRobots, busy)),
    flyerRate: slide(BUSY_START.flyerRate, peak.flyerRate, busy),
  };
}

/**
 * How tough a boss is (× its armor) when it arrives `secs` seconds in: as
 * tough as the robots were HALFWAY through the run so far. Bosses have lots of
 * armor already, so this keeps them a fun break in the run, not a long stop.
 */
export function bossHeat(secs: number, difficulty: DifficultyId): number {
  return heatAt(secs / 2, difficulty).toughness;
}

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

/** The scrap a run banks: all you collected. (Being knocked out is how every run ends, so nothing is lost.) */
export function endlessScrap(collected: number): number {
  return Math.max(0, Math.floor(collected));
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
  collected: number; // scrap picked up
  closeCalls?: number; // robot bullets dodged by a whisker (src/systems/closeCalls.ts)
}

/** What banking a run did. */
export interface Banked {
  scrap: number; // scrap added to the pilot
  newBest: boolean;
  earned: Cosmetic[]; // paints and stickers this run earned (src/systems/milestones.ts)
}

/**
 * Banks a finished run into the pilot: all its scrap, the stats, and the
 * record (best score). The results screen and quitting from pause
 * both use this, so a run is always counted the same way.
 */
export function bankEndlessRun(p: Profile, r: EndlessReport): Banked {
  const scrap = endlessScrap(r.collected);
  p.scrap += scrap;
  const earned = countRun(p, { robots: r.robots + r.bosses, scrap, closeCalls: r.closeCalls ?? 0, bosses: r.bosses, secs: r.secs });
  const newBest = recordRun(p.endless, { score: r.score, metres: r.metres, robots: r.robots });
  return { scrap, newBest, earned };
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
