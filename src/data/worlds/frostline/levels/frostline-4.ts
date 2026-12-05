/**
 * FROSTLINE 4: The Ice Fortress. A short dash past the fortress guards,
 * then the world's boss: the Cryo Sentinel.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const FROSTLINE_4: Level = {
  id: 'frostline-4',
  name: 'The Ice Fortress',
  world: 'frostline',
  lengthSecs: 90,
  checkpoints: [45, 89],
  boss: 'frostline-cryo-sentinel',
  scenery: 'frostline-fortress',
  music: 'ice-fortress',
  intro: "The Ice Fortress. Cold walls. Colder robots. Let's go!",
  clearLine: 'The Sentinel melted! Frostline is free! Pass the cocoa.',
  story: { before: 'frostline-4-before', after: 'frostline-4-after' },
  flyers: { enemies: ['frostline-skater', 'frostline-flurry'], every: [2.8, 4.5], quietNear: 2 },
  waves: [
    // --- The outer wall ---
    w(2, 'flurry', 6, 'v', 'sway', MID),
    w(6, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'plow', 1, 'single', 'ground', 110, { mirror: true }),
    w(13, 'flurry', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'mine', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(22, 'icebreaker', 1, 'single', 'hover', MID),
    w(23, 'skater', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(29, 'flurry', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(34, 'plow', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(37, 'skater', 3, 'v', 'zigzag', 190, { mirror: true }),
    w(41, 'mine', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (45 s): inside the fortress ---
    w(47, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(52, 'icebreaker', 1, 'single', 'hover', 210, { mirror: true }),
    w(54, 'flurry', 6, 'pincer', 'sway', MID),
    w(59, 'mine', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'flurry', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(66, 'plow', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(67, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(73, 'flurry', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(77, 'icebreaker', 1, 'single', 'hover', MID),
    w(79, 'skater', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: the Cryo Sentinel (checkpoint just before it) ---
  ],
};
