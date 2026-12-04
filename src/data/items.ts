/**
 * THE SHOP CATALOG: every part the Hangar can sell, in one list.
 */
import type { Item, ItemSlot } from './types';
import { HULLS } from './hulls';
import { NOSE_CANNONS } from './noseCannons';
import { TAIL_GUNS } from './tailGuns';
import { POWER_CORES, SHIELD_CORES } from './cores';
import { WINGBOTS } from './wingbots';

export const ITEMS: Item[] = [...HULLS, ...NOSE_CANNONS, ...TAIL_GUNS, ...SHIELD_CORES, ...POWER_CORES, ...WINGBOTS];

/** Every item for one kind of slot, cheapest first. */
export function itemsFor(slot: ItemSlot): Item[] {
  return ITEMS.filter((item) => item.slot === slot).sort((a, b) => a.price - b.price);
}
