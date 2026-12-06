/**
 * RUSTFALL 2: Crawler Canyon. Bunkers dug into the ground, and Zappers
 * that dive in, stop, zap, and dive away.
 *
 * SECRET: three shiny Glint Drones zig-zag through (tags glint-1/2/3).
 * Scrap all three in one go and the Junk Vault opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_2: Level = {
  id: 'rustfall-2',
  name: 'Crawler Canyon',
  world: 'rustfall',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'rustfall-canyon',
  music: 'canyon',
  intro: 'Crawler Canyon. Watch the ground! And the sky. And everything.',
  clearLine: 'Canyon cleared! My bolts are still rattling.',
  story: { before: 'rustfall-2-before', after: 'rustfall-2-after' },
  secrets: [
    {
      id: 'rustfall-2-glints',
      kind: 'destroyTagged',
      tags: ['glint-1', 'glint-2', 'glint-3'],
      destination: 'rustfall-vault',
      hint: {
        cadet: 'Scrap all 3 shiny gold drones in Crawler Canyon.',
        ace: 'Three glints hide in the canyon. Leave none shining.',
      },
    },
  ],
  tagHints: {
    'glint-1': 'Ooh, a shiny gold drone! Scrap it!',
    'glint-2': "Another gold drone! Don't let it get away!",
    'glint-3': 'The last gold drone! Get it!',
  },
  flyers: { enemies: ['rustfall-swooper', 'rustfall-zapper', 'rustfall-drone'], every: [3, 5], quietNear: 2 },
  // Things on the ground: Junk Heaps, Gun Posts and one Scrap Fort, out toward the canyon walls
  ground: [
    g(9, 'junk-heap', 210),
    g(31, 'junk-heap', 580),
    g(41, 'gun-post', 200),
    g(66, 'junk-heap', 570),
    g(108, 'scrap-fort', 580),
    g(131, 'gun-post', 200),
    g(150, 'junk-heap', 560),
  ],
  carriers: [{ at: 24, enemy: 'drone', boost: 'shimmer-shell' }, { at: 92, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Into the canyon ---
    w(2, 'drone', 5, 'v', 'sway', MID),
    w(6, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    w(10, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(15, 'zapper', 3, 'line', 'dive', MID, { spacing: 140 }),
    w(20, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(24, 'drone', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(27, 'glint', 1, 'single', 'zigzag', 230, { tag: 'glint-1' }),
    w(29, 'zapper', 2, 'line', 'dive', 200, { mirror: true, spacing: 120 }),
    w(33, 'sawbot', 1, 'single', 'zigzag', 230, { mirror: true }),
    w(38, 'bunker', 1, 'single', 'ground', MID),
    w(39, 'swooper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.escort(45, 'hauler', 'drone'), // SET PIECE: a Hauler inside a ring of drones
    ...sp.bombingRun(52, 'zapper', 5), // SET PIECE: zappers drop in one by one, left to right
    w(56, 'crawler', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),

    // --- Checkpoint 1 (60 s): deeper ---
    ...sp.crossfire(63, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(68, 'bunker', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(70, 'drone', 5, 'v', 'sway', MID),
    w(75, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(80, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(86, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(89, 'glint', 1, 'single', 'zigzag', 540, { tag: 'glint-2' }),
    w(92, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(93, 'zapper', 2, 'line', 'dive', MID, { spacing: 200 }),
    w(100, 'crawler', 2, 'column', 'ground', 115, { mirror: true, spacing: 200 }),
    w(101, 'bunker', 1, 'single', 'ground', MID),
    w(106, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(112, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(116, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),

    // --- Checkpoint 2 (120 s): the canyon exit ---
    w(123, 'sawbot', 1, 'single', 'zigzag', MID),
    w(124, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    w(128, 'zapper', 5, 'v', 'dive', MID),
    w(133, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(138, 'hauler', 1, 'single', 'hover', MID),
    w(139, 'swooper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(146, 'crawler', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(148, 'zapper', 3, 'line', 'dive', 200, { mirror: true, spacing: 110 }),
    w(151, 'glint', 1, 'single', 'zigzag', MID, { tag: 'glint-3' }),
    w(154, 'sawbot', 1, 'single', 'zigzag', 200, { mirror: true }),
    w(158, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(163, 'drone', 6, 'pincer', 'sway', MID),
    w(166, 'hauler', 1, 'single', 'hover', 210, { mirror: true }),
    w(170, 'zapper', 7, 'v', 'dive', MID),
  ],
};
