/**
 * EVERY LEVEL in the game. Each level has its own file in this folder.
 * To add one: copy a level file, change its id, add it here, and put its id
 * in its world's list in src/data/worlds.ts.
 */
import type { Level } from '../types';
import { RUSTFALL_1 } from './rustfall-1';
import { RUSTFALL_2 } from './rustfall-2';
import { RUSTFALL_3 } from './rustfall-3';
import { RUSTFALL_4 } from './rustfall-4';
import { RUSTFALL_VAULT } from './rustfall-vault';

// Only ever add to the END of this list: save codes number levels by their place in it.
export const LEVELS: Level[] = [RUSTFALL_1, RUSTFALL_2, RUSTFALL_3, RUSTFALL_4, RUSTFALL_VAULT];
