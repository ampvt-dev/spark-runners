/**
 * SHIP LOOKS: the better your parts, the cooler your ship looks.
 *
 * We add up the scrap value of everything bolted onto the ship (parts and
 * power levels). Cadet prices are lower, so we count at Ace prices to be fair.
 * Then the value picks one of 4 looks, from junky (1) to high-tech (4).
 */
import { SHIP_LOOK_STEPS } from '../config/tuning';

export type ShipLook = 1 | 2 | 3 | 4;

/** The scrap value of the ship's parts, at Ace prices. `paid` is what they cost (shipCost in src/systems/hangar.ts). */
export function shipValue(paid: Record<string, number>, priceMult: number): number {
  const total = Object.values(paid).reduce((sum, scrap) => sum + scrap, 0);
  return Math.round(total / priceMult);
}

/** Which of the 4 looks a ship worth `value` gets. */
export function shipLook(value: number): ShipLook {
  let look = 1;
  SHIP_LOOK_STEPS.forEach((step, i) => {
    if (value >= step) look = i + 1;
  });
  return look as ShipLook;
}

/** The value needed for the next look, or null at the coolest look. */
export function nextLookAt(value: number): number | null {
  return SHIP_LOOK_STEPS.find((step) => step > value) ?? null;
}

/**
 * Which picture to show for a look: always that look's own picture. If the
 * designer hasn't made it yet, the game draws one by code (src/game/placeholders.ts),
 * so a new look always shows, even before its art arrives.
 */
export function lookSprite(sprites: string[], look: ShipLook): string {
  return sprites[look - 1];
}
