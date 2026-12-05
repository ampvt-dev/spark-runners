/**
 * SECRET LEVEL: the Crystal Cave. A glittering cave under Frozen Lake,
 * hidden behind Null's radio jammers.
 *
 * Opens when you scrap all four Signal Jammers on Frozen Lake.
 * Like Rustfall's Junk Vault it's a short treasure run: double scrap until
 * you clear it (scrapBonus). Glint Drones from Rustfall have moved in for
 * the winter, so there's lots of shiny scrap to chase.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const FROSTLINE_CAVE: Level = {
  id: 'frostline-cave',
  name: 'Crystal Cave',
  world: 'frostline',
  lengthSecs: 80,
  checkpoints: [],
  scenery: 'frostline-cave',
  music: 'frost-lake',
  intro: 'A secret ice cave, full of shiny scrap! Grab it all!',
  clearLine: "Cool treasure! Get it? Cool? Because it's ice.",
  story: { before: 'frostline-cave-before', after: 'frostline-cave-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'frostline-skater'], every: [2, 3.5], quietNear: 1 },
  waves: [
    w(2, 'skater', 5, 'v', 'swoop', MID),
    w(6, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(11, 'flurry', 6, 'circle', 'sway', MID, { spacing: 70 }),
    w(16, 'icebreaker', 1, 'single', 'hover', 200, { mirror: true }),
    w(23, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(35, 'mine', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(41, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(47, 'flurry', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(53, 'icebreaker', 1, 'single', 'hover', MID),
    w(58, 'rustfall-glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    w(64, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(70, 'rustfall-glint', 4, 'column', 'zigzag', 140, { mirror: true, spacing: 90 }),
  ],
};
