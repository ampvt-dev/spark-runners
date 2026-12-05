/**
 * Verdance's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'blower', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Leaf Blowers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'blower' becomes 'verdance-blower'. Borrow another world's robot with its
 * whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('verdance');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('verdance');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('verdance');

/**
 * Just below the bottom of the screen, BEHIND the player. The secret Seed
 * Snatchers start here and run up the screen. (The screen is 1024 tall.)
 */
export const BEHIND = 1100;
