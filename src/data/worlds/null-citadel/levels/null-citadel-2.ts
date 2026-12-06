/**
 * NULL CITADEL 2: Conveyor Works. The station's sorting floor: conveyor
 * belts full of boxes run along both edges, robot arms stamp and stack,
 * and big brass cogs turn. Belt Crawlers ride the belts in neat conga
 * lines, so this level is all about watching the sides.
 */
import type { Level } from '../../../types';
import { CARPET_LEFT, MID, OFF_LEFT, g, sp, w } from './helpers';

export const NULL_CITADEL_2: Level = {
  id: 'null-citadel-2',
  name: 'Conveyor Works',
  world: 'null-citadel',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'null-citadel-conveyor',
  music: 'conveyor-works',
  intro: 'Conveyor belts everywhere! Keep an eye on both sides.',
  clearLine: 'The belts are jammed! Every box is off to lunch.',
  story: { before: 'null-citadel-2-before', after: 'null-citadel-2-after' },
  flyers: { enemies: ['null-citadel-stapler', 'null-citadel-tidy'], every: [2.8, 4.6], quietNear: 2 },
  announcements: [
    { at: 6, text: 'CONVEYOR WORKS: EVERYTHING IN ITS BOX. EVERY BOX IN A ROW.' },
    { at: 50, text: 'TODAY WE SORTED NINE MILLION BOLTS. AND ONE SURPRISED CAT.' },
    { at: 110, text: 'PLEASE DO NOT RIDE THE CONVEYOR BELTS. THAT MEANS YOU, DROID.' },
    { at: 165, text: 'A BOX HAS GONE MISSING. IT WAS LABELLED: BOX.' },
  ],
  // Things on the sorting floor, neatly off the carpet
  ground: [
    g(8, 'cog-heap', 590),
    g(22, 'stamp-turret', 200),
    g(40, 'cog-heap', 580),
    g(58, 'pillbox', 200),
    g(88, 'stamp-turret', 580),
    g(110, 'cog-heap', 200),
    g(130, 'stamp-turret', 580),
    g(156, 'cog-heap', 200),
  ],
  carriers: [{ at: 35, enemy: 'tidy', boost: 'shimmer-shell' }, { at: 104, enemy: 'alarm', boost: 'full-blast' }],
  waves: [
    // --- Onto the sorting floor: crawlers ride in from both sides ---
    w(2, 'tidy', 5, 'v', 'sway', MID),
    w(5, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 75 }),
    w(10, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(14, 'cog', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(18, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(19, 'tidy', 4, 'column', 'sway', 160, { mirror: true, spacing: 90 }),
    w(24, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 180, mirror: true, spacing: 75 }),
    w(29, 'alarm', 1, 'single', 'tick', MID),
    w(30, 'stapler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(35, 'tidy', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(40, 'cog', 1, 'single', 'sway', 220, { mirror: true }),
    w(44, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 75 }),
    w(45, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(50, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(55, 'alarm', 1, 'single', 'tick', MID),

    // --- Checkpoint 1 (60 s): the robot arms' stacking room ---
    ...sp.conveyor(62, 'tidy', 3, { every: 0.8 }), // SET PIECE: Tidy-Bots ride the conveyor in pairs, then it splits
    w(63, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 75 }),
    w(68, 'cog', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(72, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    ...sp.crossfire(73, 'stapler', 3), // SET PIECE: Staplers criss-cross the screen
    w(78, 'alarm', 1, 'single', 'tick', MID),
    w(79, 'tidy', 3, 'v', 'sway', 170, { mirror: true }),
    w(84, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 75 }),
    w(89, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(94, 'tidy', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(98, 'cog', 1, 'single', 'sway', 200, { mirror: true }),
    w(99, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(104, 'alarm', 1, 'single', 'tick', MID),
    w(109, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    ...sp.wall(114, 'tidy', 500, { places: 7 }), // SET PIECE: a neat wall of Tidy-Bots with one gap

    // --- Checkpoint 2 (120 s): the big sorting machine, cogs turning everywhere ---
    w(122, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(126, 'cog', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(127, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 75 }),
    w(132, 'alarm', 1, 'single', 'tick', MID),
    w(133, 'tidy', 4, 'column', 'sway', 150, { mirror: true, spacing: 90 }),
    w(138, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(139, 'stapler', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(145, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 170, mirror: true, spacing: 75 }),
    w(150, 'alarm', 1, 'single', 'tick', MID),
    w(151, 'tidy', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(156, 'cog', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(161, 'stapler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(166, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 75 }),
    w(171, 'tidy', 6, 'box', 'sway', MID, { spacing: 110 }),
  ],
};
