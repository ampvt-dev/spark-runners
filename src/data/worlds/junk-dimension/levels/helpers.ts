/**
 * The Junk Dimension's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'sock', 5, 'v', 'sway', 200, { mirror: true })
 *   = at 12 seconds, 5 Sock Bots in a V shape, swaying, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'sock' becomes 'junk-dimension-sock'. Borrow another world's robot with its
 * whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('junk-dimension');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('junk-dimension');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('junk-dimension');

/**
 * Off the left side of the screen. With the 'cross' path, robots drift in
 * sideways on the Junk Dimension's currents; their mirror copy starts off
 * the right side and drifts left.
 */
export const OFF_LEFT = -260;

/** Just below the bottom of the screen: where a 'rise' robot starts (Topsy-Turvy Night). */
export const BELOW = 1110;

/**
 * Where a rising COLUMN of `count` robots starts. A column stacks its robots
 * upward, `spacing` apart, so the first one starts lower down. That way even
 * the top robot starts below the screen, and none of them pop up out of nowhere.
 */
export const below = (count: number, spacing: number) => BELOW + (count - 1) * spacing;

/** Near the left edge: where risers climb, out of the ship's way. (A mirror copy climbs the right edge.) */
export const LEFT_EDGE = 110;
