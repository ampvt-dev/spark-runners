/**
 * WAVE SHORTCUT: lets each world write a wave on one line.
 *
 * Every world's levels/helpers.ts makes its own shortcut, like:
 *   export const w = waveMaker('frostline');
 *
 * Reading a wave:
 *   w(12, 'skater', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Skaters in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * A short robot name gets the world's name in front: 'skater' → 'frostline-skater'.
 * To borrow a robot from another world, write its whole id: 'rustfall-glint'.
 *
 * The screen is 768 wide, so x = 384 is the middle. Mirror copies go to 768 − x.
 * Formations: single, line, v, arc, column, box, pincer, circle.
 * Paths: straight, sway, swoop, hover, zigzag, cross, ground, dive.
 *        Also pulse (jellyfish spurts) and rise (sneaks up from below: give it a big y).
 *        And tick (clockwork steps: hop, stand still, hop...).
 */
import { WORLD_ACCENT } from '../palette';
import type { Formation, PathName, Wave } from '../types';

/** The middle of the screen, left to right. */
export const MID = 384;

/** Every world's name (the palette has an accent color for each one, even the ones still to come). */
const WORLD_NAMES = Object.keys(WORLD_ACCENT);

/** True if `enemy` already starts with a world's name, like 'rustfall-glint'. */
const hasWorld = (enemy: string) => WORLD_NAMES.some((world) => enemy.startsWith(`${world}-`));

export function waveMaker(world: string) {
  return (
    at: number,
    enemy: string,
    count: number,
    formation: Formation,
    path: PathName,
    x: number,
    extra: Partial<Wave> = {},
  ): Wave => ({ at, enemy: hasWorld(enemy) ? enemy : `${world}-${enemy}`, count, formation, path, x, ...extra });
}
