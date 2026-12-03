/**
 * LEVELS: each one is a timeline of waves.
 *
 * Reading a wave:
 *   w(12, 'rustfall-swooper', 5, 'v', 'swoop', 200, { mirror: true })
 *   = at 12 seconds, 5 Swoopers in a V shape, swooping, centered at x = 200,
 *     plus a mirror copy at the other side of the screen.
 *
 * The screen is 768 wide, so x = 384 is the middle. Mirror copies go to 768 − x.
 * Formations: single, line, v, arc, column, box, pincer, circle.
 * Paths: straight, sway, swoop, hover, zigzag, cross, ground.
 */
import type { Formation, Level, PathName, Wave } from './types';

const MID = 384;
const w = (
  at: number,
  enemy: string,
  count: number,
  formation: Formation,
  path: PathName,
  x: number,
  extra: Partial<Wave> = {},
): Wave => ({ at, enemy: `rustfall-${enemy}`, count, formation, path, x, ...extra });

export const LEVELS: Level[] = [
  {
    id: 'rustfall-1',
    name: 'Junk Run',
    world: 'rustfall',
    lengthSecs: 175,
    checkpoints: [60, 118],
    clearLine: 'We did it! And I only screamed twice.',
    flyers: { enemies: ['rustfall-swooper', 'rustfall-drone'], every: [3.5, 6], quietNear: 2 },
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
      w(68, 'swooper', 6, 'circle', 'straight', MID, { spacing: 70 }),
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
      w(144, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
      w(146, 'sawbot', 1, 'single', 'zigzag', 160, { mirror: true }),
      w(153, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
      w(160, 'drone', 7, 'v', 'sway', MID),
      w(161, 'swooper', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
      w(164, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),
    ],
  },
];
