/**
 * VERDANCE 4: The Cube Factory. Null's factory, where whole trees go in one
 * end and neat cubes come out the other on conveyor belts. A short dash past
 * the guards, then the world's boss: the Logger Walker.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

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
  waves: [
    // --- The loading yard ---
    w(2, 'snipper', 6, 'v', 'sway', MID),
    w(6, 'blower', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'mower', 1, 'single', 'ground', 110, { mirror: true }),
    w(13, 'snipper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'cube', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(22, 'trimmer', 1, 'single', 'hover', MID),
    w(23, 'blower', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(29, 'snipper', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(34, 'mower', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(37, 'blower', 3, 'v', 'zigzag', 190, { mirror: true }),
    w(41, 'cube', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (45 s): on the conveyor belts ---
    w(47, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(52, 'trimmer', 1, 'single', 'hover', 210, { mirror: true }),
    w(54, 'snipper', 6, 'pincer', 'sway', MID),
    w(59, 'cube', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'snipper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(66, 'mower', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(67, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(73, 'snipper', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(77, 'trimmer', 1, 'single', 'hover', MID),
    w(79, 'blower', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: the Logger Walker (checkpoint just before it) ---
  ],
};
