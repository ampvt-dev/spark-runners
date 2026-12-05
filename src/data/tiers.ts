/**
 * TIERS: how far along the galaxy each world is, from 1 to 7.
 *
 * Every shop part belongs to the tier of the world that unlocks it. Each
 * tier's best gear is about half again as strong (1.5×) as the tier before,
 * so a part from a later world is always a real step up.
 * (The numbers that make that true are in src/systems/power.ts.)
 *
 * This is the ONE place tiers are written down. Change a number here and the
 * shop, Ship Power and the tests all follow.
 */

export const WORLD_TIERS: Record<string, number> = {
  rustfall: 1, // World 1: the junkyard planet
  frostline: 2, // World 2: the icy moon
  verdance: 3, // World 3: the jungle planet
  'coral-deep': 4, // World 4: the ocean planet
  'neon-bazaar': 5, // World 5: the night-market city
  'null-citadel': 6, // World 6: Emperor Null's clockwork space station
  // The secret world: find 5 secrets and it opens, as early as after Frostline,
  // so its parts are a little treat from the next tier up
  'junk-dimension': 3,
  'far-rift': 7, // World 7: Supernova only
};

/** Parts you start with are tier 1. */
export const START_TIER = 1;

/** Supernova's Hangar tier (and the true ending's legendary hull) is tier 7. */
export const SUPERNOVA_TIER = 7;

/** The tier of a world. A world that isn't in the table counts as tier 1. */
export function worldTier(worldId: string): number {
  return WORLD_TIERS[worldId] ?? START_TIER;
}
