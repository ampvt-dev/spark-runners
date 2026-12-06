/**
 * HANGAR: your garage of ship parts (PLAN.md 3.4, decision D5).
 *
 * The rules:
 *  - Buying a part spends scrap from your pile, puts the part in your garage
 *    for good, and bolts it onto the ship.
 *  - Swapping to a part you already own is free, as often as you like.
 *    Nothing is ever sold or swapped for scrap, so trying a part never
 *    loses scrap.
 *  - Free parts (like the ones every pilot starts with) belong to everybody.
 *  - Hull, Nose Cannon, Shield Core and Power Core must always be filled.
 *    The Tail Gun and the Wingbots can be taken off (they stay in the garage).
 *  - A Wingbot you own can ride on either wing, or on both.
 *  - Nose Cannons and Tail Guns have power levels 1–11 you can buy, and each
 *    gun keeps its own: power a cannon to 6, swap it off, swap it back: still 6.
 *
 * Where it's all kept in the save file (src/systems/save.ts):
 *  - profile.partsOwned: every part in your garage (the ones on the ship too).
 *  - profile.loadout:    what's on the ship, and the power levels of the guns
 *                        on it (noseLevel and tailLevel).
 *  - profile.gunLevels:  the power levels of guns resting in the garage.
 *
 * No Phaser in here, so tests/hangar.test.ts can check every rule.
 * Every function changes the profile only if it returns ok: true.
 */
import { DIFFICULTY } from '../data/difficulty';
import { ITEMS } from '../data/items';
import type { Item, PoweredWeapon } from '../data/types';
import { newProfile, type Loadout, type Profile } from './save';
import { powerLevelCost, shopPrice } from './economy';

/** The seven slots, as named in the save file's loadout. */
export type HangarSlot = 'hull' | 'nose' | 'tail' | 'shield' | 'power' | 'wingL' | 'wingR';
export type WeaponSlot = 'nose' | 'tail';

export const SLOTS: HangarSlot[] = ['nose', 'tail', 'shield', 'power', 'wingL', 'wingR', 'hull'];
export const REQUIRED: HangarSlot[] = ['hull', 'nose', 'shield', 'power'];
export const MAX_POWER = 11;

export type ShopResult =
  | { ok: true; spent: number }
  | { ok: false; reason: 'scrap' | 'owned' | 'not-owned' | 'equipped' | 'required' | 'empty' | 'max' | 'wrong-slot' };

/** Which kind of item fits a slot. */
export function itemSlotFor(slot: HangarSlot): Item['slot'] {
  return slot === 'wingL' || slot === 'wingR' ? 'wing' : slot;
}

/** The id of the part in a slot, or null if it's empty. */
export function equipped(loadout: Loadout, slot: HangarSlot): string | null {
  return loadout[slot];
}

const levelKey = (slot: WeaponSlot): 'noseLevel' | 'tailLevel' => (slot === 'nose' ? 'noseLevel' : 'tailLevel');
const isWeaponSlot = (slot: HangarSlot): slot is WeaponSlot => slot === 'nose' || slot === 'tail';

// --- Owning parts ----------------------------------------------------------------------

/** True if this part is in the pilot's garage (or it's free, so everybody has it). */
export function ownsPart(profile: Profile, item: Item): boolean {
  return item.price === 0 || profile.partsOwned.includes(item.id);
}

/** The power level of the gun in a weapon slot right now. */
export function powerLevel(profile: Profile, slot: WeaponSlot): number {
  return profile.loadout[levelKey(slot)];
}

/**
 * The power level of any gun you own: the one on the ship, or one resting in
 * the garage. A gun that's never been powered up is at level 1.
 */
export function gunLevel(profile: Profile, slot: WeaponSlot, gunId: string): number {
  if (profile.loadout[slot] === gunId) return powerLevel(profile, slot);
  return profile.gunLevels[gunId] ?? 1;
}

/**
 * Puts a part in a slot (or empties it, with null). A gun coming off the ship
 * leaves its power level in the garage, and a gun going on brings its own.
 */
function boltOn(profile: Profile, slot: HangarSlot, id: string | null): void {
  if (isWeaponSlot(slot)) {
    const oldGun = profile.loadout[slot];
    const oldLevel = powerLevel(profile, slot);
    const newLevel = id ? gunLevel(profile, slot, id) : 1;
    // The old gun goes to the garage, with its level (level 1 needs no note)
    if (oldGun && oldLevel > 1) profile.gunLevels[oldGun] = oldLevel;
    // The new gun's level now lives in the loadout, like every gun on the ship
    if (id) delete profile.gunLevels[id];
    profile.loadout[levelKey(slot)] = newLevel;
  }
  (profile.loadout[slot] as string | null) = id;
}

// --- Buying, swapping, taking off --------------------------------------------------------

/** Buys a part with scrap. It goes in your garage for good, and onto the ship right away. */
export function buyItem(profile: Profile, slot: HangarSlot, item: Item, priceMult: number): ShopResult {
  if (item.slot !== itemSlotFor(slot)) return { ok: false, reason: 'wrong-slot' };
  if (ownsPart(profile, item)) return { ok: false, reason: 'owned' };
  const cost = shopPrice(item.price, priceMult);
  if (profile.scrap < cost) return { ok: false, reason: 'scrap' };

  profile.scrap -= cost;
  profile.partsOwned.push(item.id);
  boltOn(profile, slot, item.id);
  return { ok: true, spent: cost };
}

/** Bolts on a part you already own. Free! The part that was there goes back to the garage. */
export function equipItem(profile: Profile, slot: HangarSlot, item: Item): ShopResult {
  if (item.slot !== itemSlotFor(slot)) return { ok: false, reason: 'wrong-slot' };
  if (profile.loadout[slot] === item.id) return { ok: false, reason: 'equipped' };
  if (!ownsPart(profile, item)) return { ok: false, reason: 'not-owned' };

  if (!profile.partsOwned.includes(item.id)) profile.partsOwned.push(item.id); // a free part joins the garage
  boltOn(profile, slot, item.id);
  return { ok: true, spent: 0 };
}

/** Takes the Tail Gun or a Wingbot off the ship (to save energy, say). It stays in your garage. */
export function unequipItem(profile: Profile, slot: HangarSlot): ShopResult {
  if (REQUIRED.includes(slot)) return { ok: false, reason: 'required' };
  if (!profile.loadout[slot]) return { ok: false, reason: 'empty' };
  boltOn(profile, slot, null);
  return { ok: true, spent: 0 };
}

// --- Power levels ------------------------------------------------------------------------

/** The price of the next power level for the gun on the ship, or null if it's already at 11. */
export function nextPowerCost(profile: Profile, slot: WeaponSlot, weapon: PoweredWeapon, priceMult: number): number | null {
  const level = powerLevel(profile, slot);
  return level >= MAX_POWER ? null : powerLevelCost(weapon.powerPrice, level + 1, priceMult);
}

/** Buys the next power level for the gun on the ship. That gun keeps it, even in the garage. */
export function buyPowerLevel(profile: Profile, slot: WeaponSlot, weapon: PoweredWeapon, priceMult: number): ShopResult {
  if (!profile.loadout[slot]) return { ok: false, reason: 'empty' };
  if (profile.loadout[slot] !== weapon.id) return { ok: false, reason: 'wrong-slot' };
  const cost = nextPowerCost(profile, slot, weapon, priceMult);
  if (cost === null) return { ok: false, reason: 'max' };
  if (profile.scrap < cost) return { ok: false, reason: 'scrap' };
  profile.scrap -= cost;
  profile.loadout[levelKey(slot)]++;
  return { ok: true, spent: cost };
}

// --- What the ship is worth --------------------------------------------------------------

/**
 * What the parts ON THE SHIP cost, at this pilot's prices, power levels
 * included: { nose: 500, 'nose+2': 75, ... }. Parts this pilot started with
 * count as free. The ship's look adds this up (src/systems/shipLook.ts), so
 * only what's bolted on counts, not what's resting in the garage.
 */
export function shipCost(loadout: Loadout, difficulty: Profile['difficulty']): Record<string, number> {
  const mult = DIFFICULTY[difficulty].priceMult;
  const starter = newProfile(1, '', '', difficulty).loadout;
  const cost: Record<string, number> = {};
  for (const slot of SLOTS) {
    const id = equipped(loadout, slot);
    if (!id || id === equipped(starter, slot)) continue;
    const item = ITEMS.find((i) => i.id === id);
    if (item && item.price > 0) cost[slot] = shopPrice(item.price, mult);
  }
  for (const slot of ['nose', 'tail'] as const) {
    const weapon = ITEMS.find((i) => i.id === loadout[slot]) as PoweredWeapon | undefined;
    const level = slot === 'nose' ? loadout.noseLevel : loadout.tailLevel;
    if (!weapon) continue;
    for (let n = 2; n <= level; n++) cost[`${slot}+${n}`] = powerLevelCost(weapon.powerPrice, n, mult);
  }
  return cost;
}
