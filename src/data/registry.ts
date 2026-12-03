/**
 * REGISTRY: look things up by id.
 * If an id is misspelled, it tells you right away instead of failing quietly.
 */
import { HULLS } from './hulls';
import { NOSE_CANNONS } from './noseCannons';
import { POWER_CORES, SHIELD_CORES } from './cores';
import { ENEMIES } from './enemies';
import { LEVELS } from './levels';

function finder<T extends { id: string }>(list: T[], what: string) {
  return (id: string): T => {
    const found = list.find((item) => item.id === id);
    if (!found) throw new Error(`No ${what} with id "${id}"`);
    return found;
  };
}

export const getHull = finder(HULLS, 'hull');
export const getNoseCannon = finder(NOSE_CANNONS, 'nose cannon');
export const getShieldCore = finder(SHIELD_CORES, 'shield core');
export const getPowerCore = finder(POWER_CORES, 'power core');
export const getEnemy = finder(ENEMIES, 'enemy');
export const getLevel = finder(LEVELS, 'level');
