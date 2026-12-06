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
import { MID, g, sp, w } from './helpers';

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
  // Things on the ground: lots of Frozen Junk to blast for double scrap
  ground: [
    g(4, 'ice-heap', 180),
    g(14, 'ice-heap', 600),
    g(24, 'snow-fort', 190),
    g(38, 'ice-heap', 590),
    g(48, 'ice-turret', 190),
    g(58, 'ice-heap', 600),
  ],
  carriers: [{ at: 16, enemy: 'icebreaker', boost: 'full-blast' }, { at: 29, enemy: 'skater', boost: 'zoom-juice' }],
  waves: [
    w(2, 'skater', 5, 'v', 'swoop', MID),
    w(6, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    ...sp.conveyor(11, 'flurry', 3), // SET PIECE: Flurries roll down the middle in pairs, then split
    w(16, 'icebreaker', 1, 'single', 'hover', 200, { mirror: true }),
    w(23, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    ...sp.minefield(35, 'mine', { rows: 2, every: 2.5 }), // SET PIECE: a little field of Frost Mines
    w(41, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(53, 'icebreaker', 1, 'single', 'hover', MID),
    w(58, 'rustfall-glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    ...sp.crossfire(64, 'skater', 4), // SET PIECE: skaters criss-cross the screen
    w(70, 'rustfall-glint', 4, 'column', 'zigzag', 140, { mirror: true, spacing: 90 }),
  ],
};
