/**
 * MILESTONES: paints and stickers you EARN by playing.
 *
 * A pilot counts things up over all their play:
 *   robots      robots scrapped (bosses count too)
 *   scrap       scrap earned (pickups and bonuses)
 *   secrets     different secrets found (campaign and Supernova together)
 *   chips       different Memory Chips read
 *   closeCalls  robot bullets dodged by a whisker (src/systems/closeCalls.ts)
 *   flawless    levels cleared without losing any armor
 *   bosses      bosses beaten
 *   stars       Star level stars earned (src/systems/stars.ts)
 *
 * Some paints and stickers (the ones with `earn` in src/data/cosmetics.ts)
 * are never sold. Reach the goal, like "Scrap 500 robots", and it's yours.
 * The Paint Shop shows how close you are.
 *
 * Secrets, chips and stars are worked out from the pilot's progress, so
 * they're in save codes already. The other counts aren't in save codes, so a
 * restored pilot's counts start again from what their earned paints and
 * stickers prove (repairMilestones): nothing earned is ever lost.
 *
 * No Phaser here, so tests/milestones.test.ts can check every rule.
 */
import { COSMETICS } from '../data/cosmetics';
import type { Cosmetic, Milestone, MilestoneStat } from '../data/types';
import type { Profile } from './save';

/** Everything a pilot counts up that isn't worked out from progress (kept in profile.stats). */
export interface PlayStats {
  playSecs: number;
  robotsScrapped: number;
  scrapEarned: number;
  closeCalls: number;
  flawless: number;
  bossesBeaten: number;
}

export function newPlayStats(): PlayStats {
  return { playSecs: 0, robotsScrapped: 0, scrapEarned: 0, closeCalls: 0, flawless: 0, bossesBeaten: 0 };
}

/** The counts kept in profile.stats, by milestone stat (the others come from progress). */
const COUNTED: Partial<Record<MilestoneStat, keyof PlayStats>> = {
  robots: 'robotsScrapped',
  scrap: 'scrapEarned',
  closeCalls: 'closeCalls',
  flawless: 'flawless',
  bosses: 'bossesBeaten',
};

/** Every id in either list, once. */
const together = (a: string[], b: string[]) => new Set([...a, ...b]).size;

/** Adds up the stars in a progress's star record. */
const starsIn = (stars: Record<string, number> | undefined) => Object.values(stars ?? {}).reduce((sum, n) => sum + n, 0);

/** How far a pilot has got with one stat. */
export function statValue(p: Profile, stat: MilestoneStat): number {
  const counted = COUNTED[stat];
  if (counted) return p.stats[counted];
  switch (stat) {
    case 'secrets':
      return together(p.campaign.secretsFound, p.supernova.secretsFound);
    case 'chips':
      return together(p.campaign.memoryChips, p.supernova.memoryChips);
    case 'stars':
      return starsIn(p.campaign.stars) + starsIn(p.supernova.stars);
    default:
      return 0;
  }
}

/** Every paint and sticker you earn by playing, in Paint Shop order. */
export const EARNABLE: (Cosmetic & { earn: Milestone })[] = COSMETICS.filter((c): c is Cosmetic & { earn: Milestone } => c.earn !== undefined);

/** True if this paint or sticker is earned by playing (never sold). */
export function isEarnable(item: Cosmetic): item is Cosmetic & { earn: Milestone } {
  return item.earn !== undefined;
}

/** How close a pilot is to earning one: "312 / 500" (never more than the goal). */
export function progressToward(p: Profile, goal: Milestone): { have: number; need: number; done: boolean } {
  const have = Math.min(goal.count, Math.floor(statValue(p, goal.stat)));
  return { have, need: goal.count, done: have >= goal.count };
}

/** The goal in words, like "Scrap 500 robots" (12 words or fewer). */
export function goalText(goal: Milestone): string {
  const n = goal.count.toLocaleString('en-US');
  switch (goal.stat) {
    case 'robots':
      return `Scrap ${n} robots`;
    case 'scrap':
      return `Earn ${n} scrap`;
    case 'secrets':
      return goal.count === 1 ? 'Find a secret' : `Find ${n} secrets`;
    case 'chips':
      return `Read ${n} Memory Chips`;
    case 'closeCalls':
      return `Dodge ${n} bullets by a whisker`;
    case 'flawless':
      return `Clear ${n} levels without losing armor`;
    case 'bosses':
      return `Beat ${n} bosses`;
    case 'stars':
      return `Earn ${n} Star level stars`;
  }
}

/**
 * Gives the pilot every earnable paint and sticker they've reached but
 * don't have yet. Returns the new ones (often none).
 */
export function earnCosmetics(p: Profile): Cosmetic[] {
  const earned: Cosmetic[] = [];
  for (const item of EARNABLE) {
    if (p.cosmeticsOwned.includes(item.id)) continue;
    if (statValue(p, item.earn.stat) >= item.earn.count) {
      p.cosmeticsOwned.push(item.id);
      earned.push(item);
    }
  }
  return earned;
}

/** What one go at a level adds to the counts. */
export interface RunStats {
  robots: number; // robots scrapped (and bosses)
  scrap: number; // scrap earned (what went in the pilot's pile)
  closeCalls: number;
  flawless?: boolean; // cleared without losing armor
  bosses?: number; // bosses beaten
  secs?: number; // seconds played
}

/** Whole, never negative (so a strange number can't spoil the counts). */
const count = (n: number | undefined) => (Number.isFinite(n) ? Math.max(0, Math.floor(n as number)) : 0);

/**
 * Adds one go's numbers to the pilot's counts, then hands out anything
 * newly earned. Returns the new paints and stickers, for the results screen.
 */
export function countRun(p: Profile, run: RunStats): Cosmetic[] {
  p.stats.robotsScrapped += count(run.robots);
  p.stats.scrapEarned += count(run.scrap);
  p.stats.closeCalls += count(run.closeCalls);
  if (run.flawless) p.stats.flawless++;
  p.stats.bossesBeaten += count(run.bosses);
  p.stats.playSecs += count(Math.round(run.secs ?? 0));
  return earnCosmetics(p);
}

/**
 * Tidies a loaded (or restored) pilot's counts: whole numbers, never below
 * what an earned paint or sticker proves (a restored pilot's counts aren't in
 * their save code), then hands out anything already earned.
 */
export function repairMilestones(p: Profile): void {
  for (const key of Object.keys(newPlayStats()) as (keyof PlayStats)[]) p.stats[key] = count(p.stats[key]);
  for (const item of EARNABLE) {
    const key = COUNTED[item.earn.stat];
    if (key && p.cosmeticsOwned.includes(item.id)) p.stats[key] = Math.max(p.stats[key], item.earn.count);
  }
  earnCosmetics(p);
}

/** The results screen's line for a new paint or sticker, like "New paint earned: Rumble Orange!" */
export function earnedLine(item: Cosmetic): string {
  return `New ${item.kind === 'paint' ? 'paint' : 'sticker'} earned: ${item.name}!`;
}
