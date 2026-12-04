/**
 * UNLOCKS: which levels are open and which parts are in the shop.
 *
 *  - The first level of each world is always open.
 *  - Clearing a level opens the next one in its world.
 *  - Shop parts unlock when you clear the level named in their `unlock` rule.
 *
 * Open levels are worked out from levelsDone every time, so an old save
 * can never get stuck. (progress.levelsOpen is kept for secret levels, later.)
 */
import type { Item, UnlockRule, World } from '../data/types';
import type { Progress } from './save';

export function openLevels(progress: Progress, worlds: World[]): string[] {
  const open = new Set(progress.levelsOpen);
  for (const world of worlds) {
    world.levels.forEach((id, i) => {
      if (i === 0 || progress.levelsDone.includes(world.levels[i - 1])) open.add(id);
    });
  }
  return [...open];
}

export function isLevelOpen(progress: Progress, worlds: World[], levelId: string): boolean {
  return openLevels(progress, worlds).includes(levelId);
}

/** The level after this one in its world, or null at the end. */
export function nextLevel(levelId: string, worlds: World[]): string | null {
  for (const world of worlds) {
    const i = world.levels.indexOf(levelId);
    if (i >= 0) return world.levels[i + 1] ?? null;
  }
  return null;
}

export function isUnlocked(rule: UnlockRule, progress: Progress): boolean {
  return rule.kind === 'start' || progress.levelsDone.includes(rule.level);
}

/** The parts that clearing this level adds to the shop. */
export function unlockedBy(levelId: string, items: Item[]): Item[] {
  return items.filter((item) => item.unlock.kind === 'level' && item.unlock.level === levelId);
}
