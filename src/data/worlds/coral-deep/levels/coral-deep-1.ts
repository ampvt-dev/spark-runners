/**
 * CORAL DEEP 1: Glow Reef. Splashdown on the ocean planet: skimming low over
 * glowing orange, purple, teal and yellow reefs. Every Coral Deep robot says
 * hello, and the first Puffer Bot comes alone, so you can learn its trick.
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, w } from './helpers';

export const CORAL_DEEP_1: Level = {
  id: 'coral-deep-1',
  name: 'Glow Reef',
  world: 'coral-deep',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'coral-deep-reef',
  music: 'coral-deep',
  intro: 'Coral Deep! Hold your breath. Oh wait, I never breathe.',
  clearLine: 'Reef cleared! Those Buffer Fish got buffed out.',
  story: { before: 'coral-deep-1-before', after: 'coral-deep-1-after' },
  // Not a secret: just a tip from the droid (Cadets only) when the first Puffer Bot arrives
  tagHints: { 'puffer-hint': "A Puffer Bot! It pops when scrapped. Shoot from far!" },
  flyers: { enemies: ['coral-deep-buffer', 'coral-deep-rowbot'], every: [2.8, 4.8], quietNear: 2 },
  waves: [
    // --- Splashdown: Buffer Fish learn to swim in formation ---
    w(2, 'buffer', 3, 'line', 'sway', MID, { spacing: 120 }),
    w(6, 'buffer', 5, 'v', 'sway', MID),
    w(10, 'rowbot', 5, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 80 }),
    w(16, 'buffer', 4, 'column', 'sway', 200, { mirror: true, spacing: 90 }),
    w(21, 'puffer', 1, 'single', 'sway', MID, { tag: 'puffer-hint' }),
    w(25, 'sub', 1, 'single', 'ground', 115, { mirror: true }),
    w(29, 'buffer', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(34, 'jelly', 2, 'line', 'pulse', MID, { spacing: 300 }),
    w(38, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 120, spacing: 75 }),
    w(42, 'buffer', 6, 'box', 'sway', MID, { spacing: 105 }),
    w(47, 'crab', 1, 'single', 'hover', MID),
    w(48, 'buffer', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),
    w(53, 'puffer', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(57, 'rowbot', 5, 'line', 'cross', OFF_LEFT, { y: 200, mirror: true, spacing: 80 }),

    // --- Checkpoint 1 (60 s): over the big reef ---
    w(62, 'sub', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(66, 'buffer', 7, 'v', 'sway', MID),
    w(71, 'jelly', 1, 'single', 'pulse', 220, { mirror: true }),
    w(75, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 75 }),
    w(81, 'puffer', 1, 'single', 'sway', 230, { mirror: true }),
    w(85, 'buffer', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(91, 'crab', 1, 'single', 'hover', 230, { mirror: true }),
    w(98, 'buffer', 5, 'v', 'dive', MID),
    w(102, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(107, 'sub', 2, 'column', 'ground', 115, { mirror: true, spacing: 200 }),
    w(112, 'buffer', 8, 'circle', 'sway', MID, { spacing: 75 }),
    w(117, 'puffer', 2, 'line', 'sway', MID, { spacing: 320 }),

    // --- Checkpoint 2 (120 s): the bright heart of the reef ---
    w(122, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 72 }),
    w(127, 'buffer', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(128, 'puffer', 1, 'single', 'straight', MID),
    w(133, 'crab', 1, 'single', 'hover', MID),
    w(134, 'sub', 1, 'single', 'ground', 110, { mirror: true }),
    w(141, 'jelly', 2, 'line', 'pulse', 200, { mirror: true, spacing: 140 }),
    w(146, 'buffer', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(151, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 75 }),
    w(157, 'buffer', 7, 'v', 'dive', MID),
    w(158, 'puffer', 1, 'single', 'sway', 170, { mirror: true }),
    w(164, 'crab', 1, 'single', 'hover', 200, { mirror: true }),
    w(171, 'buffer', 6, 'arc', 'sway', MID, { spacing: 90 }),
  ],
};
