/**
 * NULL CITADEL 3: The Clock Tower. Inside the station's giant clock: brass
 * gears turning under a glass floor, pendulums swinging, bells. Alarm Clocks
 * tick forward one step at a time, and the Cuckoo Clock waits at the end.
 */
import type { Level } from '../../../types';
import { CARPET_LEFT, MID, OFF_LEFT, w } from './helpers';

export const NULL_CITADEL_3: Level = {
  id: 'null-citadel-3',
  name: 'The Clock Tower',
  world: 'null-citadel',
  lengthSecs: 160,
  checkpoints: [55, 110, 159],
  boss: 'null-citadel-cuckoo-clock',
  scenery: 'null-citadel-clock',
  music: 'clock-tower',
  intro: 'Giant gears everywhere! Try not to get wound up.',
  clearLine: "The Cuckoo Clock is stopped! Now it's always nap time.",
  story: { before: 'null-citadel-3-before', after: 'null-citadel-3-after' },
  flyers: { enemies: ['null-citadel-tidy', 'null-citadel-stapler', 'null-citadel-cog'], every: [2.8, 4.4], quietNear: 2 },
  announcements: [
    { at: 5, text: 'THE TIME IS EXACTLY NOW. IT IS ALWAYS EXACTLY NOW.' },
    { at: 45, text: 'REMINDER: LUNCH IS AT NOON. NOT ONE SECOND LATER.' },
    { at: 95, text: 'THE CUCKOO BIRD HAS BEEN ASKED TO BE QUIETER. IT REFUSED.' },
    { at: 150, text: "ATTENTION: IT IS CUCKOO O'CLOCK. PLEASE PANIC NEATLY." },
  ],
  waves: [
    // --- Up into the clockwork: steady ticking ---
    w(2, 'tidy', 5, 'v', 'sway', MID),
    w(6, 'cog', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(10, 'stapler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(14, 'alarm', 1, 'single', 'tick', MID),
    w(15, 'tidy', 3, 'column', 'sway', 160, { mirror: true, spacing: 100 }),
    w(20, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 75 }),
    w(25, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(26, 'stapler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(31, 'tidy', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(36, 'alarm', 1, 'single', 'tick', 230, { mirror: true }),
    w(41, 'cog', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(46, 'stapler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(51, 'tidy', 6, 'pincer', 'sway', MID, { spacing: 90 }),

    // --- Checkpoint 1 (55 s): among the biggest gears ---
    w(57, 'alarm', 1, 'single', 'tick', MID),
    w(58, 'crawler', 7, 'line', 'cross', OFF_LEFT, { y: 170, mirror: true, spacing: 72 }),
    w(63, 'cog', 1, 'single', 'sway', 220, { mirror: true }),
    w(67, 'stapler', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(72, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(73, 'tidy', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(79, 'alarm', 1, 'single', 'tick', MID),
    w(84, 'stapler', 5, 'v', 'zigzag', 190, { mirror: true }),
    w(89, 'cog', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(93, 'tidy', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(98, 'crawler', 6, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 75 }),
    w(103, 'alarm', 1, 'single', 'tick', MID),
    w(104, 'stapler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (110 s): the bell chamber, right under the clock face ---
    w(112, 'tidy', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(116, 'cog', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(121, 'cabinet', 1, 'single', 'ground', CARPET_LEFT, { mirror: true }),
    w(122, 'stapler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(127, 'alarm', 1, 'single', 'tick', 230, { mirror: true }),
    w(132, 'crawler', 7, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 72 }),
    w(137, 'tidy', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(141, 'cog', 1, 'single', 'sway', 200, { mirror: true }),
    w(145, 'stapler', 6, 'circle', 'straight', MID, { spacing: 70 }),

    // --- 160 s: the Cuckoo Clock (checkpoint just before it) ---
  ],
};
