/**
 * REGISTRY: look things up by id.
 * If an id is misspelled, it tells you right away instead of failing quietly.
 */
import { HULLS } from './hulls';
import { NOSE_CANNONS } from './noseCannons';
import { TAIL_GUNS } from './tailGuns';
import { POWER_CORES, SHIELD_CORES } from './cores';
import { WINGBOTS } from './wingbots';
import { ITEMS } from './items';
import { ENEMIES } from './enemies';
import { BOSSES } from './bosses';
import { LEVELS } from './levels';
import { WORLDS } from './worlds';
import { SCENERY } from './scenery';
import { SONGS } from './music';
import { STORY } from './story';

function finder<T extends { id: string }>(list: T[], what: string) {
  return (id: string): T => {
    const found = list.find((item) => item.id === id);
    if (!found) throw new Error(`No ${what} with id "${id}"`);
    return found;
  };
}

export const getHull = finder(HULLS, 'hull');
export const getNoseCannon = finder(NOSE_CANNONS, 'nose cannon');
export const getTailGun = finder(TAIL_GUNS, 'tail gun');
export const getShieldCore = finder(SHIELD_CORES, 'shield core');
export const getPowerCore = finder(POWER_CORES, 'power core');
export const getWingbot = finder(WINGBOTS, 'wingbot');
export const getItem = finder(ITEMS, 'item');
export const getEnemy = finder(ENEMIES, 'enemy');
export const getBoss = finder(BOSSES, 'boss');
export const getLevel = finder(LEVELS, 'level');
export const getWorld = finder(WORLDS, 'world');
export const getSong = finder(SONGS, 'song');
export const getStory = finder(STORY, 'story scene');

export function getScenery(id: string) {
  const found = SCENERY[id];
  if (!found) throw new Error(`No scenery with id "${id}"`);
  return found;
}
