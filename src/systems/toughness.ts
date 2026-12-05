/**
 * TOUGHNESS: how much tougher each world's robots are.
 *
 * When a robot or a boss arrives in a level, its armor is multiplied by its
 * world's toughness (and by Cadet or Ace, as always). So in the Null Citadel
 * every robot has nearly 4 times the armor it would have in Rustfall.
 *
 * Why? Each world's shop sells stronger gear (src/data/tiers.ts), and these
 * numbers make you NEED it: with the starter ship, Verdance is already hard
 * work. With the gear from a world's own shop, you scrap its robots a little
 * faster than ever.
 *
 * Robots NEVER look at your ship. They're as tough as their world says,
 * whatever you fly, so every upgrade you buy really helps.
 *
 * No Phaser here, so tests/power.test.ts can check the numbers.
 */
import { SUPERNOVA } from '../data/difficulty';

/** Each world's toughness. 1 = as tough as the robots are written in their files. */
export const TOUGHNESS: Record<string, number> = {
  rustfall: 1, // World 1: robots as written
  frostline: 1.25,
  verdance: 1.6,
  'coral-deep': 2.1,
  'neon-bazaar': 2.8,
  'null-citadel': 3.7,
  'junk-dimension': 1.6, // the secret world: as tough as Verdance
  'far-rift': 5, // World 7, Supernova only
};

/**
 * In SUPERNOVA you fly with your best gear, so every world is at least as
 * tough as the Null Citadel (Supernova's own multiplier, in
 * src/data/difficulty.ts, comes on top of this).
 */
export const SUPERNOVA_TOUGHNESS = TOUGHNESS['null-citadel'];

/** A world's toughness. A world that isn't in the table counts as 1. */
export function toughnessOf(worldId: string): number {
  return TOUGHNESS[worldId] ?? 1;
}

/**
 * How much tougher a world's robots are right now: the world's own number,
 * raised to the Null Citadel's in Supernova. This is what the level uses
 * when robots and bosses arrive.
 */
export function toughnessFor(worldId: string, supernova: boolean): number {
  const own = toughnessOf(worldId);
  return supernova ? Math.max(own, SUPERNOVA_TOUGHNESS) : own;
}

/**
 * Everything that makes a world's robots tough, multiplied together:
 * the world, Cadet or Ace (`difficultyArmor`), and Supernova.
 * The galaxy map uses this to suggest how strong a ship should be.
 */
export function robotArmorMult(worldId: string, difficultyArmor: number, supernova: boolean): number {
  const supernovaArmor = supernova ? SUPERNOVA.enemyArmor : 1;
  return toughnessFor(worldId, supernova) * difficultyArmor * supernovaArmor;
}
