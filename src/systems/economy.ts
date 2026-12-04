/**
 * ECONOMY: scrap in, scrap out (PLAN.md 3.4).
 *  - Earning: scrap pickups, bonuses, and what you keep when your ship goes down.
 *  - Spending: shop prices, power level prices, and refunds.
 */
import { POWER_CURVE, SELL_BACK_RATE } from '../config/tuning';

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
}

export interface RunPayout {
  collected: number;
  clearBonus: number;
  noHitBonus: number;
  total: number;
}

/** What a finished (or abandoned) run is worth. */
export function payout(run: RunResult): RunPayout {
  const clearBonus = run.cleared ? CLEAR_BONUS : 0;
  const noHitBonus = run.cleared && !run.armorLost ? NO_HIT_BONUS : 0;
  return { collected: run.collected, clearBonus, noHitBonus, total: run.collected + clearBonus + noHitBonus };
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

/** Scrap you get back for something you paid `paid` for. */
export function refund(paid: number): number {
  return Math.floor(paid * SELL_BACK_RATE);
}
