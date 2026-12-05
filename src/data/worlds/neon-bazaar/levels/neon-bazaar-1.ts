/**
 * NEON BAZAAR 1: Rooftop Run. Touchdown on the rooftops of the night market:
 * air vents, water tanks and buzzing neon signs, with a dark street far
 * below. Every Neon Bazaar robot says hello (and tries to sell you something).
 */
import type { Level } from '../../../types';
import { MID, STREET_LEFT, w } from './helpers';

export const NEON_BAZAAR_1: Level = {
  id: 'neon-bazaar-1',
  name: 'Rooftop Run',
  world: 'neon-bazaar',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'neon-bazaar-rooftops',
  music: 'neon-bazaar',
  intro: 'Neon Bazaar! So many lights. My eyes are doing cartwheels.',
  clearLine: "Rooftops cleared! And I didn't buy a single thing.",
  story: { before: 'neon-bazaar-1-before', after: 'neon-bazaar-1-after' },
  flyers: { enemies: ['neon-bazaar-tag', 'neon-bazaar-courier'], every: [3, 5], quietNear: 2 },
  // The market's loudspeaker (shown at the top of the screen)
  announcements: [
    { at: 8, text: 'ATTENTION SHOPPERS! A TAPE SHIP HAS ENTERED THE MARKET.' },
    { at: 45, text: 'TODAY ONLY: SLIGHTLY USED BOLTS. ONLY SLIGHTLY!' },
    { at: 100, text: 'REMINDER: PLEASE DO NOT FEED THE VENDING BOTS.' },
    { at: 160, text: 'LOST AND FOUND: ONE LEFT SOCK. VERY LONELY.' },
  ],
  waves: [
    // --- Touchdown: Price Tags learn to fly in formation ---
    w(2, 'tag', 4, 'line', 'sway', MID, { spacing: 120 }),
    w(6, 'tag', 5, 'v', 'sway', MID),
    w(10, 'courier', 5, 'v', 'swoop', 200, { mirror: true }),
    w(15, 'tag', 3, 'column', 'sway', 200, { mirror: true, spacing: 100 }),
    w(19, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(23, 'courier', 6, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(28, 'spinner', 1, 'single', 'straight', MID),
    w(32, 'tag', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(37, 'courier', 3, 'v', 'swoop', 150, { mirror: true }),
    w(41, 'vendor', 1, 'single', 'hover', MID),
    w(42, 'tag', 2, 'column', 'sway', 150, { mirror: true, spacing: 110 }),
    w(47, 'spinner', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(51, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(55, 'cart', 2, 'column', 'ground', STREET_LEFT, { mirror: true, spacing: 200 }),

    // --- Checkpoint 1 (60 s): over the busy rooftops ---
    w(62, 'auctioneer', 1, 'single', 'hover', MID),
    w(63, 'tag', 3, 'v', 'sway', 170, { mirror: true }),
    w(68, 'courier', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(73, 'spinner', 1, 'single', 'sway', 230, { mirror: true }),
    w(78, 'tag', 5, 'v', 'sway', MID),
    w(79, 'courier', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(85, 'tag', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(90, 'vendor', 1, 'single', 'hover', MID),
    w(96, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(97, 'courier', 5, 'v', 'swoop', 200, { mirror: true }),
    w(103, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(108, 'spinner', 2, 'line', 'straight', MID, { spacing: 320 }),
    w(112, 'spinner', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(116, 'tag', 4, 'line', 'dive', MID, { spacing: 140 }),

    // --- Checkpoint 2 (120 s): the big finish, under the brightest signs ---
    w(122, 'tag', 5, 'line', 'sway', MID, { spacing: 130 }),
    w(123, 'spinner', 1, 'single', 'straight', MID),
    w(128, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(134, 'vendor', 1, 'single', 'hover', MID),
    w(135, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(141, 'tag', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(145, 'spinner', 1, 'single', 'sway', 170, { mirror: true }),
    w(150, 'courier', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(156, 'auctioneer', 1, 'single', 'hover', MID),
    w(157, 'tag', 3, 'v', 'sway', 160, { mirror: true }),
    w(162, 'courier', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(167, 'vendor', 1, 'single', 'hover', MID),
    w(172, 'tag', 7, 'arc', 'sway', MID, { spacing: 90 }),
  ],
};
