/**
 * WORLDS: the planets, and their levels in the order they open.
 * Clearing a level opens the next one in its world.
 */
import type { World } from './types';

export const WORLDS: World[] = [
  {
    id: 'rustfall',
    name: 'Rustfall',
    blurb: 'A desert planet made of junk. Home sweet home!',
    levels: ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'],
    secretLevels: ['rustfall-vault'],
  },
];
