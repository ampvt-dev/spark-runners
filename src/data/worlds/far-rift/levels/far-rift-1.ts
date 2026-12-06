/**
 * FAR RIFT 1: The Tear. Through the crackling tear in space and into the
 * Rift: a dark violet void with crystal shards along the edges. Blips skip
 * about, Scramblers swoop, and the first Spark Plugs show what they're for.
 */
import type { Level } from '../../../types';
import { FLOOR_LEFT, MID, g, sp, w } from './helpers';

export const FAR_RIFT_1: Level = {
  id: 'far-rift-1',
  name: 'The Tear',
  world: 'far-rift',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'far-rift-tear',
  music: 'far-rift',
  intro: 'Into the tear! Everything is fuzzy. Is it me?',
  clearLine: 'We made it through the tear! Only slightly fuzzy.',
  story: { before: 'far-rift-1-before', after: 'far-rift-1-after' },
  flyers: { enemies: ['far-rift-blip', 'far-rift-scrambler'], every: [2.8, 4.4], quietNear: 2 },
  // The droid explains Spark Plugs the first time they show up (Cadets only)
  tagHints: { plugs: 'Spark Plugs! Scrap them for Spark shards!' },
  // Things on the glitchy ground: Pixel Heaps, Glitch Towers and a Static Bunker, out toward the edges
  ground: [
    g(8, 'pixel-heap', 590),
    g(26, 'glitch-tower', 190),
    g(46, 'pixel-heap', 580),
    g(70, 'static-bunker', 190),
    g(92, 'glitch-tower', 580),
    g(114, 'pixel-heap', 190),
    g(138, 'glitch-tower', 580),
    g(160, 'pixel-heap', 190),
  ],
  carriers: [{ at: 35, enemy: 'blip', boost: 'zoom-juice' }, { at: 134, enemy: 'hum', boost: 'full-blast' }],
  waves: [
    // --- Through the tear: Blips learn to skip ---
    w(2, 'blip', 4, 'line', 'glitch', MID, { spacing: 130 }),
    w(6, 'blip', 5, 'v', 'glitch', MID),
    w(10, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(14, 'spark-plug', 2, 'line', 'sway', MID, { spacing: 240, tag: 'plugs' }),
    w(18, 'blip', 3, 'column', 'glitch', 190, { mirror: true, spacing: 100 }),
    w(22, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    w(26, 'scrambler', 6, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(31, 'echo', 1, 'single', 'straight', MID),
    w(35, 'blip', 6, 'box', 'glitch', MID, { spacing: 110 }),
    w(40, 'scrambler', 3, 'v', 'zigzag', 160, { mirror: true }),
    ...sp.escort(44, 'hum', 'blip', { guards: 4 }), // SET PIECE: a Hum inside a ring of Blips
    w(50, 'echo', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(54, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),

    // --- Checkpoint 1 (60 s): deeper in, the static gets thicker ---
    w(62, 'rabbit-ears', 2, 'column', 'ground', FLOOR_LEFT, { mirror: true, spacing: 200 }),
    w(63, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),
    ...sp.crossfire(68, 'blip', 3), // SET PIECE: Blips criss-cross the screen
    w(73, 'echo', 1, 'single', 'sway', 230, { mirror: true }),
    w(78, 'blip', 5, 'v', 'glitch', MID),
    w(79, 'scrambler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(85, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(90, 'blip', 6, 'pincer', 'glitch', MID, { spacing: 90 }),
    w(96, 'spark-plug', 3, 'v', 'sway', MID, { tag: 'plugs' }),
    w(97, 'scrambler', 5, 'v', 'zigzag', 200, { mirror: true }),
    w(103, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),
    w(108, 'echo', 2, 'line', 'straight', MID, { spacing: 320 }),
    w(112, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    w(116, 'blip', 4, 'line', 'dive', MID, { spacing: 140 }),

    // --- Checkpoint 2 (120 s): the big finish, crystals everywhere ---
    w(122, 'blip', 5, 'line', 'glitch', MID, { spacing: 130 }),
    w(123, 'echo', 1, 'single', 'straight', MID),
    w(128, 'scrambler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(134, 'hum', 1, 'single', 'hover', MID),
    w(135, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    ...sp.wall(141, 'blip', 500, { places: 9 }), // SET PIECE: a wall of Blips with one gap
    w(145, 'echo', 1, 'single', 'sway', 170, { mirror: true }),
    w(150, 'scrambler', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(156, 'hum', 1, 'single', 'hover', 210, { mirror: true }),
    w(157, 'blip', 3, 'v', 'glitch', 160, { mirror: true }),
    w(162, 'scrambler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(167, 'echo', 2, 'line', 'sway', MID, { spacing: 280 }),
    w(172, 'blip', 7, 'arc', 'glitch', MID, { spacing: 90 }),
  ],
};
