/**
 * FROSTLINE 1: Crackle Plains. Touchdown on the ice moon: snowfields split by
 * long canyon cracks. Every Frostline robot says hello, gently at first.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const FROSTLINE_1: Level = {
  id: 'frostline-1',
  name: 'Crackle Plains',
  world: 'frostline',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'frostline-cracks',
  music: 'frostline',
  intro: 'Frostline! Brr. My circuits are shivering already.',
  clearLine: 'We did it! Can we go somewhere warm now?',
  story: { before: 'frostline-1-before', after: 'frostline-1-after' },
  flyers: { enemies: ['frostline-flurry', 'frostline-skater'], every: [3.2, 5.5], quietNear: 2 },
  // Things on the ground: Frozen Junk, Icicle Turrets and a Snow Fort, out toward the edges
  ground: [
    g(9, 'ice-heap', 590),
    g(30, 'ice-turret', 200),
    g(47, 'ice-heap', 570),
    g(70, 'snow-fort', 590),
    g(98, 'ice-heap', 600),
    g(128, 'ice-turret', 190),
    g(150, 'ice-heap', 580),
  ],
  carriers: [{ at: 39, enemy: 'flurry', boost: 'zoom-juice' }, { at: 135, enemy: 'icebreaker', boost: 'full-blast' }],
  waves: [
    // --- Touchdown: Flurries learn to fly in formation ---
    w(2, 'flurry', 3, 'line', 'sway', MID, { spacing: 120 }),
    w(7, 'flurry', 5, 'v', 'sway', MID),
    w(12, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(18, 'flurry', 3, 'column', 'sway', 200, { mirror: true, spacing: 100 }),
    w(23, 'plow', 1, 'single', 'ground', 115, { mirror: true }),
    w(28, 'skater', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(34, 'mine', 1, 'single', 'straight', MID),
    w(39, 'flurry', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(45, 'skater', 3, 'v', 'swoop', 150, { mirror: true }),
    w(50, 'icebreaker', 1, 'single', 'hover', MID),
    w(51, 'flurry', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),
    w(56, 'mine', 2, 'line', 'straight', MID, { spacing: 300 }),

    // --- Checkpoint 1 (60 s): down into the cracks ---
    w(62, 'plow', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    ...sp.crossfire(67, 'skater', 3), // SET PIECE: skaters criss-cross the screen
    w(73, 'mine', 1, 'single', 'sway', 230, { mirror: true }),
    w(79, 'flurry', 5, 'v', 'sway', MID),
    w(80, 'skater', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.snipers(87, 'icebreaker', 'skater'), // SET PIECE: Icebreakers park at both edges while skaters swoop
    w(102, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(108, 'plow', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(113, 'flurry', 7, 'arc', 'sway', MID, { spacing: 85 }),
    ...sp.minefield(117, 'mine', { rows: 3, every: 2.5 }), // SET PIECE: a field of Frost Mines to weave through

    // --- Checkpoint 2 (120 s): the big finish ---
    w(128, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(135, 'icebreaker', 1, 'single', 'hover', MID),
    w(136, 'plow', 1, 'single', 'ground', 110, { mirror: true }),
    w(143, 'flurry', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(152, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(159, 'flurry', 7, 'v', 'sway', MID),
    w(160, 'skater', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(165, 'icebreaker', 1, 'single', 'hover', 200, { mirror: true }),
    w(171, 'flurry', 6, 'arc', 'sway', MID, { spacing: 90 }),
  ],
};
