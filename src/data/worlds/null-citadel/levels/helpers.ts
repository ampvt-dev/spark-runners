/**
 * The Null Citadel's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(10, 'stapler', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 10 seconds, 5 Staplers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'stapler' becomes 'null-citadel-stapler'. Borrow another world's robot with
 * its whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 *
 * Alarm Clocks use the 'tick' path: clockwork steps, hop, stand still, hop...
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('null-citadel');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('null-citadel');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('null-citadel');

/** Where Cabinet Tanks roll: down the carpet, a little left and right of the middle. */
export const CARPET_LEFT = 300;

/**
 * Off the left side of the screen: where a line of Belt Crawlers starts.
 * With the 'cross' path they ride right; their mirror copy starts off the
 * right side and rides left.
 */
export const OFF_LEFT = -260;
