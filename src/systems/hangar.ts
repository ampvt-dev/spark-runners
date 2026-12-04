/**
 * HANGAR: buying and selling parts (PLAN.md 3.4).
 *
 * The rules:
 *  - Each slot holds one part. Buying a new one trades in the old one
 *    automatically, for 75% of what you paid (power levels included).
 *  - Hull, Nose Cannon, Shield Core and Power Core must always be filled,
 *    so you can only trade those in. Tail Gun and Wingbots can be sold.
 *  - Nose Cannons and Tail Guns have power levels 1–11 you can buy and sell.
 *  - Refunds are based on what you ACTUALLY paid (profile.paid), so nobody
 *    can buy cheap and sell dear.
 *
 * profile.paid keys: 'nose' for the cannon itself, 'nose+3' for power level 3, and so on.
 *
 * Every function changes the profile only if it returns ok: true.
 */
import type { Item, PoweredWeapon } from '../data/types';
import type { Loadout, Profile } from './save';
import { powerLevelCost, refund, shopPrice } from './economy';

/** The seven slots, as named in the save file's loadout. */
export type HangarSlot = 'hull' | 'nose' | 'tail' | 'shield' | 'power' | 'wingL' | 'wingR';
export type WeaponSlot = 'nose' | 'tail';

export const SLOTS: HangarSlot[] = ['nose', 'tail', 'shield', 'power', 'wingL', 'wingR', 'hull'];
export const REQUIRED: HangarSlot[] = ['hull', 'nose', 'shield', 'power'];
export const MAX_POWER = 11;

export type ShopResult =
  | { ok: true; spent: number; refunded: number }
  | { ok: false; reason: 'scrap' | 'owned' | 'required' | 'empty' | 'max' | 'min' | 'wrong-slot' };

/** Which kind of item fits a slot. */
export function itemSlotFor(slot: HangarSlot): Item['slot'] {
  return slot === 'wingL' || slot === 'wingR' ? 'wing' : slot;
}

/** The id of the part in a slot, or null if it's empty. */
export function equipped(loadout: Loadout, slot: HangarSlot): string | null {
  return loadout[slot];
}

const levelKey = (slot: WeaponSlot): 'noseLevel' | 'tailLevel' => (slot === 'nose' ? 'noseLevel' : 'tailLevel');

export function powerLevel(profile: Profile, slot: WeaponSlot): number {
  return profile.loadout[levelKey(slot)];
}

/** Every key in profile.paid that belongs to a slot (the part and its power levels). */
function paidKeys(profile: Profile, slot: HangarSlot): string[] {
  return Object.keys(profile.paid).filter((k) => k === slot || k.startsWith(`${slot}+`));
}

/** Scrap you'd get back for the part in this slot, power levels included. */
export function tradeInValue(profile: Profile, slot: HangarSlot): number {
  const paid = paidKeys(profile, slot).reduce((sum, k) => sum + (profile.paid[k] ?? 0), 0);
  return refund(paid);
}

function clearSlot(profile: Profile, slot: HangarSlot): void {
  for (const k of paidKeys(profile, slot)) delete profile.paid[k];
  if (slot === 'nose' || slot === 'tail') profile.loadout[levelKey(slot)] = 1;
}

/** Buys `item` for `slot`, trading in whatever was there. */
export function buyItem(profile: Profile, slot: HangarSlot, item: Item, priceMult: number): ShopResult {
  if (item.slot !== itemSlotFor(slot)) return { ok: false, reason: 'wrong-slot' };
  if (profile.loadout[slot] === item.id) return { ok: false, reason: 'owned' };
  const cost = shopPrice(item.price, priceMult);
  const tradeIn = profile.loadout[slot] ? tradeInValue(profile, slot) : 0;
  if (profile.scrap + tradeIn < cost) return { ok: false, reason: 'scrap' };

  clearSlot(profile, slot);
  profile.scrap += tradeIn - cost;
  (profile.loadout[slot] as string | null) = item.id;
  if (cost > 0) profile.paid[slot] = cost;
  return { ok: true, spent: cost, refunded: tradeIn };
}

/** Sells the part in an optional slot (Tail Gun or a Wingbot), leaving it empty. */
export function sellItem(profile: Profile, slot: HangarSlot): ShopResult {
  if (REQUIRED.includes(slot)) return { ok: false, reason: 'required' };
  if (!profile.loadout[slot]) return { ok: false, reason: 'empty' };
  const back = tradeInValue(profile, slot);
  clearSlot(profile, slot);
  (profile.loadout[slot] as string | null) = null;
  profile.scrap += back;
  return { ok: true, spent: 0, refunded: back };
}

/** The price of the next power level, or null if it's already at 11. */
export function nextPowerCost(profile: Profile, slot: WeaponSlot, weapon: PoweredWeapon, priceMult: number): number | null {
  const level = powerLevel(profile, slot);
  return level >= MAX_POWER ? null : powerLevelCost(weapon.powerPrice, level + 1, priceMult);
}

/** What selling the top power level would give back, or null at level 1. */
export function powerSellValue(profile: Profile, slot: WeaponSlot): number | null {
  const level = powerLevel(profile, slot);
  return level <= 1 ? null : refund(profile.paid[`${slot}+${level}`] ?? 0);
}

export function buyPowerLevel(profile: Profile, slot: WeaponSlot, weapon: PoweredWeapon, priceMult: number): ShopResult {
  if (!profile.loadout[slot]) return { ok: false, reason: 'empty' };
  const cost = nextPowerCost(profile, slot, weapon, priceMult);
  if (cost === null) return { ok: false, reason: 'max' };
  if (profile.scrap < cost) return { ok: false, reason: 'scrap' };
  profile.scrap -= cost;
  const level = ++profile.loadout[levelKey(slot)];
  profile.paid[`${slot}+${level}`] = cost;
  return { ok: true, spent: cost, refunded: 0 };
}

export function sellPowerLevel(profile: Profile, slot: WeaponSlot): ShopResult {
  const back = powerSellValue(profile, slot);
  if (back === null) return { ok: false, reason: 'min' };
  const level = profile.loadout[levelKey(slot)]--;
  delete profile.paid[`${slot}+${level}`];
  profile.scrap += back;
  return { ok: true, spent: 0, refunded: back };
}
