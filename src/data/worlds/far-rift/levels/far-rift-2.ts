/**
 * FAR RIFT 2: Channel Snow. A blizzard of static, like an old TV with no
 * channel: white specks and glitchy lines everywhere. The longest Far Rift
 * level, with Big Hums humming in pairs. A Memory Chip is hidden here.
 */
import type { Level } from '../../../types';
import { FLOOR_LEFT, MID, w } from './helpers';

export const FAR_RIFT_2: Level = {
  id: 'far-rift-2',
  name: 'Channel Snow',
  world: 'far-rift',
  lengthSecs: 200,
  checkpoints: [65, 130],
  scenery: 'far-rift-snow',
  music: 'channel-snow',
  intro: 'Static snow! Can I build a static snowman later?',
  clearLine: 'Out of the snow! My screen is still fuzzy.',
  story: { before: 'far-rift-2-before', after: 'far-rift-2-after' },
  flyers: { enemies: ['far-rift-scrambler', 'far-rift-blip', 'far-rift-echo'], every: [2.6, 4.0], quietNear: 2 },
  waves: [
    // --- Into the snowstorm ---
    w(2, 'blip', 6, 'v', 'glitch', MID),
    w(6, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'echo', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(14, 'blip', 3, 'column', 'glitch', 180, { mirror: true, spacing: 100 }),
    w(18, 'rabbit-ears', 2, 'column', 'ground', FLOOR_LEFT, { mirror: true, spacing: 200 }),
    w(19, 'scrambler', 4, 'line', 'dive', MID, { spacing: 140 }),
    w(24, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(29, 'blip', 8, 'box', 'glitch', MID, { spacing: 100 }),
    w(34, 'scrambler', 6, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(39, 'echo', 1, 'single', 'sway', 200, { mirror: true }),
    w(43, 'blip', 6, 'pincer', 'glitch', MID, { spacing: 90 }),
    w(48, 'hum', 1, 'single', 'hover', MID),
    w(49, 'scrambler', 3, 'v', 'zigzag', 160, { mirror: true }),
    w(54, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    w(58, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),
    w(62, 'spark-plug', 2, 'line', 'sway', MID, { spacing: 260 }),

    // --- Checkpoint 1 (65 s): the static gets thicker ---
    w(67, 'scrambler', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(72, 'echo', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(76, 'blip', 5, 'v', 'glitch', 200, { mirror: true }),
    w(81, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(86, 'scrambler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(91, 'blip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(96, 'rabbit-ears', 2, 'column', 'ground', FLOOR_LEFT, { mirror: true, spacing: 180 }),
    w(97, 'echo', 1, 'single', 'sway', MID),
    w(103, 'blip', 8, 'box', 'glitch', MID, { spacing: 100 }),
    w(108, 'scrambler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(114, 'hum', 1, 'single', 'hover', MID),
    w(115, 'blip', 3, 'v', 'glitch', 160, { mirror: true }),
    w(121, 'echo', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(125, 'scrambler', 4, 'v', 'zigzag', 190, { mirror: true }),

    // --- Checkpoint 2 (130 s): the whiteout ---
    w(132, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),
    w(137, 'hum', 1, 'single', 'hover', 210, { mirror: true }),
    w(142, 'scrambler', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(147, 'rabbit-ears', 1, 'single', 'ground', FLOOR_LEFT, { mirror: true }),
    w(148, 'echo', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(154, 'blip', 6, 'pincer', 'glitch', MID, { spacing: 90 }),
    w(159, 'scrambler', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(165, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(166, 'blip', 4, 'line', 'dive', MID, { spacing: 140 }),
    w(172, 'echo', 3, 'line', 'sway', MID, { spacing: 230 }),
    w(177, 'scrambler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(183, 'blip', 8, 'box', 'glitch', MID, { spacing: 100 }),
    w(189, 'hum', 1, 'single', 'hover', MID),
    w(192, 'scrambler', 4, 'v', 'zigzag', 180, { mirror: true }),
  ],
};
