/**
 * VERDANCE 2: Waterfall Gorge. A deep green gorge with waterfalls pouring
 * down both cliffs into a dark pool. Leaf Blowers love the wind down here.
 *
 * SECRET: three Seed Snatchers are running off with the jungle's golden
 * seeds (tags seed-1 to seed-3). They sneak up from BEHIND you, at the
 * bottom of the screen, and run away up the gorge. They never shoot, but
 * they're quick. Scrap all three in one go and the droid spots where they
 * were going: Glowcap Grotto, a cave behind the waterfall, opens on the map.
 * (Rustfall's secret is chasing shiny drones and Frostline's is towers at
 * the edges; this one is about watching your tail.)
 */
import type { Level } from '../../../types';
import { BEHIND, MID, g, sp, w } from './helpers';

export const VERDANCE_2: Level = {
  id: 'verdance-2',
  name: 'Waterfall Gorge',
  world: 'verdance',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'verdance-falls',
  music: 'falls',
  intro: "Waterfall Gorge! Don't worry. I'm totally, mostly waterproof.",
  clearLine: 'Gorge cleared! That was gorge-ous flying!',
  story: { before: 'verdance-2-before', after: 'verdance-2-after' },
  secrets: [
    {
      id: 'verdance-2-seeds',
      kind: 'destroyTagged',
      tags: ['seed-1', 'seed-2', 'seed-3'],
      destination: 'verdance-grotto',
      hint: {
        cadet: 'Three robots sneak up from behind with golden seeds. Scrap them!',
        ace: 'Some thieves leave by the back door. Watch your tail.',
      },
    },
  ],
  tagHints: {
    'seed-1': 'Behind us! A robot is running off with a golden seed!',
    'seed-2': "Another seed thief, sneaking up from behind! That's two!",
    'seed-3': 'The last seed thief! Catch it before it gets away!',
  },
  flyers: { enemies: ['verdance-blower', 'verdance-snipper'], every: [3, 5], quietNear: 2 },
  // Things on the ground (kept clear of the Seed Snatchers' lanes)
  ground: [
    g(8, 'clippings-heap', 590),
    g(22, 'stump-cannon', 570),
    g(46, 'clippings-heap', 200),
    g(72, 'hedge-bunker', 200),
    g(96, 'stump-cannon', 570),
    g(120, 'clippings-heap', 590),
    g(150, 'stump-cannon', 580),
  ],
  carriers: [{ at: 23, enemy: 'snipper', boost: 'shimmer-shell' }, { at: 92, enemy: 'trimmer', boost: 'full-blast' }],
  waves: [
    // --- Into the gorge ---
    w(2, 'blower', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'snipper', 5, 'v', 'sway', MID),
    w(10, 'mower', 1, 'single', 'ground', 140, { mirror: true }),
    ...sp.crossfire(14, 'blower', 3), // SET PIECE: Leaf Blowers criss-cross the screen
    w(19, 'cube', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(23, 'snipper', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(28, 'blower', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(30, 'snatcher', 1, 'single', 'ground', 170, { y: BEHIND, tag: 'seed-1' }),
    w(35, 'trimmer', 1, 'single', 'hover', MID),
    w(36, 'snipper', 3, 'v', 'sway', 170, { mirror: true }),
    w(42, 'mower', 2, 'column', 'ground', 130, { mirror: true, spacing: 200 }),
    w(46, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(51, 'cube', 1, 'single', 'sway', 230, { mirror: true }),
    w(55, 'snipper', 3, 'line', 'dive', MID, { spacing: 140 }),
    w(58, 'blower', 3, 'v', 'zigzag', 200, { mirror: true }),

    // --- Checkpoint 1 (60 s): under the big falls ---
    ...sp.conveyor(63, 'snipper', 4), // SET PIECE: Snippers roll down the middle in pairs, then split
    w(68, 'mower', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(70, 'blower', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(75, 'snipper', 2, 'line', 'dive', 200, { mirror: true, spacing: 120 }),
    ...sp.minefield(80, 'cube', { rows: 2, every: 3 }), // SET PIECE: a field of Cube Bots (each one pops into four!)
    w(86, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(88, 'snatcher', 1, 'single', 'ground', 600, { y: BEHIND, tag: 'seed-2' }),
    w(92, 'trimmer', 1, 'single', 'hover', 220, { mirror: true }),
    w(93, 'snipper', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(100, 'mower', 2, 'column', 'ground', 135, { mirror: true, spacing: 200 }),
    w(104, 'blower', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(109, 'snipper', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(116, 'blower', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (120 s): racing for the top of the falls ---
    w(123, 'snipper', 5, 'v', 'dive', MID),
    w(124, 'mower', 1, 'single', 'ground', 140, { mirror: true }),
    w(128, 'blower', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(133, 'trimmer', 1, 'single', 'hover', MID),
    w(134, 'snipper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(140, 'cube', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(144, 'blower', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(146, 'snatcher', 1, 'single', 'ground', 260, { y: BEHIND, tag: 'seed-3' }),
    w(151, 'snipper', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(156, 'mower', 3, 'column', 'ground', 130, { mirror: true, spacing: 180 }),
    w(160, 'blower', 3, 'v', 'zigzag', 170, { mirror: true }),
    w(164, 'trimmer', 1, 'single', 'hover', 210, { mirror: true }),
    w(170, 'snipper', 7, 'v', 'sway', MID),
  ],
};
