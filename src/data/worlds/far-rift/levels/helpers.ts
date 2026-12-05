/**
 * The Far Rift's shortcut for writing waves, so each one fits on a line.
 *
 * Reading a wave:
 *   w(10, 'blip', 5, 'v', 'glitch', 200, { mirror: true })
 *   = at 10 seconds, 5 Blips in a V shape, glitch-skipping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * 'blip' becomes 'far-rift-blip'. Borrow another world's robot with
 * its whole id, like 'neon-bazaar-courier'. (More about waves in src/data/worlds/waves.ts.)
 *
 * The Far Rift is only played in Supernova, so every wave here is a Supernova
 * wave: no need to mark any of them `supernovaOnly`.
 */
import { MID, waveMaker } from '../../waves';
import { setPieceMaker } from '../../../setPieces';
import { groundMaker } from '../../ground';

export { MID };

export const w = waveMaker('far-rift');

/** Set pieces: whole situations, like sp.crossfire(30, 'drone', 4). See src/data/setPieces.ts. */
export const sp = setPieceMaker('far-rift');

/** Ground targets: g(20, 'junk-heap', 150) puts one on the ground. See src/data/worlds/ground.ts. */
export const g = groundMaker('far-rift');

/** Where Rabbit Ears tanks crawl: along the crystal floor, a little left and right of the middle. */
export const FLOOR_LEFT = 290;
