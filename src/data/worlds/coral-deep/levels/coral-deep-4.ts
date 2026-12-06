/**
 * CORAL DEEP 4: The Bubbling Vents. A deep trench where warm vents bubble
 * and glow. A short dash past Null's helpers, then the world's boss:
 * the Tide Dredger, vacuuming the sea floor.
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, g, sp, w } from './helpers';

export const CORAL_DEEP_4: Level = {
  id: 'coral-deep-4',
  name: 'The Bubbling Vents',
  world: 'coral-deep',
  lengthSecs: 90,
  checkpoints: [45, 89],
  boss: 'coral-deep-tide-dredger',
  scenery: 'coral-deep-vents',
  music: 'trench',
  intro: "The Bubbling Vents. It's like a giant hot tub. For robots.",
  clearLine: 'The Dredger is scrap! Coral Deep can be messy again!',
  story: { before: 'coral-deep-4-before', after: 'coral-deep-4-after' },
  flyers: { enemies: ['coral-deep-rowbot', 'coral-deep-buffer'], every: [2.4, 4.0], quietNear: 2 },
  // Things on the sea floor, out toward the edges
  ground: [
    g(4, 'wreck-heap', 590),
    g(16, 'reef-turret', 200),
    g(30, 'wreck-heap', 580),
    g(40, 'reef-dome', 580),
    g(58, 'reef-turret', 600),
    g(68, 'wreck-heap', 200),
  ],
  carriers: [{ at: 35, enemy: 'rowbot', boost: 'zoom-juice' }, { at: 75, enemy: 'crab', boost: 'full-blast' }],
  waves: [
    // --- Down into the trench ---
    w(2, 'buffer', 7, 'v', 'sway', MID),
    w(6, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    w(10, 'sub', 1, 'single', 'ground', 115, { mirror: true }),
    w(13, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(17, 'puffer', 2, 'line', 'sway', MID, { spacing: 300 }),
    ...sp.escort(21, 'crab', 'buffer', { guards: 8 }), // SET PIECE: a Crab Claw inside a ring of Buffer Fish
    ...sp.conveyor(28, 'buffer', 4), // SET PIECE: Buffer Fish roll down the middle in pairs, then split
    w(32, 'sub', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(35, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 72 }),
    w(40, 'puffer', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (45 s): the hottest vents ---
    w(47, 'jelly', 2, 'line', 'pulse', 200, { mirror: true, spacing: 140 }),
    w(51, 'crab', 1, 'single', 'hover', 210, { mirror: true }),
    w(53, 'buffer', 6, 'pincer', 'sway', MID),
    w(58, 'puffer', 3, 'line', 'sway', MID, { spacing: 230 }),
    w(59, 'buffer', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(64, 'sub', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(65, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 72 }),
    ...sp.ambush(71, 'rowbot', 4), // SET PIECE: Row-Bots jump out from both sides at once
    w(75, 'crab', 1, 'single', 'hover', MID),
    w(77, 'jelly', 1, 'single', 'pulse', 160, { mirror: true }),

    // --- 90 s: the Tide Dredger (checkpoint just before it) ---
  ],
};
