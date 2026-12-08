/**
 * ECONOMY: scrap in, scrap out (PLAN.md 3.4).
 *  - Earning: scrap pickups, bonuses, and what you keep when your ship goes down.
 *  - Spending: shop prices and power level prices.
 *
 * All your scrap goes in one pile. Parts you buy are kept in your garage for
 * good (src/systems/hangar.ts), so nothing is ever sold back or traded in.
 *
 * Star levels (src/systems/stars.ts) pay a bit more: their robots drop more
 * scrap (the level does that), and here the clear bonus grows too, plus a
 * one-time bonus the first time you clear each star.
 */
import { POWER_CURVE } from '../config/tuning';
import { clampStars, newStarBonus, starScrap } from './stars';
import { UNTOUCHABLE_BONUS, closeCallScrap } from './closeCalls';

export const SCRAP_SMALL = 5; // a small scrap pickup is worth this
export const SCRAP_BIG = 25; // a big scrap crate is worth this
export const CLEAR_BONUS = 50; // for finishing a level
export const NO_HIT_BONUS = 100; // for finishing without losing any armor

/**
 * Splits a robot's scrap into pickups: big crates first, then small bits.
 * A robot worth 40 drops one big crate and three small bits.
 */
export function scrapPickups(scrap: number): { big: number; small: number } {
  const value = Math.max(0, Math.round(scrap));
  const big = value >= 40 ? Math.floor(value / SCRAP_BIG) : 0;
  const small = Math.ceil((value - big * SCRAP_BIG) / SCRAP_SMALL);
  return { big, small };
}

/** Scrap you keep from this run when your ship goes down (Cadet keeps it all). */
export function scrapAfterFail(runScrap: number, keepOnFail: number): number {
  return Math.floor(runScrap * keepOnFail);
}

export interface RunResult {
  collected: number; // scrap picked up this run
  cleared: boolean;
  armorLost: boolean;
  hits?: number; // hits that landed, shield or armor (0 = "Untouchable!"; left out = not counted)
  closeCalls?: number; // robot bullets dodged by a whisker (src/systems/closeCalls.ts)
  stars?: number; // a Star level: 1–3 (left out, or 0, for a normal go)
  newStar?: boolean; // the first time this pilot cleared this level at this many stars
}

export interface RunPayout {
  collected: number;
  clearBonus: number;
  noHitBonus: number;
  untouchableBonus: number; // not hit at all, not even the shield
  closeCallBonus: number; // scrap for close calls
  starBonus: number; // the one-time bonus for a new star (0 the rest of the time)
  total: number;
}

/** Rounds scrap to a tidy multiple of 5. */
const tidy = (scrap: number) => Math.round(scrap / 5) * 5;

/** What a finished (or abandoned) run is worth. */
export function payout(run: RunResult): RunPayout {
  const stars = clampStars(run.stars ?? 0);
  const clearBonus = run.cleared ? tidy(CLEAR_BONUS * starScrap(stars)) : 0;
  const noHitBonus = run.cleared && !run.armorLost ? NO_HIT_BONUS : 0;
  const untouchableBonus = run.cleared && run.hits === 0 ? UNTOUCHABLE_BONUS : 0;
  const closeCallBonus = run.cleared ? closeCallScrap(run.closeCalls ?? 0) : 0;
  const starBonus = run.cleared && run.newStar ? newStarBonus(stars) : 0;
  const total = run.collected + clearBonus + noHitBonus + untouchableBonus + closeCallBonus + starBonus;
  return { collected: run.collected, clearBonus, noHitBonus, untouchableBonus, closeCallBonus, starBonus, total };
}

/**
 * About how much more a Star level paid than a normal go: the robots' extra
 * scrap, the bigger clear bonus and the one-time star bonus, rounded to 5.
 * ("About", because formation bonuses aren't boosted by stars, so this
 * counts a few scrap too many when you wipe out lots of formations.)
 */
export function starExtraScrap(pay: RunPayout, stars: number): number {
  const fromRobots = pay.collected - pay.collected / starScrap(stars);
  const fromClear = pay.clearBonus > 0 ? pay.clearBonus - CLEAR_BONUS : 0;
  return tidy(fromRobots + fromClear + pay.starBonus);
}

// --- Spending -----------------------------------------------------------------------

/** The shop price after the difficulty discount, rounded to a tidy multiple of 5. */
export function shopPrice(basePrice: number, priceMult: number): number {
  return Math.round((basePrice * priceMult) / 5) * 5;
}

/** What it costs to raise a weapon to power `level` (2–11). */
export function powerLevelCost(powerPrice: number, level: number, priceMult: number): number {
  if (level < 2 || level >= POWER_CURVE.length) throw new Error(`No power level ${level}`);
  return shopPrice(powerPrice * POWER_CURVE[level], priceMult);
}
