/**
 * SECRET LEVEL: Topsy-Turvy Night. Rustfall at night, but in the Junk
 * Dimension everything is upside down.
 *
 * Opens when you fly through the cracked wall in Scrapjaw's Den (Rustfall 4).
 *
 * THE RULE IT BREAKS: the ground scrolls the WRONG way (Scenery.reverse), so
 * it feels like flying backwards, and lots of robots sneak UP from below the
 * screen along the edges (the 'rise' path). Scrap counts double until you
 * clear it once.
 */
import type { Level } from '../../../types';
import { LEFT_EDGE, MID, OFF_LEFT, below, g, sp, w } from './helpers';

export const JUNK_DIMENSION_NIGHT: Level = {
  id: 'junk-dimension-night',
  name: 'Topsy-Turvy Night',
  world: 'junk-dimension',
  lengthSecs: 80,
  checkpoints: [40],
  scenery: 'junk-dimension-night',
  music: 'junk-night',
  intro: "Everything's upside down! Watch below us, too!",
  clearLine: 'Which way is up? Never mind. We won!',
  story: { before: 'junk-dimension-night-before', after: 'junk-dimension-night-after' },
  scrapBonus: 2,
  flyers: { enemies: ['junk-dimension-sock', 'junk-dimension-dust-bunny'], every: [3, 5], quietNear: 2 },
  // Things on the ground. The ground scrolls UP here, so they come up from behind you too!
  ground: [
    g(4, 'toy-heap', 200),
    g(16, 'toybox-turret', 570),
    g(28, 'toy-heap', 190),
    g(44, 'cushion-fort', 580),
    g(58, 'toybox-turret', 200),
    g(66, 'toy-heap', 580),
  ],
  carriers: [{ at: 26, enemy: 'boot', boost: 'shimmer-shell' }, { at: 46, enemy: 'sock', boost: 'zoom-juice' }],
  waves: [
    // Risers climb up both edges (LEFT_EDGE, and the mirror copy on the right)
    w(2, 'dust-bunny', 4, 'column', 'rise', LEFT_EDGE, { y: below(4, 90), mirror: true, spacing: 90 }),
    w(6, 'sock', 5, 'v', 'sway', MID),
    w(10, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(14, 'windup', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(18, 'sock', 3, 'column', 'rise', LEFT_EDGE, { y: below(3, 100), mirror: true, spacing: 100 }),
    ...sp.crossfire(22, 'dust-bunny', 4), // SET PIECE: Dust Bunnies criss-cross the screen
    w(26, 'boot', 1, 'single', 'hover', MID),
    w(30, 'sock', 4, 'column', 'rise', LEFT_EDGE, { y: below(4, 100), mirror: true, spacing: 100 }),
    w(34, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 200, mirror: true, spacing: 70 }),
    w(37, 'windup', 2, 'column', 'zigzag', 220, { mirror: true, spacing: 110 }),

    // --- Checkpoint (40 s) ---
    w(42, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(46, 'sock', 6, 'arc', 'sway', MID, { spacing: 85 }),
    ...sp.escort(50, 'boot', 'sock', { guards: 8 }), // SET PIECE: a Boot Bot inside a ring of Odd Socks
    ...sp.rush(55, 'sock', 4, { x: 190, spacing: 100 }), // SET PIECE: Odd Socks rush up from behind, a little way in from the edges
    w(59, 'dust-bunny', 8, 'box', 'sway', MID, { spacing: 90 }),
    w(63, 'windup', 3, 'v', 'zigzag', MID, { spacing: 120 }),
    w(67, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(71, 'sock', 5, 'v', 'sway', MID),
  ],
};
