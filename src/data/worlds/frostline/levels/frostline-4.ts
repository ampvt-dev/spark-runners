/**
 * FROSTLINE 4: The Ice Fortress. A short dash past the fortress guards,
 * then the world's boss: the Cryo Sentinel.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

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
  // Things on the ground, out toward the edges
  ground: [
    g(5, 'ice-heap', 580),
    g(16, 'ice-turret', 200),
    g(30, 'ice-heap', 190),
    g(50, 'snow-fort', 580),
    g(64, 'ice-turret', 200),
    g(75, 'ice-heap', 590),
  ],
  carriers: [{ at: 29, enemy: 'flurry', boost: 'zoom-juice' }, { at: 77, enemy: 'icebreaker', boost: 'full-blast' }],
  waves: [
    // --- The outer wall ---
    w(2, 'flurry', 6, 'v', 'sway', MID),
    w(6, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'plow', 1, 'single', 'ground', 110, { mirror: true }),
    w(13, 'flurry', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'mine', 2, 'line', 'straight', MID, { spacing: 280 }),
    ...sp.escort(22, 'icebreaker', 'flurry', { guards: 8 }), // SET PIECE: an Icebreaker inside a ring of Flurries
    w(29, 'flurry', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(34, 'plow', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(37, 'skater', 3, 'v', 'zigzag', 190, { mirror: true }),
    w(41, 'mine', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (45 s): inside the fortress ---
    ...sp.crossfire(47, 'skater', 4), // SET PIECE: skaters criss-cross the screen
    w(52, 'icebreaker', 1, 'single', 'hover', 210, { mirror: true }),
    w(54, 'flurry', 6, 'pincer', 'sway', MID),
    w(59, 'mine', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'flurry', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(66, 'plow', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(67, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    ...sp.wall(73, 'flurry', 270), // SET PIECE: a wall of Flurries with one gap
    w(77, 'icebreaker', 1, 'single', 'hover', MID),
    w(79, 'skater', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: the Cryo Sentinel (checkpoint just before it) ---
  ],
};
