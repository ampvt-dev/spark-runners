/**
 * VERDANCE 1: Canopy Run. Skimming over a jungle of giant leaves, with a dark
 * river winding down the middle. Here and there a tree has been trimmed into
 * a cube... Every Verdance robot says hello, and you meet your first Cube Bot.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const VERDANCE_1: Level = {
  id: 'verdance-1',
  name: 'Canopy Run',
  world: 'verdance',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'verdance-canopy',
  music: 'verdance',
  intro: 'Verdance! Warm, green and only a little bit square.',
  clearLine: 'Canopy cleared! That was un-be-leaf-able!',
  story: { before: 'verdance-1-before', after: 'verdance-1-after' },
  // The first Cube Bot gets a droid tip for Cadets (it isn't a secret, just a heads-up)
  tagHints: { 'first-cube': 'A Cube Bot! Scrap it and it pops into little cubes!' },
  flyers: { enemies: ['verdance-snipper', 'verdance-blower'], every: [3, 5.2], quietNear: 2 },
  // Things on the ground: Clippings Heaps, Stump Cannons and a Hedge Bunker, out toward the edges
  ground: [
    g(8, 'clippings-heap', 590),
    g(28, 'stump-cannon', 200),
    g(44, 'clippings-heap', 580),
    g(74, 'hedge-bunker', 590),
    g(100, 'clippings-heap', 200),
    g(126, 'stump-cannon', 580),
    g(152, 'clippings-heap', 200),
  ],
  carriers: [{ at: 36, enemy: 'snipper', boost: 'zoom-juice' }, { at: 134, enemy: 'trimmer', boost: 'full-blast' }],
  waves: [
    // --- Over the canopy: Snippers learn to fly in formation ---
    w(2, 'snipper', 3, 'line', 'sway', MID, { spacing: 120 }),
    w(6, 'snipper', 5, 'v', 'sway', MID),
    w(11, 'blower', 4, 'v', 'swoop', 200, { mirror: true }),
    w(16, 'snipper', 3, 'column', 'sway', 190, { mirror: true, spacing: 100 }),
    w(21, 'mower', 1, 'single', 'ground', 120, { mirror: true }),
    w(26, 'cube', 1, 'single', 'straight', MID, { tag: 'first-cube' }),
    w(31, 'blower', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(36, 'snipper', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(41, 'blower', 3, 'v', 'swoop', 150, { mirror: true }),
    w(46, 'trimmer', 1, 'single', 'hover', MID),
    w(47, 'snipper', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),
    w(52, 'cube', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(56, 'snipper', 5, 'v', 'dive', MID),

    // --- Checkpoint 1 (60 s): down by the river ---
    w(62, 'mower', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    ...sp.crossfire(66, 'blower', 3), // SET PIECE: Leaf Blowers criss-cross the screen
    w(72, 'cube', 1, 'single', 'sway', 230, { mirror: true }),
    w(77, 'snipper', 5, 'v', 'sway', MID),
    w(78, 'blower', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.snipers(85, 'trimmer', 'blower'), // SET PIECE: Hedge Trimmers park at both edges while Leaf Blowers swoop
    w(99, 'blower', 5, 'v', 'swoop', 200, { mirror: true }),
    w(105, 'mower', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(110, 'snipper', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(115, 'cube', 2, 'line', 'straight', MID, { spacing: 320 }),

    // --- Checkpoint 2 (120 s): the big finish ---
    w(122, 'snipper', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(123, 'cube', 1, 'single', 'straight', MID),
    w(128, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(134, 'trimmer', 1, 'single', 'hover', MID),
    w(135, 'mower', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.wall(141, 'snipper', 260, { places: 9 }), // SET PIECE: a wall of Snippers with one gap
    w(145, 'cube', 1, 'single', 'sway', 170, { mirror: true }),
    w(150, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(157, 'snipper', 7, 'v', 'sway', MID),
    w(158, 'blower', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(164, 'trimmer', 1, 'single', 'hover', 200, { mirror: true }),
    w(171, 'snipper', 6, 'arc', 'sway', MID, { spacing: 90 }),
  ],
};
