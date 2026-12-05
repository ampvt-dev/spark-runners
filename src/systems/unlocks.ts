/**
 * UNLOCKS: which levels are open and which parts are in the shop.
 *
 *  - THE TRAIL runs through every world in turn: Rustfall 1–4, then
 *    Frostline 1–4, and so on (the order of WORLDS in src/data/worlds/).
 *  - The very first level is always open.
 *  - Clearing a level opens the next one on the trail. So clearing a world's
 *    last level (its boss) opens the next world's first level.
 *  - Secret levels aren't on the trail: finding their secret opens them
 *    (they're kept in progress.levelsOpen).
 *  - Shop parts unlock when you clear the level named in their `unlock` rule.
 *
 * Open levels are worked out from levelsDone every time, so an old save
 * can never get stuck, and a new world opens by itself for pilots who
 * already beat the world before it.
 */
import type { Item, UnlockRule, World } from '../data/types';
import type { Progress } from './save';

/** Every level on the trail, world after world (secret levels aren't on it). */
export function trail(worlds: World[]): string[] {
  return worlds.flatMap((world) => world.levels);
}

export function openLevels(progress: Progress, worlds: World[]): string[] {
  const open = new Set(progress.levelsOpen);
  const path = trail(worlds);
  path.forEach((id, i) => {
    if (i === 0 || progress.levelsDone.includes(path[i - 1])) open.add(id);
  });
  return [...open];
}

export function isLevelOpen(progress: Progress, worlds: World[], levelId: string): boolean {
  return openLevels(progress, worlds).includes(levelId);
}

/** The level after this one on the trail (the next world's first level, after a world's last), or null at the very end. */
export function nextLevel(levelId: string, worlds: World[]): string | null {
  const path = trail(worlds);
  const i = path.indexOf(levelId);
  return i >= 0 ? (path[i + 1] ?? null) : null;
}

/** The world a level belongs to, on its trail or as a secret. */
export function worldOf(levelId: string, worlds: World[]): World | null {
  return worlds.find((w) => w.levels.includes(levelId) || w.secretLevels?.includes(levelId)) ?? null;
}

/** True for the last level of a world's trail: beat it and you've cleared the whole world. */
export function isWorldFinale(levelId: string, worlds: World[]): boolean {
  return worlds.some((w) => w.levels[w.levels.length - 1] === levelId);
}

export function isUnlocked(rule: UnlockRule, progress: Progress): boolean {
  return rule.kind === 'start' || progress.levelsDone.includes(rule.level);
}

/** The parts that clearing this level adds to the shop. */
export function unlockedBy(levelId: string, items: Item[]): Item[] {
  return items.filter((item) => item.unlock.kind === 'level' && item.unlock.level === levelId);
}

/** The last level of the whole campaign: Emperor Null's Throne Room. Beat him here and the story is done. */
export const FINAL_LEVEL = 'null-citadel-4';

/**
 * THE CAMPAIGN RULE: a pilot who has cleared FINAL_LEVEL has beaten the campaign.
 * Sets `campaignBeaten` and returns true only the first time (so the game knows
 * to roll the credits once). Every other time it changes nothing and returns false.
 */
export function updateCampaignBeaten(pilot: { campaign: Progress; campaignBeaten: boolean }): boolean {
  if (pilot.campaignBeaten) return false;
  if (!pilot.campaign.levelsDone.includes(FINAL_LEVEL)) return false;
  pilot.campaignBeaten = true;
  return true;
}
