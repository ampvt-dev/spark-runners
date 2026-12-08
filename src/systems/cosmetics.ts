/**
 * COSMETICS RULES: buying and wearing paint jobs and stickers.
 *
 * The rules:
 *  - Prices get the difficulty discount, like parts (shopPrice in economy.ts).
 *  - Free ones (the starter paint) are owned by everybody.
 *  - EARNED ones (with `earn`) can't be bought: you get them by playing
 *    (src/systems/milestones.ts hands them out).
 *  - Once you buy one, it's yours for good: you can swap between your paints
 *    and stickers as often as you like, for free. They can't be sold back.
 *  - You can only wear what you own. A ship always has a paint; a sticker
 *    is optional (null = no sticker).
 *  - Cosmetics aren't parts, so they don't change the ship's look
 *    (src/systems/shipLook.ts). Ship parts work the same way, in a garage
 *    of their own (src/systems/hangar.ts).
 *
 * No Phaser in here, so tests/cosmetics.test.ts can check every rule.
 * Every function changes the profile only if it returns ok: true.
 */
import { DECALS, getCosmetic, isCosmetic, PAINTS, STARTER_PAINT } from '../data/cosmetics';
import type { Cosmetic, Decal, Paint } from '../data/types';
import { shopPrice } from './economy';
import type { Loadout, Profile } from './save';

export type CosmeticResult = { ok: true; spent: number } | { ok: false; reason: 'scrap' | 'owned' | 'not-owned' | 'earn-it' };

/** What it costs this pilot, after the difficulty discount. */
export function cosmeticPrice(item: Cosmetic, priceMult: number): number {
  return shopPrice(item.price, priceMult);
}

/** True if the pilot owns it: they bought it or earned it, or it's free. */
export function ownsCosmetic(profile: Profile, item: Cosmetic): boolean {
  return (item.price === 0 && !item.earn) || profile.cosmeticsOwned.includes(item.id);
}

/** True if the pilot has enough scrap to buy it. */
export function canAffordCosmetic(profile: Profile, item: Cosmetic, priceMult: number): boolean {
  return profile.scrap >= cosmeticPrice(item, priceMult);
}

/** Buys a paint or sticker: spends the scrap and adds it to what the pilot owns. Doesn't put it on. */
export function buyCosmetic(profile: Profile, item: Cosmetic, priceMult: number): CosmeticResult {
  if (ownsCosmetic(profile, item)) return { ok: false, reason: 'owned' };
  if (item.earn) return { ok: false, reason: 'earn-it' }; // never sold
  const cost = cosmeticPrice(item, priceMult);
  if (profile.scrap < cost) return { ok: false, reason: 'scrap' };
  profile.scrap -= cost;
  profile.cosmeticsOwned.push(item.id);
  return { ok: true, spent: cost };
}

/** Puts on a paint or sticker the pilot owns. */
export function equipCosmetic(profile: Profile, item: Cosmetic): CosmeticResult {
  if (!ownsCosmetic(profile, item)) return { ok: false, reason: 'not-owned' };
  if (item.kind === 'paint') profile.loadout.paint = item.id;
  else profile.loadout.decal = item.id;
  return { ok: true, spent: 0 };
}

/** Peels the sticker off (the ship goes plain). */
export function unequipDecal(profile: Profile): void {
  profile.loadout.decal = null;
}

/** Everything the pilot owns (bought or free), in shop order. */
export function ownedCosmetics(profile: Profile): { paints: Paint[]; decals: Decal[] } {
  return {
    paints: PAINTS.filter((p) => ownsCosmetic(profile, p)),
    decals: DECALS.filter((d) => ownsCosmetic(profile, d)),
  };
}

/** The paint the ship wears. If the save names a paint we don't know, it's the starter paint. */
export function wornPaint(loadout: Loadout): Paint {
  const id = isCosmetic(loadout.paint) ? loadout.paint : STARTER_PAINT;
  const paint = getCosmetic(id);
  return paint.kind === 'paint' ? paint : (getCosmetic(STARTER_PAINT) as Paint);
}

/** The sticker the ship wears, or null for none (or one we don't know). */
export function wornDecal(loadout: Loadout): Decal | null {
  if (!loadout.decal || !isCosmetic(loadout.decal)) return null;
  const decal = getCosmetic(loadout.decal);
  return decal.kind === 'decal' ? decal : null;
}

/** True if the ship is wearing this paint or sticker right now. */
export function isWorn(loadout: Loadout, item: Cosmetic): boolean {
  return item.kind === 'paint' ? wornPaint(loadout).id === item.id : wornDecal(loadout)?.id === item.id;
}
