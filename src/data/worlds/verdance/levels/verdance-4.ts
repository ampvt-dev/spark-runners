/**
 * VERDANCE 4: The Cube Factory. Null's factory, where whole trees go in one
 * end and neat cubes come out the other on conveyor belts. A short dash past
 * the guards, then the world's boss: the Logger Walker.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const VERDANCE_4: Level = {
  id: 'verdance-4',
  name: 'The Cube Factory',
  world: 'verdance',
  lengthSecs: 90,
  checkpoints: [45, 89],
  boss: 'verdance-logger-walker',
  scenery: 'verdance-factory',
  music: 'cube-factory',
  intro: 'The Cube Factory. Trees in, cubes out. Not on our watch!',
  clearLine: 'The Walker is scrap! Verdance can grow wild again!',
  story: { before: 'verdance-4-before', after: 'verdance-4-after' },
  flyers: { enemies: ['verdance-blower', 'verdance-snipper'], every: [2.8, 4.5], quietNear: 2 },
  // Things on the ground, out toward the edges
  ground: [
    g(5, 'clippings-heap', 590),
    g(16, 'stump-cannon', 200),
    g(30, 'clippings-heap', 580),
    g(50, 'hedge-bunker', 200),
    g(62, 'stump-cannon', 580),
    g(74, 'clippings-heap', 200),
  ],
  carriers: [{ at: 29, enemy: 'snipper', boost: 'zoom-juice' }, { at: 77, enemy: 'trimmer', boost: 'full-blast' }],
  waves: [
    // --- The loading yard ---
    w(2, 'snipper', 6, 'v', 'sway', MID),
    w(6, 'blower', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'mower', 1, 'single', 'ground', 110, { mirror: true }),
    w(13, 'snipper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'cube', 2, 'line', 'straight', MID, { spacing: 280 }),
    ...sp.escort(22, 'trimmer', 'snipper', { guards: 8 }), // SET PIECE: a Hedge Trimmer inside a ring of Snippers
    w(29, 'snipper', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(34, 'mower', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(37, 'blower', 3, 'v', 'zigzag', 190, { mirror: true }),
    w(41, 'cube', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (45 s): on the conveyor belts ---
    ...sp.crossfire(47, 'blower', 4), // SET PIECE: Leaf Blowers criss-cross the screen
    w(52, 'trimmer', 1, 'single', 'hover', 210, { mirror: true }),
    w(54, 'snipper', 6, 'pincer', 'sway', MID),
    w(59, 'cube', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'snipper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(66, 'mower', 2, 'line', 'ground', MID, { spacing: 300 }),
    ...sp.rush(67, 'blower', 5), // SET PIECE: Leaf Blowers rush up from behind you!
    w(73, 'snipper', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(77, 'trimmer', 1, 'single', 'hover', MID),
    w(79, 'blower', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: the Logger Walker (checkpoint just before it) ---
  ],
};
