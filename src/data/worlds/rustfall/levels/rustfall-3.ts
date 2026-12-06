/**
 * RUSTFALL 3: Scrap Storm. A sandstorm full of robots, and a Magnet Crane
 * waiting at the end.
 *
 * SECRET: three glowing spark keys drift down near the edges (tags
 * spark-key-1/2/3). Grab all three in one go, and a door to the Junk
 * Dimension opens: the Lost and Found.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_3: Level = {
  id: 'rustfall-3',
  name: 'Scrap Storm',
  world: 'rustfall',
  lengthSecs: 155,
  checkpoints: [55, 108, 154],
  boss: 'rustfall-magnet-crane',
  scenery: 'rustfall-storm',
  music: 'storm',
  intro: 'Scrap Storm ahead. Hold onto your bolts!',
  clearLine: 'That crane is a paperweight now. A really big one.',
  story: { before: 'rustfall-3-before', after: 'rustfall-3-after' },
  secrets: [
    {
      id: 'rustfall-3-keys',
      kind: 'sparkKeys',
      tags: ['spark-key-1', 'spark-key-2', 'spark-key-3'],
      spots: [
        { tag: 'spark-key-1', at: 30, x: 80 },
        { tag: 'spark-key-2', at: 85, x: 690 },
        { tag: 'spark-key-3', at: 132, x: 110 },
      ],
      destination: 'junk-dimension-lost-found',
      hint: {
        cadet: 'Grab all 3 glowing spark keys in Scrap Storm.',
        ace: 'Three keys glow in the storm. Hold them all at once.',
      },
    },
  ],
  tagHints: {
    'spark-key-1': 'Ooh, a glowing key! Grab it!',
    'spark-key-2': 'Another spark key! Over there!',
    'spark-key-3': 'The last spark key! Get it!',
  },
  flyers: { enemies: ['rustfall-drone', 'rustfall-zapper', 'rustfall-swooper'], every: [2.8, 4.5], quietNear: 2 },
  // Things on the ground (kept away from the Spark keys)
  ground: [
    g(8, 'junk-heap', 590),
    g(40, 'gun-post', 610),
    g(60, 'junk-heap', 170),
    g(96, 'scrap-fort', 190),
    g(118, 'gun-post', 600),
    g(140, 'junk-heap', 590),
  ],
  carriers: [{ at: 47, enemy: 'drone', boost: 'zoom-juice' }, { at: 124, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- The storm rolls in ---
    w(2, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(15, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(19, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.crossfire(22, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(27, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(28, 'drone', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(34, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(38, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(42, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(47, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(51, 'sawbot', 1, 'single', 'zigzag', 200, { mirror: true }),

    // --- Checkpoint 1 (55 s): the eye of the storm ---
    w(58, 'hauler', 1, 'single', 'hover', MID),
    w(59, 'zapper', 3, 'line', 'dive', 160, { mirror: true, spacing: 100 }),
    w(64, 'bunker', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(65, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(70, 'drone', 6, 'pincer', 'sway', MID),
    w(75, 'sawbot', 3, 'line', 'zigzag', MID, { spacing: 230 }),
    ...sp.bombingRun(80, 'zapper', 5, { from: 'right' }), // SET PIECE: zappers drop in one by one, right to left
    w(81, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    w(86, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(91, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),
    w(92, 'drone', 5, 'v', 'sway', MID),
    w(98, 'zapper', 7, 'v', 'dive', MID),
    w(102, 'bunker', 1, 'single', 'ground', MID),
    w(103, 'swooper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (108 s): the storm's last gust ---
    ...sp.wall(111, 'drone', 250, { places: 9 }), // SET PIECE: a wall of drones with one gap
    w(116, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(117, 'zapper', 3, 'line', 'dive', 200, { mirror: true, spacing: 110 }),
    w(122, 'crawler', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(124, 'hauler', 1, 'single', 'hover', MID),
    w(130, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(135, 'drone', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(140, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(143, 'sawbot', 1, 'single', 'zigzag', 220, { mirror: true }),

    // --- 155 s: the Magnet Crane (checkpoint just before it) ---
  ],
};
