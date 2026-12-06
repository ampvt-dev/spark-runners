/**
 * FROSTLINE 3: Whiteout. A howling snowstorm full of robots, and the
 * Blizzard Blower waiting at the end. Its wind pushes you away!
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const FROSTLINE_3: Level = {
  id: 'frostline-3',
  name: 'Whiteout',
  world: 'frostline',
  lengthSecs: 160,
  checkpoints: [55, 110, 159],
  boss: 'frostline-blizzard-blower',
  scenery: 'frostline-storm',
  music: 'blizzard',
  intro: "A whiteout! I can't see a thing. Is this thing on?",
  clearLine: 'The Blower got blown away. Ha! I made a joke.',
  story: { before: 'frostline-3-before', after: 'frostline-3-after' },
  flyers: { enemies: ['frostline-flurry', 'frostline-skater', 'frostline-mine'], every: [2.8, 4.5], quietNear: 2 },
  // Things on the ground, out toward the edges
  ground: [
    g(8, 'ice-heap', 590),
    g(30, 'ice-turret', 200),
    g(50, 'ice-heap', 580),
    g(92, 'snow-fort', 580),
    g(118, 'ice-turret', 590),
    g(138, 'ice-heap', 200),
  ],
  carriers: [{ at: 47, enemy: 'flurry', boost: 'zoom-juice' }, { at: 124, enemy: 'icebreaker', boost: 'shimmer-shell' }],
  waves: [
    // --- The storm rolls in ---
    w(2, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'flurry', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'flurry', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(15, 'mine', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(19, 'plow', 1, 'single', 'ground', 115, { mirror: true }),
    ...sp.crossfire(22, 'skater', 3), // SET PIECE: skaters criss-cross the screen
    w(27, 'icebreaker', 1, 'single', 'hover', 220, { mirror: true }),
    w(28, 'flurry', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(34, 'flurry', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(38, 'plow', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(42, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(47, 'flurry', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(51, 'mine', 1, 'single', 'sway', 200, { mirror: true }),

    // --- Checkpoint 1 (55 s): the eye of the storm ---
    w(58, 'icebreaker', 1, 'single', 'hover', MID),
    w(59, 'skater', 3, 'v', 'zigzag', 160, { mirror: true }),
    w(64, 'plow', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(65, 'skater', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(70, 'flurry', 6, 'pincer', 'sway', MID),
    ...sp.minefield(75, 'mine', { rows: 3, every: 2.5 }), // SET PIECE: a field of Frost Mines in the storm
    w(81, 'plow', 1, 'single', 'ground', 110, { mirror: true }),
    w(86, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(91, 'icebreaker', 1, 'single', 'hover', 200, { mirror: true }),
    w(92, 'flurry', 5, 'v', 'sway', MID),
    ...sp.bombingRun(98, 'skater', 7, { every: 0.6 }), // SET PIECE: skaters drop in one by one, left to right
    w(104, 'skater', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (110 s): the storm's last gust ---
    w(112, 'flurry', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(116, 'mine', 1, 'single', 'straight', MID),
    w(117, 'skater', 3, 'v', 'zigzag', 200, { mirror: true }),
    w(122, 'plow', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(124, 'icebreaker', 1, 'single', 'hover', MID),
    w(130, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(135, 'flurry', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(140, 'flurry', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(143, 'mine', 1, 'single', 'sway', 220, { mirror: true }),
    w(148, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),

    // --- 160 s: the Blizzard Blower (checkpoint just before it) ---
  ],
};
