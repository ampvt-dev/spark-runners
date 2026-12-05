/**
 * SUPERNOVA MODE: the game's second round, for pilots who beat the campaign.
 *
 * How it goes:
 *  1. Beat Emperor Null (the campaign's last level, FINAL_LEVEL below).
 *  2. The next time you open the galaxy map, a sparkly gold scene unlocks
 *     Supernova (src/scenes/SupernovaScene.ts).
 *  3. A gold SUPERNOVA switch appears on the galaxy map. With it on, you play
 *     every world again with tougher robots (gold ELITE leaders, an extra boss
 *     phase, extra waves) and 2.5 times the scrap. Supernova keeps its own
 *     progress in profile.supernova: levels open and done, secrets, chips.
 *     Your ship and scrap are shared (carry-over, src/data/difficulty.ts).
 *  4. Beat Emperor Null again, in Supernova, and World 7 opens: the Far Rift.
 *  5. Beat Static Prime at the end of the Far Rift for the TRUE ENDING: a
 *     legendary hull and a gold paint.
 *
 * No Phaser here, so tests/supernova.test.ts can check every rule.
 */
import { DIFFICULTY, SUPERNOVA, SUPERNOVA_CARRY_OVER, type Difficulty, type DifficultyId } from '../data/difficulty';
import type { Item, World } from '../data/types';
import { FIRST_LEVEL, newProfile, type Profile, type Progress } from './save';

/**
 * THE CAMPAIGN'S LAST LEVEL: clear it and the campaign is beaten.
 * The Null Citadel (World 6, built in another branch) exports its own
 * FINAL_LEVEL = 'null-citadel-4' from src/systems/unlocks.ts. When the
 * branches are merged, point this line at that one, e.g.
 *   export { FINAL_LEVEL } from './unlocks';
 * Every Supernova rule reads the campaign's end from here, and only here.
 */
export const FINAL_LEVEL = 'null-citadel-4';

/** The Far Rift's first level: it opens when Emperor Null is beaten in Supernova. */
export const FAR_RIFT_FIRST = 'far-rift-1';

/** The Far Rift's last level: beat Static Prime there for the true ending. */
export const FAR_RIFT_FINALE = 'far-rift-4';

/** The true ending's rewards (they're at the END of their lists in src/data/). */
export const LEGEND_HULL = 'hull.rift-runner';
export const GOLD_PAINT = 'paint.supernova-gold';

/** A pilot's Supernova progress (profile.supernova). */
export type SupernovaProgress = Profile['supernova'];

// --- Unlocking Supernova -----------------------------------------------------------

/**
 * True once the pilot has beaten the campaign. The Citadel sets
 * campaignBeaten when Emperor Null falls; clearing FINAL_LEVEL counts too,
 * so an old save (or one from before that flag existed) can't get stuck.
 */
export function isCampaignBeaten(p: Profile): boolean {
  return p.campaignBeaten || p.campaign.levelsDone.includes(FINAL_LEVEL);
}

/** True when the Supernova unlock scene should play (once, on the galaxy map). */
export function needsSupernovaIntro(p: Profile): boolean {
  return isCampaignBeaten(p) && !p.supernova.unlocked;
}

/**
 * Opens Supernova mode for a pilot and switches it on.
 * With carry-over (the usual), the ship and scrap come along. Without it,
 * Supernova starts with the starter ship and no scrap (paint and stickers stay).
 */
export function unlockSupernova(p: Profile, carryOver: boolean = SUPERNOVA_CARRY_OVER): void {
  p.campaignBeaten = true;
  p.supernova.unlocked = true;
  p.supernova.playing = true;
  if (!p.supernova.levelsOpen.includes(FIRST_LEVEL)) p.supernova.levelsOpen.push(FIRST_LEVEL);
  if (carryOver) return;
  const fresh = newProfile(p.slot, p.name, p.avatar, p.difficulty);
  p.scrap = 0;
  p.paid = {};
  p.loadout = { ...fresh.loadout, paint: p.loadout.paint, decal: p.loadout.decal };
}

// --- The Supernova switch -------------------------------------------------------------

/** True while the pilot is playing in Supernova mode. */
export function isPlaying(p: Profile): boolean {
  return p.supernova.unlocked && p.supernova.playing;
}

/** Flips the galaxy map's Supernova switch. It can't go on before Supernova is unlocked. */
export function setPlaying(p: Profile, on: boolean): void {
  p.supernova.playing = on && p.supernova.unlocked;
}

/**
 * The progress the game is playing with right now: the Supernova one while
 * the switch is on, else the campaign one. Levels, secrets, chips and
 * checkpoints all read and write this.
 */
export function progressOf(p: Profile): Progress {
  return isPlaying(p) ? p.supernova : p.campaign;
}

/** The worlds on the galaxy map: Supernova-only worlds (the Far Rift) only show in Supernova. */
export function worldsFor(p: Profile, worlds: World[]): World[] {
  return isPlaying(p) ? worlds : worlds.filter((w) => !w.supernovaOnly);
}

/** Memory Chips found in either mode (the Chips screen shows them all). */
export function chipsFound(p: Profile): string[] {
  const all = [...p.campaign.memoryChips];
  for (const id of p.supernova.memoryChips) if (!all.includes(id)) all.push(id);
  return all;
}

// --- How tough it is ----------------------------------------------------------------------

/**
 * Cadet or Ace, with Supernova's multipliers on top when `supernova` is true
 * (robot armor, bullet speed, flyers and scrap). Prices, shields and the
 * magnet stay the pilot's own.
 */
export function difficultyFor(id: DifficultyId, supernova: boolean): Difficulty {
  const base = DIFFICULTY[id];
  if (!supernova) return base;
  return {
    ...base,
    enemyArmor: base.enemyArmor * SUPERNOVA.enemyArmor,
    bulletSpeed: base.bulletSpeed * SUPERNOVA.bulletSpeed,
    waveDensity: base.waveDensity * SUPERNOVA.waveDensity,
    scrapMult: base.scrapMult * SUPERNOVA.scrapMult,
  };
}

// --- Shop parts ------------------------------------------------------------------------------

/** True for the Supernova Hangar tier and the legendary hull. */
export function isSupernovaPart(item: Item): boolean {
  return item.unlock.kind === 'supernova' || item.unlock.kind === 'trueEnding';
}

/** Supernova parts stay a surprise: they only show in the shop once Supernova is unlocked. */
export function shownInShop(item: Item, p: Profile): boolean {
  return !isSupernovaPart(item) || p.supernova.unlocked;
}

// --- Clearing levels in Supernova ----------------------------------------------------------

/** Big news from clearing a level in Supernova: the Far Rift opened, or the true ending. */
export type SupernovaNews = 'farRift' | 'trueEnding' | null;

/**
 * Call when a level is cleared in Supernova mode. Beating Emperor Null opens
 * the Far Rift; beating Static Prime is the true ending (the gold paint is
 * given and put on, and the legendary hull appears in the shop).
 * Returns the news, the first time only.
 */
export function supernovaClear(p: Profile, levelId: string): SupernovaNews {
  const sn = p.supernova;
  if (levelId === FINAL_LEVEL && !sn.farRiftUnlocked) {
    sn.farRiftUnlocked = true;
    if (!sn.levelsOpen.includes(FAR_RIFT_FIRST)) sn.levelsOpen.push(FAR_RIFT_FIRST);
    return 'farRift';
  }
  if (levelId === FAR_RIFT_FINALE && !sn.trueEnding) {
    sn.trueEnding = true;
    if (!p.cosmeticsOwned.includes(GOLD_PAINT)) p.cosmeticsOwned.push(GOLD_PAINT);
    p.loadout.paint = GOLD_PAINT;
    return 'trueEnding';
  }
  return null;
}

/** The story scenes that play before the big news (they're in src/data/worlds/far-rift/story.ts). */
export const NEWS_SCENES: Record<Exclude<SupernovaNews, null>, string[]> = {
  farRift: ['far-rift-opens'],
  trueEnding: ['far-rift-true-ending'],
};

/** The Supernova levels a restored pilot has open, besides the trail: Rustfall 1, and the Far Rift once it's unlocked. */
export function supernovaOpenExtras(sn: SupernovaProgress): string[] {
  return sn.farRiftUnlocked ? [FIRST_LEVEL, FAR_RIFT_FIRST] : [FIRST_LEVEL];
}
