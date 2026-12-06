/**
 * CORAL DEEP 2: Kelp Forest. Tall kelp sways along both edges, with light
 * rays slanting down through the water. Jelly Drones love it here.
 *
 * SECRET: three Periscope Peekers (tags peeker-1 to peeker-3) sneak UP from
 * BEHIND you, at the edges of the screen. They never shoot, so they're easy
 * to miss. Scrap all three in one go and they drop a map: the Pearl Grotto
 * opens. Catch them with a Tail Gun, or fly past and shoot them as they climb.
 * (Rustfall's secret chases shiny drones, Frostline's hides towers at the
 * edges; this one is about checking behind you.)
 */
import type { Level } from '../../../types';
import { BELOW, LEFT_EDGE, MID, OFF_LEFT, RIGHT_EDGE, g, sp, w } from './helpers';

export const CORAL_DEEP_2: Level = {
  id: 'coral-deep-2',
  name: 'Kelp Forest',
  world: 'coral-deep',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'coral-deep-kelp',
  music: 'kelp-forest',
  intro: 'The Kelp Forest. Like a jungle, but soggier.',
  clearLine: 'Forest cleared! Those Jellies were a little wobbly.',
  story: { before: 'coral-deep-2-before', after: 'coral-deep-2-after' },
  secrets: [
    {
      id: 'coral-deep-2-peekers',
      kind: 'destroyTagged',
      tags: ['peeker-1', 'peeker-2', 'peeker-3'],
      destination: 'coral-deep-grotto',
      hint: {
        cadet: 'Three little subs sneak up behind you in Kelp Forest. Scrap them!',
        ace: 'Something in the kelp is watching your tail.',
      },
    },
  ],
  tagHints: {
    'peeker-1': 'A spy sub, sneaking up behind us! Scrap it!',
    'peeker-2': "Another Periscope Peeker! That's two!",
    'peeker-3': 'The last Peeker! Get it before it swims off!',
  },
  flyers: { enemies: ['coral-deep-rowbot', 'coral-deep-buffer'], every: [2.6, 4.4], quietNear: 2 },
  // Things on the sea floor (a little way in from where the Peekers climb)
  ground: [
    g(8, 'wreck-heap', 200),
    g(24, 'reef-turret', 580),
    g(46, 'wreck-heap', 580),
    g(58, 'reef-dome', 200),
    g(88, 'reef-turret', 200),
    g(104, 'wreck-heap', 200),
    g(124, 'reef-turret', 580),
    g(140, 'wreck-heap', 580),
  ],
  carriers: [{ at: 19, enemy: 'buffer', boost: 'shimmer-shell' }, { at: 100, enemy: 'crab', boost: 'full-blast' }],
  waves: [
    // --- Into the kelp ---
    w(2, 'buffer', 5, 'v', 'sway', MID),
    w(6, 'jelly', 2, 'line', 'pulse', MID, { spacing: 260 }),
    w(10, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    w(15, 'sub', 1, 'single', 'ground', 130, { mirror: true }),
    w(19, 'buffer', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(23, 'puffer', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(27, 'jelly', 1, 'single', 'pulse', 210, { mirror: true }),
    w(31, 'buffer', 4, 'column', 'sway', 180, { mirror: true, spacing: 90 }),
    w(35, 'crab', 1, 'single', 'hover', MID),
    w(36, 'rowbot', 5, 'line', 'cross', OFF_LEFT, { y: 110, spacing: 80 }),
    w(40, 'peeker', 1, 'single', 'rise', LEFT_EDGE, { y: BELOW, tag: 'peeker-1' }),
    w(43, 'sub', 2, 'column', 'ground', 125, { mirror: true, spacing: 200 }),
    w(47, 'buffer', 7, 'v', 'sway', MID),
    w(52, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(56, 'puffer', 1, 'single', 'sway', 220, { mirror: true }),

    // --- Checkpoint 1 (60 s): the thickest kelp ---
    ...sp.wall(62, 'buffer', 270, { places: 9 }), // SET PIECE: a wall of Buffer Fish with one gap
    w(66, 'rowbot', 6, 'line', 'cross', OFF_LEFT, { y: 180, mirror: true, spacing: 75 }),
    w(71, 'crab', 1, 'single', 'hover', 220, { mirror: true }),
    ...sp.snipers(78, 'jelly', 'buffer', { snipers: 2 }), // SET PIECE: Jelly Bots park at both edges while Buffer Fish swoop
    w(83, 'sub', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(89, 'buffer', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(94, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 72 }),
    w(96, 'peeker', 1, 'single', 'rise', RIGHT_EDGE, { y: BELOW, tag: 'peeker-2' }),
    w(100, 'crab', 1, 'single', 'hover', MID),
    w(101, 'jelly', 1, 'single', 'pulse', 170, { mirror: true }),
    w(107, 'buffer', 8, 'circle', 'sway', MID, { spacing: 75 }),
    w(112, 'sub', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(116, 'puffer', 1, 'single', 'sway', 200, { mirror: true }),

    // --- Checkpoint 2 (120 s): out the far side of the forest ---
    w(122, 'jelly', 3, 'line', 'pulse', MID, { spacing: 230 }),
    w(126, 'buffer', 7, 'v', 'dive', MID),
    ...sp.crossfire(130, 'rowbot', 3, { rows: 2, y: 140 }), // SET PIECE: two crossfires of Row-Bots, one after the other
    w(135, 'crab', 1, 'single', 'hover', 220, { mirror: true }),
    w(136, 'puffer', 1, 'single', 'straight', MID),
    w(142, 'sub', 3, 'column', 'ground', 120, { mirror: true, spacing: 180 }),
    w(146, 'buffer', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(150, 'peeker', 1, 'single', 'rise', LEFT_EDGE, { y: BELOW, tag: 'peeker-3' }),
    w(153, 'jelly', 2, 'line', 'pulse', 200, { mirror: true, spacing: 140 }),
    w(158, 'rowbot', 7, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 72 }),
    w(164, 'crab', 1, 'single', 'hover', MID),
    w(165, 'puffer', 2, 'line', 'sway', MID, { spacing: 340 }),
    w(171, 'buffer', 7, 'v', 'sway', MID),
  ],
};
