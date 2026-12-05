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
 *  - A HIDDEN world (the Junk Dimension) isn't on the trail either. It opens
 *    once you've found enough secrets (hiddenWorldOpen, below), and then its
 *    own levels open one after another.
 *  - Shop parts unlock when you clear the level named in their `unlock` rule.
 *  - SUPERNOVA-ONLY worlds (the Far Rift) are on the trail too, but the trail
 *    never opens their first level: it opens by its own rule, when it's put in
 *    progress.levelsOpen (see src/systems/supernova.ts). After that, their
 *    levels open one by one like everywhere else.
 *
 * Open levels are worked out from levelsDone every time, so an old save
 * can never get stuck, and a new world opens by itself for pilots who
 * already beat the world before it.
 */
import type { Item, UnlockRule, World } from '../data/types';
import type { Progress } from './save';

/** Every level on the trail, world after world (secret levels and hidden worlds aren't on it). */
export function trail(worlds: World[]): string[] {
  return worlds.filter((world) => !world.hidden).flatMap((world) => world.levels);
}

export function openLevels(progress: Progress, worlds: World[]): string[] {
  const open = new Set(progress.levelsOpen);
  const path = trail(worlds);
  path.forEach((id, i) => {
    if (startsSupernovaWorld(id, worlds)) return; // opened by its own rule (already in levelsOpen if it's open)
    if (i === 0 || progress.levelsDone.includes(path[i - 1])) open.add(id);
  });
  // A hidden world has its own little trail, which starts once you've found enough secrets
  for (const world of worlds) {
    if (!world.hidden || !hiddenWorldOpen(progress, world)) continue;
    world.levels.forEach((id, i) => {
      if (i === 0 || progress.levelsDone.includes(world.levels[i - 1])) open.add(id);
    });
  }
  return [...open];
}

/**
 * THE JUNK DIMENSION RULE: a hidden world opens once you've found
 * `secretsNeeded` secrets (any secrets, in any world). Save codes keep the
 * secrets you found, so a restored pilot gets the world back too.
 * Worlds that aren't hidden always say yes (they open by the trail instead).
 */
export function hiddenWorldOpen(progress: Pick<Progress, 'secretsFound'>, world: World): boolean {
  if (!world.hidden) return true;
  return secretsToGo(progress, world) === 0;
}

/** How many more secrets you need to find before a hidden world opens (0 = it's open). */
export function secretsToGo(progress: Pick<Progress, 'secretsFound'>, world: World): number {
  const found = new Set(progress.secretsFound).size; // each secret counts once
  return Math.max(0, (world.hidden?.secretsNeeded ?? 0) - found);
}

/** True for the first level of a Supernova-only world (the Far Rift): the trail doesn't open it. */
export function startsSupernovaWorld(levelId: string, worlds: World[]): boolean {
  return worlds.some((w) => w.supernovaOnly === true && w.levels[0] === levelId);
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

/** The Supernova flags a part's unlock rule can need (a pilot's profile.supernova has them). */
export interface SupernovaFlags {
  unlocked: boolean; // Supernova mode is open
  trueEnding: boolean; // Static Prime is beaten
}

/**
 * True if a shop part is in the shop. Supernova parts need the pilot's
 * Supernova flags (pass profile.supernova); without them they stay locked.
 */
export function isUnlocked(rule: UnlockRule, progress: Progress, supernova?: SupernovaFlags): boolean {
  if (rule.kind === 'start') return true;
  if (rule.kind === 'level') return progress.levelsDone.includes(rule.level);
  if (rule.kind === 'supernova') return supernova?.unlocked === true;
  return supernova?.trueEnding === true; // 'trueEnding'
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
