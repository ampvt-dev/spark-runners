/**
 * Neon Bazaar's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(10, 'courier', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 10 seconds, 5 Rush Couriers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'courier' becomes 'neon-bazaar-courier'. Borrow another world's robot with
 * its whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('neon-bazaar');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('neon-bazaar');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('neon-bazaar');

/** Where Cart Tanks drive: down the dark street, a little left and right of the middle. */
export const STREET_LEFT = 300;

/** The secret flying letters start just off the left edge, and this high up. */
export const LETTER_X = -40;
export const LETTER_Y = 110;
