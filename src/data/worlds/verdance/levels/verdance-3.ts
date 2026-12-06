/**
 * VERDANCE 3: The Hedge Maze. Null's robots have trimmed this whole part of
 * the jungle into rows of neat cube hedges and stripy lawns. So tidy. So
 * wrong. Cube Bots everywhere, and Big Snip waiting at the end.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const VERDANCE_3: Level = {
  id: 'verdance-3',
  name: 'The Hedge Maze',
  world: 'verdance',
  lengthSecs: 160,
  checkpoints: [55, 110, 159],
  boss: 'verdance-big-snip',
  scenery: 'verdance-maze',
  music: 'hedge-maze',
  intro: 'A hedge maze. Lucky for us, we can fly over it.',
  clearLine: 'Big Snip got snipped! Snip snap, now it is scrap!',
  story: { before: 'verdance-3-before', after: 'verdance-3-after' },
  flyers: { enemies: ['verdance-snipper', 'verdance-blower', 'verdance-cube'], every: [2.8, 4.5], quietNear: 2 },
  // Things on the ground, out toward the edges
  ground: [
    g(6, 'clippings-heap', 200),
    g(30, 'stump-cannon', 580),
    g(48, 'clippings-heap', 200),
    g(66, 'hedge-bunker', 200),
    g(96, 'stump-cannon', 580),
    g(118, 'clippings-heap', 200),
    g(138, 'stump-cannon', 590),
  ],
  carriers: [{ at: 47, enemy: 'snipper', boost: 'zoom-juice' }, { at: 124, enemy: 'trimmer', boost: 'shimmer-shell' }],
  waves: [
    // --- Rows and rows of cubes ---
    w(2, 'blower', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'snipper', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'cube', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(15, 'snipper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(19, 'mower', 1, 'single', 'ground', 115, { mirror: true }),
    ...sp.crossfire(22, 'blower', 3), // SET PIECE: Leaf Blowers criss-cross the screen
    w(27, 'trimmer', 1, 'single', 'hover', 220, { mirror: true }),
    w(28, 'snipper', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(34, 'cube', 3, 'line', 'sway', MID, { spacing: 230 }),
    w(38, 'mower', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(42, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(47, 'snipper', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(51, 'cube', 1, 'single', 'sway', 200, { mirror: true }),

    // --- Checkpoint 1 (55 s): the middle of the maze ---
    ...sp.escort(58, 'trimmer', 'snipper'), // SET PIECE: a Hedge Trimmer inside a ring of Snippers
    w(64, 'mower', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(65, 'blower', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(70, 'snipper', 6, 'pincer', 'sway', MID),
    w(75, 'cube', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(80, 'snipper', 5, 'v', 'dive', MID),
    w(81, 'mower', 1, 'single', 'ground', 110, { mirror: true }),
    w(86, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(91, 'trimmer', 1, 'single', 'hover', 200, { mirror: true }),
    w(92, 'snipper', 5, 'v', 'sway', MID),
    w(98, 'cube', 2, 'line', 'sway', MID, { spacing: 300 }),
    ...sp.bombingRun(102, 'blower', 7, { from: 'right', every: 0.6 }), // SET PIECE: Leaf Blowers drop in one by one, right to left
    w(104, 'blower', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (110 s): the last hedges ---
    w(112, 'snipper', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(116, 'cube', 1, 'single', 'straight', MID),
    w(117, 'blower', 3, 'v', 'zigzag', 200, { mirror: true }),
    w(122, 'mower', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(124, 'trimmer', 1, 'single', 'hover', MID),
    w(130, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(135, 'cube', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(140, 'snipper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(143, 'cube', 1, 'single', 'sway', 220, { mirror: true }),
    w(148, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),

    // --- 160 s: Big Snip (checkpoint just before it) ---
  ],
};
