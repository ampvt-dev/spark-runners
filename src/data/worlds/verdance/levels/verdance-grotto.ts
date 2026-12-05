/**
 * SECRET LEVEL: Glowcap Grotto. A cave of glowing mushrooms hidden behind
 * the big waterfall, where the Seed Snatchers stashed Null's stolen scrap.
 *
 * Opens when you scrap all three Seed Snatchers in Waterfall Gorge.
 * Like Rustfall's Junk Vault and Frostline's Crystal Cave, it's a short
 * treasure run: double scrap until you clear it (scrapBonus). Glint Drones
 * from Rustfall followed the shiny seeds in here, so there's lots to chase.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const VERDANCE_GROTTO: Level = {
  id: 'verdance-grotto',
  name: 'Glowcap Grotto',
  world: 'verdance',
  lengthSecs: 80,
  checkpoints: [],
  scenery: 'verdance-grotto',
  music: 'falls',
  intro: 'A secret mushroom cave! It glows like a nightlight!',
  clearLine: 'What a haul! This cave was mush-room for treasure!',
  story: { before: 'verdance-grotto-before', after: 'verdance-grotto-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'verdance-blower'], every: [2, 3.5], quietNear: 1 },
  waves: [
    w(2, 'blower', 5, 'v', 'swoop', MID),
    w(6, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(11, 'cube', 2, 'line', 'sway', MID, { spacing: 280 }),
    w(16, 'trimmer', 1, 'single', 'hover', 200, { mirror: true }),
    w(23, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(35, 'snipper', 6, 'circle', 'sway', MID, { spacing: 70 }),
    w(41, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(47, 'cube', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(53, 'trimmer', 1, 'single', 'hover', MID),
    w(58, 'rustfall-glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    w(64, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(70, 'rustfall-glint', 4, 'column', 'zigzag', 140, { mirror: true, spacing: 90 }),
  ],
};
