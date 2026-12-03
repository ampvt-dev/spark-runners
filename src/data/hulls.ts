/**
 * HULLS: the ship bodies you can fly.
 * More hulls arrive as worlds unlock (PLAN.md section 3.2).
 */
import type { Hull } from './types';

export const HULLS: Hull[] = [
  {
    id: 'hull.scrapper',
    name: 'Scrapper',
    blurb: 'Your first ship. Built from junk, full of heart.',
    armor: 10,
    speed: 900,
    hitRadius: 14,
    sprites: ['hull-scrapper-1', 'hull-scrapper-2', 'hull-scrapper-3'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 29, y: 30 }, // under the canister on the right side (moves when the new ship art lands)
  },
];
