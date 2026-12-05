/**
 * SECRET LEVEL: The Lost and Found. The galaxy's lost-and-found office,
 * where everything Null threw away is kept in towering heaps.
 *
 * Opens when you grab all three spark keys in Scrap Storm (Rustfall 3).
 * Memory Chip 13 is hidden here (src/data/memoryChips.ts).
 *
 * THE RULE IT BREAKS: a TIME LIMIT. A clock counts down from one minute at
 * the top of the screen, and the doors close when it hits zero, even with
 * robots still flying. Scrap as much as you can before then! Scrap counts
 * double until you clear it once.
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, w } from './helpers';

export const JUNK_DIMENSION_LOST_FOUND: Level = {
  id: 'junk-dimension-lost-found',
  name: 'The Lost and Found',
  world: 'junk-dimension',
  lengthSecs: 60,
  checkpoints: [],
  timeLimit: true,
  scenery: 'junk-dimension-lost-found',
  music: 'junk-drawer',
  intro: 'One minute on the clock! Grab all the scrap you can!',
  clearLine: "Time's up! We found more than we lost. I think.",
  story: { before: 'junk-dimension-lost-found-before', after: 'junk-dimension-lost-found-after' },
  scrapBonus: 2,
  flyers: { enemies: ['junk-dimension-sock', 'junk-dimension-dust-bunny'], every: [2, 3.5], quietNear: 1 },
  // The lost-and-found desk's loudspeaker (12 words or fewer, in CAPITALS)
  announcements: [
    { at: 3, text: 'WELCOME TO THE LOST AND FOUND. DOORS CLOSE IN ONE MINUTE!' },
    { at: 16, text: 'FOUND: NINE HUNDRED ODD SOCKS. LOST: NINE HUNDRED ODD SOCKS.' },
    { at: 29, text: 'LOST: ONE BOLT. ANSWERS TO THE NAME BOLT.' },
    { at: 42, text: 'FOUND: ONE RUBBER DUCK. IT SEEMS VERY HAPPY HERE.' },
    { at: 50, text: 'TEN SECONDS LEFT! PLEASE TAKE YOUR JUNK WITH YOU.' },
  ],
  waves: [
    w(2, 'sock', 5, 'v', 'sway', MID),
    w(5, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 170, mirror: true, spacing: 70 }),
    w(9, 'windup', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(12, 'dust-bunny', 8, 'circle', 'sway', MID, { spacing: 72 }),
    w(16, 'sock', 5, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 75 }),
    w(20, 'boot', 1, 'single', 'hover', MID),
    w(24, 'dust-bunny', 7, 'v', 'sway', 200, { mirror: true }),
    w(28, 'windup', 3, 'v', 'zigzag', MID, { spacing: 120 }),
    w(32, 'sock', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(36, 'dust-bunny', 8, 'box', 'sway', MID, { spacing: 90 }),
    w(40, 'boot', 1, 'single', 'hover', MID),
    w(44, 'sock', 5, 'line', 'cross', OFF_LEFT, { y: 180, mirror: true, spacing: 75 }),
    w(48, 'dust-bunny', 8, 'circle', 'sway', MID, { spacing: 72 }),
    w(52, 'windup', 2, 'column', 'zigzag', 200, { mirror: true, spacing: 110 }),
    w(55, 'dust-bunny', 7, 'v', 'sway', MID),
  ],
};
