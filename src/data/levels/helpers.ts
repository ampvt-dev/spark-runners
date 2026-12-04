/**
 * A shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'swooper', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Swoopers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * The screen is 768 wide, so x = 384 is the middle. Mirror copies go to 768 − x.
 * Formations: single, line, v, arc, column, box, pincer, circle.
 * Paths: straight, sway, swoop, hover, zigzag, cross, ground, dive.
 */
import type { Formation, PathName, Wave } from '../types';

export const MID = 384;

export const w = (
  at: number,
  enemy: string,
  count: number,
  formation: Formation,
  path: PathName,
  x: number,
  extra: Partial<Wave> = {},
): Wave => ({ at, enemy: `rustfall-${enemy}`, count, formation, path, x, ...extra });
