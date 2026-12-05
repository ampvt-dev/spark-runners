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
import { LEFT_EDGE, MID, OFF_LEFT, below, w } from './helpers';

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
  waves: [
    // Risers climb up both edges (LEFT_EDGE, and the mirror copy on the right)
    w(2, 'dust-bunny', 4, 'column', 'rise', LEFT_EDGE, { y: below(4, 90), mirror: true, spacing: 90 }),
    w(6, 'sock', 5, 'v', 'sway', MID),
    w(10, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(14, 'windup', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(18, 'sock', 3, 'column', 'rise', LEFT_EDGE, { y: below(3, 100), mirror: true, spacing: 100 }),
    w(22, 'dust-bunny', 8, 'circle', 'sway', MID, { spacing: 72 }),
    w(26, 'boot', 1, 'single', 'hover', MID),
    w(30, 'sock', 4, 'column', 'rise', LEFT_EDGE, { y: below(4, 100), mirror: true, spacing: 100 }),
    w(34, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 200, mirror: true, spacing: 70 }),
    w(37, 'windup', 2, 'column', 'zigzag', 220, { mirror: true, spacing: 110 }),

    // --- Checkpoint (40 s) ---
    w(42, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(46, 'sock', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(50, 'boot', 1, 'single', 'hover', 230, { mirror: true }),
    w(55, 'sock', 4, 'column', 'rise', LEFT_EDGE, { y: below(4, 100), mirror: true, spacing: 100 }),
    w(59, 'dust-bunny', 8, 'box', 'sway', MID, { spacing: 90 }),
    w(63, 'windup', 3, 'v', 'zigzag', MID, { spacing: 120 }),
    w(67, 'dust-bunny', 5, 'column', 'rise', LEFT_EDGE, { y: below(5, 90), mirror: true, spacing: 90 }),
    w(71, 'sock', 5, 'v', 'sway', MID),
  ],
};
