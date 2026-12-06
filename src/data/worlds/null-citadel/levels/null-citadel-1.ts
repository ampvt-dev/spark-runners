/**
 * NULL CITADEL 1: Polished Halls. Into Emperor Null's space station: shiny
 * checker floors, filing cabinets in perfect rows, a long violet carpet down
 * the middle. Every Citadel robot says hello, and the first Alarm Clock
 * comes alone, so you can learn its trick (its bells ring out circles of shots).
 */
import type { Level } from '../../../types';
import { CARPET_LEFT, MID, OFF_LEFT, g, sp, w } from './helpers';

export const NULL_CITADEL_1: Level = {
  id: 'null-citadel-1',
  name: 'Polished Halls',
  world: 'null-citadel',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'null-citadel-halls',
  music: 'null-citadel',
  intro: 'The floors are so shiny! I can see my own bolts.',
  clearLine: 'Halls cleared! Sorry about the scuff marks, Null.',
  story: { before: 'null-citadel-1-before', after: 'null-citadel-1-after' },
  // Not a secret: just a tip from the droid (Cadets only) when the first Alarm Clock arrives
  tagHints: { 'alarm-hint': 'An Alarm Clock! When it rings, slip between the shots!' },
  flyers: { enemies: ['null-citadel-tidy', 'null-citadel-stapler'], every: [3, 5], quietNear: 2 },
  // The Citadel's loudspeaker (shown at the top of the screen)
  announcements: [
    { at: 8, text: 'ATTENTION: A MESSY TAPE SHIP HAS ENTERED THE CITADEL.' },
    { at: 45, text: 'REMINDER: ALL ROBOTS MUST FLY IN STRAIGHT LINES.' },
    { at: 100, text: 'THESE FLOORS WERE POLISHED TODAY. PLEASE DO NOT SCUFF.' },
    { at: 160, text: 'LOST PROPERTY: ONE LONELY SOCK. IT HAS BEEN FOLDED.' },
  ],
  // Things on the floor: Cog Piles, Stamp Turrets and a Clockwork Pillbox, neatly off the carpet
  ground: [
    g(8, 'cog-heap', 590),
    g(26, 'stamp-turret', 200),
    g(44, 'cog-heap', 580),
    g(66, 'pillbox', 200),
    g(92, 'stamp-turret', 580),
    g(116, 'cog-heap', 200),
    g(138, 'stamp-turret', 580),
    g(158, 'cog-heap', 200),
  ],
  carriers: [{ at: 32, enemy: 'tidy', boost: 'zoom-juice' }, { at: 134, enemy: 'alarm', boost: 'full-blast' }],
  waves: [
    // --- Arrival: Tidy-Bots dust the halls in neat formations ---
    w(2, 'tidy', 4, 'line', 'sway', MID, { spacing: 120 }),
    w(6, 'tidy', 5, 'v', 'sway', MID),
    w(10, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(15, 'crawler', 5, 'line', 'cross', OFF_LEFT, { y: 160, spacing: 80 }),
    w(19, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(23, 'tidy', 3, 'column', 'sway', 200, { mirror: true, spacing: 100 }),
    w(28, 'cog', 1, 'single', 'straight', MID),
    w(32, 'tidy', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(37, 'stapler', 3, 'v', 'swoop', 150, { mirror: true }),
    w(41, 'alarm', 1, 'single', 'tick', MID, { tag: 'alarm-hint' }),
    w(42, 'tidy', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),
    w(47, 'cog', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(51, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 75 }),
    w(55, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),

    // --- Checkpoint 1 (60 s): the long hall of filing cabinets ---
    w(62, 'alarm', 1, 'single', 'tick', MID),
    w(63, 'tidy', 3, 'v', 'sway', 170, { mirror: true }),
    ...sp.crossfire(68, 'stapler', 3), // SET PIECE: Staplers criss-cross the screen
    w(73, 'cog', 1, 'single', 'sway', 230, { mirror: true }),
    w(78, 'tidy', 5, 'v', 'sway', MID),
    w(79, 'stapler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.ambush(85, 'crawler', 6), // SET PIECE: Crawlers jump out from both sides at once
    w(90, 'tidy', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(96, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(97, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(103, 'tidy', 5, 'arc', 'sway', MID, { spacing: 95 }),
    ...sp.minefield(108, 'cog', { rows: 2, every: 3 }), // SET PIECE: a neat field of Cog Spinners to weave through
    w(112, 'alarm', 1, 'single', 'tick', MID),

    // --- Checkpoint 2 (120 s): the shiniest hall of all ---
    w(122, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    w(123, 'cog', 1, 'single', 'straight', MID),
    w(128, 'stapler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(134, 'alarm', 1, 'single', 'tick', MID),
    w(135, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(141, 'tidy', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(145, 'cog', 1, 'single', 'sway', 170, { mirror: true }),
    w(150, 'stapler', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(156, 'cog', 1, 'single', 'straight', MID),
    w(157, 'tidy', 3, 'v', 'sway', 160, { mirror: true }),
    w(162, 'crawler', 5, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 80 }),
    w(167, 'stapler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(172, 'tidy', 7, 'arc', 'sway', MID, { spacing: 90 }),
  ],
};
