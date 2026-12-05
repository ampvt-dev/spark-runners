/**
 * Frostline's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(12, 'skater', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Skaters in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'skater' becomes 'frostline-skater'. Borrow another world's robot with its
 * whole id, like 'rustfall-glint'. (More about waves in src/data/worlds/waves.ts.)
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('frostline');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('frostline');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('frostline');

/** Near the left and right edges, by the scenery: where the Signal Jammers hide. */
export const LEFT_EDGE = 72;
export const RIGHT_EDGE = 696;
