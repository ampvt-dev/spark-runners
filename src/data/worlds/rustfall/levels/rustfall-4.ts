/**
 * RUSTFALL 4: Scrapjaw's Den. A short run through the guards, then the
 * world's boss: Scrapjaw.
 *
 * SECRET: a cracked wall drifts past at the left edge, glowing a little
 * (tag cracked-wall). Fly right into it, and a door to the Junk Dimension
 * opens: Topsy-Turvy Night.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_4: Level = {
  id: 'rustfall-4',
  name: "Scrapjaw's Den",
  world: 'rustfall',
  lengthSecs: 85,
  checkpoints: [42, 84],
  boss: 'rustfall-scrapjaw',
  scenery: 'rustfall-foundry',
  music: 'den',
  intro: "Scrapjaw's Den. I packed extra courage. And snacks.",
  clearLine: 'Scrapjaw is scrap! Rustfall is free! I need a nap.',
  story: { before: 'rustfall-4-before', after: 'rustfall-4-after' },
  secrets: [
    {
      id: 'rustfall-4-wall',
      kind: 'flyThrough',
      tags: ['cracked-wall'],
      spots: [{ tag: 'cracked-wall', at: 55, x: 70, art: 'prop-rustfall-cracked-wall' }],
      destination: 'junk-dimension-night',
      hint: {
        cadet: "Fly into the cracked wall in Scrapjaw's Den.",
        ace: 'In the Den, one wall is only pretending.',
      },
    },
  ],
  tagHints: {
    'cracked-wall': 'That wall has a crack... Could we fly through it?',
  },
  flyers: { enemies: ['rustfall-swooper', 'rustfall-zapper'], every: [3, 5], quietNear: 2 },
  // Things on the ground (on the right while the cracked wall goes by on the left)
  ground: [
    g(5, 'junk-heap', 180),
    g(18, 'gun-post', 600),
    g(33, 'junk-heap', 200),
    g(58, 'scrap-fort', 590),
    g(70, 'gun-post', 190),
  ],
  carriers: [{ at: 31, enemy: 'drone', boost: 'zoom-juice' }, { at: 75, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- The guards ---
    w(2, 'drone', 5, 'v', 'sway', MID),
    w(6, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(11, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.bombingRun(14, 'zapper', 5), // SET PIECE: zappers drop in one by one, left to right
    w(19, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    ...sp.escort(24, 'hauler', 'drone'), // SET PIECE: a Hauler inside a ring of drones
    w(31, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(36, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(38, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),

    // --- Checkpoint 1 (42 s): the den's door ---
    ...sp.ambush(45, 'swooper', 4), // SET PIECE: swoopers jump out from both sides
    w(50, 'hauler', 1, 'single', 'hover', 210, { mirror: true }),
    w(52, 'drone', 6, 'pincer', 'sway', MID),
    w(58, 'sawbot', 1, 'single', 'zigzag', 200, { mirror: true }),
    w(59, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(65, 'bunker', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(66, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(72, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(75, 'hauler', 1, 'single', 'hover', MID),

    // --- 85 s: Scrapjaw (checkpoint just before it) ---
  ],
};
