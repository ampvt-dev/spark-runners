/**
 * SHIP PARTS: turns a pilot's loadout (a list of part ids) into the real
 * parts a ship flies with. Used for your own ship, and in co-op for your
 * co-pilot's ship.
 */
import { getHull, getNoseCannon, getPowerCore, getShieldCore, getTailGun, getWingbot } from '../data/registry';
import type { Loadout } from '../systems/save';
import type { ShipLook } from '../systems/shipLook';
import type { ShipParts } from './objects/Player';

export function shipPartsFor(loadout: Loadout, look: ShipLook, shieldBonus: number): ShipParts {
  return {
    hull: getHull(loadout.hull),
    look,
    nose: getNoseCannon(loadout.nose),
    noseLevel: loadout.noseLevel,
    tail: loadout.tail ? getTailGun(loadout.tail) : null,
    tailLevel: loadout.tailLevel,
    tailMode: loadout.tailMode,
    wings: [loadout.wingL ? getWingbot(loadout.wingL) : null, loadout.wingR ? getWingbot(loadout.wingR) : null],
    shield: getShieldCore(loadout.shield),
    power: getPowerCore(loadout.power),
    shieldBonus,
  };
}
