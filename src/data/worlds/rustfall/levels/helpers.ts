/**
 * Rustfall's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'swooper', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Swoopers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * The screen is 768 wide, so x = 384 is the middle. Mirror copies go to 768 − x.
 * Formations: single, line, v, arc, column, box, pincer, circle.
 * Paths: straight, sway, swoop, hover, zigzag, cross, ground, dive.
 * (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';

export { MID };

/** 'drone' becomes 'rustfall-drone'. */
export const w = waveMaker('rustfall');
