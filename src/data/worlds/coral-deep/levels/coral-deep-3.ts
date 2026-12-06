/**
 * CORAL DEEP 3: Shipwreck Shoals. Old sunken ships, barrels and treasure
 * chests on the sandy bottom (Null's helpers have stacked them all neatly).
 * Octo-Mop waits at the end: its whirlpool pulls you in, then it rinses you out!
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, g, sp, w } from './helpers';

export const CORAL_DEEP_3: Level = {
  id: 'coral-deep-3',
  name: 'Shipwreck Shoals',
  world: 'coral-deep',
  lengthSecs: 160,
  checkpoints: [55, 110, 159],
  boss: 'coral-deep-octo-mop',
  scenery: 'coral-deep-wreck',
  music: 'shipwreck',
  intro: 'Sunken ships! I hope they kept the treasure dry.',
  clearLine: 'Octo-Mop got mopped! Who mops the mop now?',
  story: { before: 'coral-deep-3-before', after: 'coral-deep-3-after' },
  flyers: { enemies: ['coral-deep-buffer', 'coral-deep-rowbot', 'coral-deep-puffer'], every: [2.4, 4.0], quietNear: 2 },
  // Things on the sea floor, among the wrecks
  ground: [
    g(6, 'wreck-heap', 590),
    g(20, 'reef-turret', 200),
    g(36, 'wreck-heap', 580),
    g(50, 'reef-turret', 580),
    g(88, 'reef-dome', 200),
    g(108, 'wreck-heap', 580),
    g(128, 'reef-turret', 580),
    g(146, 'wreck-heap', 200),
  ],
  carriers: [{ at: 46, enemy: 'buffer', boost: 'zoom-juice' }, { at: 124, enemy: 'crab', boost: 'shimmer-shell' }],
  waves: [
    // --- Over the first wrecks ---
    w(2, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    w(6, 'buffer', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'jelly', 2, 'line', 'pulse', MID, { spacing: 280 }),
    w(15, 'sub', 1, 'single', 'ground', 115, { mirror: true }),
    w(18, 'puffer', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(22, 'buffer', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(27, 'crab', 1, 'single', 'hover', 220, { mirror: true }),
    w(28, 'buffer', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(33, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 72 }),
    w(38, 'sub', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(42, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(46, 'buffer', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(51, 'puffer', 1, 'single', 'sway', 200, { mirror: true }),

    // --- Checkpoint 1 (55 s): the big galleon ---
    ...sp.escort(57, 'crab', 'buffer', { guards: 10 }), // SET PIECE: a Crab Claw inside a big ring of Buffer Fish
    w(63, 'sub', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(64, 'jelly', 1, 'single', 'pulse', 230, { mirror: true }),
    w(69, 'buffer', 6, 'pincer', 'sway', MID),
    ...sp.minefield(74, 'jelly', { rows: 2, every: 2.5 }), // SET PIECE: a field of Jelly Bots to weave through
    w(79, 'buffer', 5, 'v', 'dive', MID),
    w(80, 'sub', 1, 'single', 'ground', 110, { mirror: true }),
    w(85, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 72 }),
    w(90, 'crab', 1, 'single', 'hover', 200, { mirror: true }),
    w(91, 'buffer', 5, 'v', 'sway', MID),
    w(97, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(104, 'buffer', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (110 s): the treasure piles ---
    w(112, 'buffer', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(116, 'puffer', 1, 'single', 'straight', MID),
    w(117, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 75 }),
    w(122, 'sub', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(124, 'crab', 1, 'single', 'hover', MID),
    w(130, 'jelly', 2, 'line', 'pulse', 200, { mirror: true, spacing: 140 }),
    w(135, 'buffer', 6, 'box', 'sway', MID, { spacing: 110 }),
    ...sp.bombingRun(140, 'rowbot', 6, { every: 0.7 }), // SET PIECE: Row-Bots drop in one by one, left to right
    w(143, 'puffer', 1, 'single', 'sway', 220, { mirror: true }),
    w(148, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 72 }),

    // --- 160 s: Octo-Mop (checkpoint just before it) ---
  ],
};
