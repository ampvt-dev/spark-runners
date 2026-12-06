/**
 * FROSTLINE 2: Frozen Lake. Smooth, glassy ice under the northern lights.
 * Skaters are at home here: they come fast and in big groups.
 *
 * SECRET: Null built four Signal Jammer towers on the lake's shore, right at
 * the edges of the screen (tags jammer-1 to jammer-4). They don't shoot, but
 * they're tough and easy to miss. Scrap all four in one go and the droid
 * picks up a hidden signal: the Crystal Cave opens on the map.
 * (Rustfall's secret is chasing shiny drones; this one is about looking
 * at the edges and flying out to get them.)
 */
import type { Level } from '../../../types';
import { LEFT_EDGE, MID, RIGHT_EDGE, g, sp, w } from './helpers';

export const FROSTLINE_2: Level = {
  id: 'frostline-2',
  name: 'Frozen Lake',
  world: 'frostline',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'frostline-lake',
  music: 'frost-lake',
  intro: 'The Frozen Lake. Try not to slip. Oh wait, we fly.',
  clearLine: 'Lake cleared! Those Skaters got a perfect zero.',
  story: { before: 'frostline-2-before', after: 'frostline-2-after' },
  secrets: [
    {
      id: 'frostline-2-jammers',
      kind: 'destroyTagged',
      tags: ['jammer-1', 'jammer-2', 'jammer-3', 'jammer-4'],
      destination: 'frostline-cave',
      hint: {
        cadet: 'Scrap all 4 radio towers at the edges of Frozen Lake.',
        ace: 'Four towers keep the lake quiet. Make some noise.',
      },
    },
  ],
  tagHints: {
    'jammer-1': 'A radio tower on the shore! It jams signals. Scrap it!',
    'jammer-2': "Another jammer tower! That's two!",
    'jammer-3': 'Jammer number three! One more to go!',
    'jammer-4': 'The last jammer tower! Get it!',
  },
  flyers: { enemies: ['frostline-skater', 'frostline-flurry'], every: [3, 5], quietNear: 2 },
  // Things on the ground (a little way in from the jammers at the edges)
  ground: [
    g(6, 'ice-heap', 210),
    g(26, 'ice-turret', 570),
    g(45, 'ice-heap', 200),
    g(76, 'ice-heap', 580),
    g(88, 'snow-fort', 200),
    g(118, 'ice-turret', 580),
    g(140, 'ice-heap', 210),
  ],
  carriers: [{ at: 23, enemy: 'flurry', boost: 'shimmer-shell' }, { at: 91, enemy: 'icebreaker', boost: 'full-blast' }],
  waves: [
    // --- Out onto the ice ---
    w(2, 'skater', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'flurry', 5, 'v', 'sway', MID),
    w(10, 'plow', 1, 'single', 'ground', 140, { mirror: true }),
    ...sp.crossfire(14, 'skater', 3), // SET PIECE: skaters criss-cross the screen
    w(16, 'jammer', 1, 'single', 'ground', LEFT_EDGE, { tag: 'jammer-1' }),
    w(19, 'mine', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(23, 'flurry', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(28, 'skater', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.escort(33, 'icebreaker', 'flurry'), // SET PIECE: an Icebreaker inside a ring of Flurries
    w(40, 'plow', 2, 'column', 'ground', 130, { mirror: true, spacing: 200 }),
    w(44, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(49, 'mine', 1, 'single', 'sway', 230, { mirror: true }),
    w(53, 'flurry', 3, 'line', 'dive', MID, { spacing: 140 }),
    w(57, 'skater', 3, 'v', 'zigzag', 200, { mirror: true }),
    w(58, 'jammer', 1, 'single', 'ground', RIGHT_EDGE, { tag: 'jammer-2' }),

    // --- Checkpoint 1 (60 s): the middle of the lake ---
    ...sp.wall(63, 'flurry', 500, { places: 9 }), // SET PIECE: a wall of Flurries with one gap
    w(68, 'plow', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(70, 'skater', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(75, 'flurry', 2, 'line', 'dive', 200, { mirror: true, spacing: 120 }),
    w(80, 'mine', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(86, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(91, 'icebreaker', 1, 'single', 'hover', 220, { mirror: true }),
    w(92, 'flurry', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(97, 'jammer', 1, 'single', 'ground', LEFT_EDGE, { tag: 'jammer-3' }),
    w(100, 'plow', 2, 'column', 'ground', 135, { mirror: true, spacing: 200 }),
    w(104, 'skater', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(109, 'flurry', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(113, 'mine', 1, 'single', 'sway', 200, { mirror: true }),
    w(116, 'skater', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (120 s): racing for the far shore ---
    w(123, 'flurry', 5, 'v', 'dive', MID),
    w(124, 'plow', 1, 'single', 'ground', 140, { mirror: true }),
    w(128, 'skater', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(133, 'icebreaker', 1, 'single', 'hover', MID),
    w(134, 'flurry', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(140, 'mine', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(144, 'skater', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(148, 'jammer', 1, 'single', 'ground', RIGHT_EDGE, { tag: 'jammer-4' }),
    w(151, 'flurry', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(156, 'plow', 3, 'column', 'ground', 130, { mirror: true, spacing: 180 }),
    w(160, 'skater', 3, 'v', 'zigzag', 170, { mirror: true }),
    w(164, 'icebreaker', 1, 'single', 'hover', 210, { mirror: true }),
    w(170, 'flurry', 7, 'v', 'sway', MID),
  ],
};
