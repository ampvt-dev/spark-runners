/**
 * SECRET LEVEL: the Pearl Grotto. A shimmering cave under the kelp, where
 * Null's helpers sorted all the shiny scrap into very neat piles.
 *
 * Opens when you scrap all three Periscope Peekers in Kelp Forest.
 * Like the Junk Vault and the Crystal Cave it's a short treasure run: double
 * scrap until you clear it (scrapBonus). Rustfall's Glint Drones went diving
 * for pearls, so there's lots of shiny scrap to chase.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const CORAL_DEEP_GROTTO: Level = {
  id: 'coral-deep-grotto',
  name: 'Pearl Grotto',
  world: 'coral-deep',
  lengthSecs: 80,
  checkpoints: [],
  scenery: 'coral-deep-grotto',
  music: 'kelp-forest',
  intro: 'A secret grotto full of shiny scrap! Grab it all!',
  clearLine: "What a haul! I'd call that a pearl-fect dive.",
  story: { before: 'coral-deep-grotto-before', after: 'coral-deep-grotto-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'coral-deep-buffer'], every: [2, 3.5], quietNear: 1 },
  waves: [
    w(2, 'buffer', 5, 'v', 'sway', MID),
    w(6, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(11, 'jelly', 2, 'line', 'pulse', MID, { spacing: 260 }),
    w(16, 'puffer', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(21, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(27, 'buffer', 8, 'circle', 'sway', MID, { spacing: 75 }),
    w(33, 'crab', 1, 'single', 'hover', MID),
    w(39, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(45, 'jelly', 2, 'line', 'pulse', 200, { mirror: true, spacing: 140 }),
    w(51, 'puffer', 1, 'single', 'sway', 220, { mirror: true }),
    w(56, 'rustfall-glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    w(62, 'buffer', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(68, 'rustfall-glint', 4, 'column', 'zigzag', 140, { mirror: true, spacing: 90 }),
  ],
};
