/**
 * NULL CITADEL 4: The Throne Room. The very last level! The grandest carpet
 * of all, banners and statues in perfect rows, papers fluttering down.
 * A short dash past Null's best robots, then the FINAL boss: Emperor Null.
 * Beat him here and the campaign is beaten (FINAL_LEVEL in src/systems/unlocks.ts).
 */
import type { Level } from '../../../types';
import { CARPET_LEFT, MID, OFF_LEFT, g, sp, w } from './helpers';

export const NULL_CITADEL_4: Level = {
  id: 'null-citadel-4',
  name: 'The Throne Room',
  world: 'null-citadel',
  lengthSecs: 90,
  checkpoints: [45, 89],
  boss: 'null-citadel-emperor-null',
  scenery: 'null-citadel-throne',
  music: 'throne-room',
  intro: 'The Throne Room. Wipe your feet. Oh wait, we fly.',
  clearLine: 'We beat Emperor Null! Wait... why is he blinking?',
  story: { before: 'null-citadel-4-before', after: 'null-citadel-4-after' },
  flyers: { enemies: ['null-citadel-stapler', 'null-citadel-tidy'], every: [2.6, 4.2], quietNear: 2 },
  announcements: [
    { at: 4, text: 'ALL RISE FOR EMPEROR NULL. RISE NEATLY, PLEASE.' },
    { at: 40, text: 'THE THRONE ROOM HAS BEEN DUSTED FOUR HUNDRED TIMES TODAY.' },
    { at: 78, text: 'EMPEROR NULL WILL SEE YOU NOW. PLEASE FORM ONE LINE.' },
  ],
  // Things beside the long carpet (the left side stays clear while the Memory Chip floats by)
  ground: [
    g(5, 'cog-heap', 590),
    g(16, 'stamp-turret', 200),
    g(30, 'cog-heap', 190),
    g(44, 'pillbox', 580),
    g(60, 'stamp-turret', 200),
    g(72, 'cog-heap', 580),
  ],
  carriers: [{ at: 41, enemy: 'alarm', boost: 'zoom-juice' }, { at: 76, enemy: 'tidy', boost: 'full-blast' }],
  waves: [
    // --- Down the long carpet to the throne ---
    w(2, 'tidy', 7, 'v', 'sway', MID),
    w(6, 'crawler', 7, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 72 }),
    w(10, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(14, 'cog', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(17, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(18, 'alarm', 1, 'single', 'tick', MID),
    w(23, 'stapler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.wall(28, 'tidy', 270, { places: 7 }), // SET PIECE: a neat wall of Tidy-Bots with one gap
    w(33, 'cog', 1, 'single', 'sway', 200, { mirror: true }),
    w(37, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 75 }),
    w(41, 'alarm', 1, 'single', 'tick', MID),

    // --- Checkpoint 1 (45 s): between the statues (a Memory Chip floats by here) ---
    ...sp.crossfire(47, 'stapler', 3), // SET PIECE: Staplers criss-cross the screen
    w(52, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(54, 'tidy', 6, 'pincer', 'sway', MID),
    w(59, 'cog', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'tidy', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(65, 'alarm', 1, 'single', 'tick', MID),
    w(66, 'stapler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    ...sp.ambush(72, 'crawler', 7), // SET PIECE: Crawlers jump out from both sides at once
    w(76, 'tidy', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(79, 'stapler', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: Emperor Null (checkpoint just before him) ---
  ],
};
