/**
 * GROUND SHORTCUT: lets each world put a ground target on the ground in one line.
 *
 * Every world's levels/helpers.ts makes its own shortcut, like:
 *   export const g = groundMaker('frostline');
 *
 * Reading one:
 *   g(20, 'snow-fort', 150)
 *   = at 20 seconds, a Snow Fort scrolls in at the top of the screen, at x = 150.
 *
 * A short name gets the world's name in front: 'snow-fort' → 'frostline-snow-fort'.
 * Each world's ground targets (heaps, turrets and bases) are listed at the
 * bottom of its enemies.ts.
 *
 * Keep the calm middle lane calm: put most of them out toward the sides
 * (x below 280 or above 490), with only a few in the middle.
 */
import type { GroundSpot } from '../types';
import { robotIn } from './waves';

export function groundMaker(world: string) {
  return (at: number, target: string, x: number): GroundSpot => ({ at, target: robotIn(world, target), x });
}
