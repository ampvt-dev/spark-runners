/**
 * Coral Deep's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'buffer', 5, 'v', 'sway', 200, { mirror: true })
 *   = at 12 seconds, 5 Buffer Fish in a V shape, swaying, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'buffer' becomes 'coral-deep-buffer'. Borrow another world's robot with its
 * whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('coral-deep');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('coral-deep');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('coral-deep');

/** Near the left and right edges: where the Periscope Peekers sneak up. */
export const LEFT_EDGE = 80;
export const RIGHT_EDGE = 688;

/** Just below the bottom of the screen: where a 'rise' robot starts (behind you!). */
export const BELOW = 1110;

/**
 * Off the left side of the screen: where a conga line of Row Bots starts.
 * With the 'cross' path they swim right; their mirror copy starts off the
 * right side and swims left.
 */
export const OFF_LEFT = -260;
