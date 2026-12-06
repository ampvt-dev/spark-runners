/**
 * RUSTFALL 1: Junk Run. The first level: every Rustfall robot says hello.
 *
 * SECRET: an Odd Drone (teal and gold) sneaks along beside one drone V
 * (tag odd-drone). Scrap it before it escapes, and a door to the Junk Dimension
 * opens: the Odd Sock Drawer.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_1: Level = {
  id: 'rustfall-1',
  name: 'Junk Run',
  world: 'rustfall',
  lengthSecs: 175,
  checkpoints: [60, 118],
  scenery: 'rustfall-day',
  music: 'rustfall',
  intro: 'Rustfall! Home of junk, rust, and very rude robots.',
  clearLine: 'We did it! And I only screamed twice.',
  story: { before: 'rustfall-1-before', after: 'rustfall-1-after' },
  secrets: [
    {
      id: 'rustfall-1-odd-drone',
      kind: 'destroyTagged',
      tags: ['odd-drone'],
      destination: 'junk-dimension-drawer',
      hint: {
        cadet: 'Scrap the odd teal drone in Junk Run before it escapes.',
        ace: "One drone in Junk Run doesn't match. Like a lost sock.",
      },
    },
  ],
  tagHints: {
    'odd-drone': 'A weird teal drone! Scrap it before it gets away!',
  },
  flyers: { enemies: ['rustfall-swooper', 'rustfall-drone'], every: [3.5, 6], quietNear: 2 },
  // Things on the ground: just a few Junk Heaps to blast for scrap (they never shoot)
  ground: [g(30, 'junk-heap', 170), g(72, 'junk-heap', 610), g(126, 'junk-heap', 190)],
  carriers: [{ at: 40, enemy: 'drone', boost: 'zoom-juice' }, { at: 95, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Warm-up: drones learn to fly in formation ---
    w(2, 'drone', 3, 'line', 'sway', MID, { spacing: 120 }),
    w(7, 'drone', 5, 'v', 'sway', MID),
    w(12, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(18, 'drone', 3, 'column', 'sway', 200, { mirror: true, spacing: 100 }),
    w(23, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    w(28, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(34, 'sawbot', 1, 'single', 'zigzag', MID),
    w(40, 'drone', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(46, 'swooper', 3, 'v', 'swoop', 150, { mirror: true }),
    w(51, 'hauler', 1, 'single', 'hover', MID),
    w(52, 'drone', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),

    // --- Checkpoint 1 (60 s): the ground gets busy ---
    w(63, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    ...sp.crossfire(68, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen (they don't shoot)
    w(74, 'sawbot', 1, 'single', 'zigzag', 230, { mirror: true }),
    w(80, 'drone', 5, 'v', 'sway', MID),
    w(81, 'swooper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(88, 'drone', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(95, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(103, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(109, 'crawler', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(113, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),

    // --- Checkpoint 2 (118 s): the big finish ---
    w(121, 'sawbot', 1, 'single', 'zigzag', MID),
    w(122, 'drone', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(128, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(136, 'hauler', 1, 'single', 'hover', MID),
    w(137, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.wall(144, 'drone', 520, { places: 9 }), // SET PIECE: a wall of drones with one gap
    w(146, 'sawbot', 1, 'single', 'zigzag', 160, { mirror: true }),
    w(153, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(160, 'drone', 7, 'v', 'sway', MID),
    w(161, 'swooper', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(164, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),

    // --- Secret: the Odd Drone, sneaking along beside the drone V at 80 s (far right, so you have to chase it) ---
    w(80, 'junk-dimension-odd-drone', 1, 'single', 'sway', 610, { y: -200, tag: 'odd-drone' }),
    // --- SUPERNOVA ONLY: extra robots when you fly it again in Supernova mode ---
    w(58, 'zapper', 2, 'line', 'dive', MID, { spacing: 260, supernovaOnly: true }),
    w(132, 'swooper', 6, 'arc', 'swoop', 230, { mirror: true, spacing: 70, supernovaOnly: true }),
  ],
};
