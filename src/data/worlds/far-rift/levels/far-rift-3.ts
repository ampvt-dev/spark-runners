/**
 * FAR RIFT 3: Buffer Zone. A part of the Rift that never finished loading:
 * half-drawn crystals, dotted rings and a pale glow. A dash past its robots,
 * then the mini-boss: the Loading Wheel.
 */
import type { Level } from '../../../types';
import { FLOOR_LEFT, MID, g, sp, w } from './helpers';

export const FAR_RIFT_3: Level = {
  id: 'far-rift-3',
  name: 'Buffer Zone',
  world: 'far-rift',
  lengthSecs: 150,
  checkpoints: [75, 149],
  boss: 'far-rift-loading-wheel',
  scenery: 'far-rift-buffer',
  music: 'buffer-zone',
  intro: 'Loading... loading... I really hate waiting for things.',
  clearLine: 'The Loading Wheel stopped! One hundred percent done!',
  story: { before: 'far-rift-3-before', after: 'far-rift-3-after' },
  flyers: { enemies: ['far-rift-blip', 'far-rift-scrambler'], every: [2.6, 4.2], quietNear: 2 },
  // Things on the glitchy ground, out toward the edges
  ground: [
    g(6, 'pixel-heap', 590),
    g(20, 'glitch-tower', 190),
    g(38, 'pixel-heap', 580),
    g(58, 'static-bunker', 190),
    g(84, 'glitch-tower', 580),
    g(100, 'pixel-heap', 190),
    g(120, 'glitch-tower', 580),
    g(136, 'pixel-heap', 190),
  ],
  carriers: [{ at: 30, enemy: 'blip', boost: 'zoom-juice' }, { at: 133, enemy: 'hum', boost: 'shimmer-shell' }],
  waves: [
    // --- Into the zone that never finished loading ---
    w(2, 'blip', 7, 'v', 'glitch', MID),
    w(6, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'echo', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(14, 'blip', 2, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(23, 'rabbit-ears', 2, 'column', 'ground', FLOOR_LEFT, { mirror: true, spacing: 200 }),
    w(24, 'scrambler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(30, 'blip', 8, 'box', 'glitch', MID, { spacing: 100 }),
    w(35, 'echo', 1, 'single', 'sway', 200, { mirror: true }),
    w(39, 'scrambler', 3, 'v', 'zigzag', 190, { mirror: true }),
    ...sp.escort(44, 'hum', 'blip'), // SET PIECE: a Hum inside a ring of Blips
    ...sp.crossfire(51, 'scrambler', 4), // SET PIECE: Scramblers criss-cross the screen
    w(57, 'echo', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(62, 'blip', 6, 'pincer', 'glitch', MID, { spacing: 90 }),
    w(68, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    w(69, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),

    // --- Checkpoint 1 (75 s): the wheel is close, everything buffers ---
    w(77, 'hum', 1, 'single', 'hover', 210, { mirror: true }),
    w(82, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),
    w(87, 'scrambler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(93, 'echo', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(97, 'blip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(103, 'rabbit-ears', 2, 'column', 'ground', FLOOR_LEFT, { mirror: true, spacing: 180 }),
    w(104, 'hum', 1, 'single', 'hover', MID),
    w(110, 'scrambler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.conveyor(116, 'blip', 4), // SET PIECE: Blips roll down the middle in pairs, then split
    w(122, 'echo', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(127, 'scrambler', 4, 'v', 'zigzag', 160, { mirror: true }),
    w(133, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(138, 'blip', 7, 'v', 'glitch', MID),

    // --- 150 s: the Loading Wheel (checkpoint just before it) ---
  ],
};
