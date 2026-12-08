/**
 * CLOSE CALLS: dodging is a skill, so it pays.
 *
 * A robot bullet that whooshes past your ship's heart (the glowing spot in
 * the middle, the only place bullets can hit) WITHOUT touching it is a close
 * call. Each one:
 *  - fills the Spark meter a little (SPARK_PER_CLOSE_CALL),
 *  - and pays CLOSE_CALL_SCRAP scrap on the results screen.
 *
 * It only counts once the bullet has flown CLEAR: a bullet that comes close
 * and then hits you is a hit, not a close call. So the only way to earn
 * them is to weave through bullets, closely, and get away with it.
 *
 * Also: a level where nothing hits you at all ("Untouchable!") pays
 * UNTOUCHABLE_BONUS on top of the no-hit bonus (src/systems/economy.ts).
 *
 * No Phaser here, so tests/closeCalls.test.ts can check every rule.
 */

/** How far past touching a bullet can be and still count as close (game units). */
export const CLOSE_CALL_GAP = 26;

/** How much each close call fills the Spark meter (1 = full): 25 close calls fill half of it. */
export const SPARK_PER_CLOSE_CALL = 0.02;

/** Scrap each close call pays at the end of a level. */
export const CLOSE_CALL_SCRAP = 1;

/** Extra scrap for clearing a level without being hit even once (shield hits count). */
export const UNTOUCHABLE_BONUS = 150;

/** A little "Close calls ×10!" cheer every this many close calls in a level. */
export const CHEER_EVERY = 10;

/** How near a bullet is to the heart: touching (a hit), close, or far. */
export type Nearness = 'touching' | 'close' | 'far';

/**
 * How near a bullet at distance `dist` is, when it hits at `touch` or less
 * (the heart's radius plus the bullet's).
 */
export function nearness(dist: number, touch: number): Nearness {
  if (dist <= touch) return 'touching';
  if (dist <= touch + CLOSE_CALL_GAP) return 'close';
  return 'far';
}

/**
 * One bullet, one frame. `wasClose` = it was close last frame.
 * Returns whether it's close now, and whether a close call just finished
 * (it was close, and now it's flown clear without touching).
 * (A touching bullet is a hit: the level removes it, so it never finishes.)
 */
export function closeCallStep(wasClose: boolean, dist: number, touch: number): { close: boolean; closeCall: boolean } {
  const n = nearness(dist, touch);
  if (n === 'far') return { close: false, closeCall: wasClose };
  return { close: n === 'close' || wasClose, closeCall: false };
}

/** The scrap close calls pay at the end of a level. */
export function closeCallScrap(closeCalls: number): number {
  return Math.max(0, Math.floor(closeCalls)) * CLOSE_CALL_SCRAP;
}

/** True when a close call deserves a cheer: the 10th, 20th, 30th... in this level. */
export function cheerFor(closeCalls: number): boolean {
  return closeCalls > 0 && closeCalls % CHEER_EVERY === 0;
}
