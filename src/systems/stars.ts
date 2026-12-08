/**
 * STAR LEVELS: beaten a level? Fly it again at Star 1, 2 or 3.
 *
 * Each star makes the robots MUCH more dangerous, and pays more scrap.
 * Playtest feedback (Dec 2026): the first stars (+20% armor a star) didn't
 * feel any different. Now:
 *
 *   Star 1: robots and bosses are TWICE as strong   (2× armor, 2× hit damage)
 *   Star 2: THREE times as strong                    (3× armor, 3× hit damage)
 *   Star 3: FIVE times as strong                     (5× armor, 5× hit damage)
 *
 * They also shoot 10% more often, and bring 10% more loose flyers, for each
 * star. Scrap pays 1.5×, 2× and 3×.
 *
 * Why: Ace upgrades cost a lot on purpose (PLAN.md), so replaying levels is
 * how pilots save up. Stars make those replays a real challenge for a
 * powered-up ship, and pay better for it.
 *
 * The rules:
 *  - Star 1 opens once you've cleared a level the normal way. Star 2 opens
 *    after you clear Star 1, and Star 3 after Star 2.
 *  - A pilot's progress remembers the most stars cleared on each level
 *    (progress.stars). The campaign and Supernova each keep their own.
 *  - The first time you clear a level at a new star, you get a one-time bonus.
 *  - Flying alone only, for now: in co-op every level plays at 0 stars.
 *
 * No Phaser here, so tests/stars.test.ts can check every rule.
 */
import type { Difficulty } from '../data/difficulty';
import { LEVELS } from '../data/levels';
import type { Progress } from './save';

/** The most stars a level can have. */
export const MAX_STARS = 3;

/**
 * How strong the robots are at 0, 1, 2 and 3 stars: × their armor AND × how
 * much their bullets (and crashes) hurt. The playtest asked for 2, 3 and 5.
 */
export const STAR_STRENGTH = [1, 2, 3, 5];

/** × scrap from robots, bosses and the level clear bonus, at 0, 1, 2 and 3 stars. */
export const STAR_SCRAP = [1, 1.5, 2, 3];

/** What EACH star adds on top of the strength: a little more shooting, a few more flyers. */
export const PER_STAR = {
  fireRate: 0.1, // robots and bosses shoot 10% more often
  waveDensity: 0.1, // 10% more loose flyers
};

/** The one-time bonus for each new star: 100 × the robots' strength (200, 300 and 500 scrap). */
export const NEW_STAR_BONUS = 100;

/** Keeps a number of stars whole, from 0 to 3. Anything strange counts as 0. */
export function clampStars(stars: number): number {
  if (!Number.isFinite(stars)) return 0;
  return Math.min(MAX_STARS, Math.max(0, Math.floor(stars)));
}

// --- What a pilot has cleared, and may pick --------------------------------------------

/** The most stars this pilot has cleared on a level. 0 = a normal clear (or not cleared yet). */
export function starsCleared(progress: Progress, levelId: string): number {
  return clampStars(progress.stars?.[levelId] ?? 0);
}

/**
 * The most stars this pilot may pick for a level: one more than they've
 * cleared, up to 3. A level that isn't beaten yet has no Star levels (0).
 */
export function topStarOpen(progress: Progress, levelId: string): number {
  if (!progress.levelsDone.includes(levelId)) return 0;
  return Math.min(MAX_STARS, starsCleared(progress, levelId) + 1);
}

/** The stars a level really plays at: what was picked, but never more than is open. */
export function starsToPlay(progress: Progress, levelId: string, picked = 0): number {
  return Math.min(clampStars(picked), topStarOpen(progress, levelId));
}

/**
 * Remembers a cleared Star level. Returns true the FIRST time this pilot
 * clears the level at this many stars (that's when the one-time bonus is paid).
 */
export function clearStars(progress: Progress, levelId: string, stars: number): boolean {
  const n = clampStars(stars);
  if (n === 0 || n <= starsCleared(progress, levelId)) return false;
  if (!progress.stars) progress.stars = {};
  progress.stars[levelId] = n;
  return true;
}

// --- How much harder, and how much more scrap -------------------------------------------

/** How much something grows at `stars` stars: 1 + perStar × stars (so 1 at 0 stars). */
export function starMult(perStar: number, stars: number): number {
  return 1 + perStar * clampStars(stars);
}

/** How strong robots are at `stars` stars: 1, 2, 3 or 5 (× armor and × hit damage). */
export function starStrength(stars: number): number {
  return STAR_STRENGTH[clampStars(stars)];
}

/** × scrap at `stars` stars: 1, 1.5, 2 or 3. */
export function starScrap(stars: number): number {
  return STAR_SCRAP[clampStars(stars)];
}

/**
 * Cadet or Ace (with Supernova, if it's on) plus a Star level's extras:
 * much stronger robots that shoot a bit more often, more flyers, and more scrap.
 * At 0 stars nothing changes.
 */
export function withStars(diff: Difficulty, stars: number): Difficulty {
  if (clampStars(stars) === 0) return diff;
  const strength = starStrength(stars);
  return {
    ...diff,
    enemyArmor: diff.enemyArmor * strength,
    punch: diff.punch * strength,
    enemyFireRate: diff.enemyFireRate * starMult(PER_STAR.fireRate, stars),
    waveDensity: diff.waveDensity * starMult(PER_STAR.waveDensity, stars),
    scrapMult: diff.scrapMult * starScrap(stars),
  };
}

/** The one-time bonus for clearing a level at `stars` stars for the first time: 200, 300 or 500. */
export function newStarBonus(stars: number): number {
  const n = clampStars(stars);
  return n === 0 ? 0 : NEW_STAR_BONUS * starStrength(n);
}

// --- Words --------------------------------------------------------------------------------

/** The results screen's star line, like "Star 2 cleared! +150 extra scrap" (12 words or fewer). */
export function starLine(stars: number, extraScrap: number, firstTime: boolean): string {
  const n = clampStars(stars);
  return firstTime ? `First Star ${n} clear! +${extraScrap} extra scrap` : `Star ${n} cleared! +${extraScrap} extra scrap`;
}

// --- Keeping saves tidy -------------------------------------------------------------------

const KNOWN_LEVELS = new Set(LEVELS.map((level) => level.id));

/**
 * Tidies the stars in a loaded save: only levels the game knows that this
 * pilot has cleared, each a whole number from 1 to 3 (0 isn't stored, it's
 * the same as no entry).
 */
export function repairStars(progress: Progress): void {
  const tidy: Record<string, number> = {};
  for (const [id, value] of Object.entries(progress.stars ?? {})) {
    const n = clampStars(Number(value));
    if (n > 0 && KNOWN_LEVELS.has(id) && progress.levelsDone.includes(id)) tidy[id] = n;
  }
  progress.stars = tidy;
}
