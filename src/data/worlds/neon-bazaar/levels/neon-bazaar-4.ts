/**
 * NEON BAZAAR 4: Billboard Sky. High above the market, between the tallest
 * towers and their giant billboards. A short dash past the sky guards,
 * then the world's boss: the Ad-Bot Blimp.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const NEON_BAZAAR_4: Level = {
  id: 'neon-bazaar-4',
  name: 'Billboard Sky',
  world: 'neon-bazaar',
  lengthSecs: 90,
  checkpoints: [45, 89],
  boss: 'neon-bazaar-ad-bot-blimp',
  scenery: 'neon-bazaar-towers',
  music: 'billboard-sky',
  intro: 'Up above the billboards. Somebody turn down that music!',
  clearLine: 'The Blimp popped! Best deal of the whole day!',
  story: { before: 'neon-bazaar-4-before', after: 'neon-bazaar-4-after' },
  flyers: { enemies: ['neon-bazaar-courier', 'neon-bazaar-tag'], every: [2.8, 4.4], quietNear: 2 },
  announcements: [
    { at: 4, text: 'THIS SKY IS BROUGHT TO YOU BY EMPEROR NULL. BUY NULL!' },
    { at: 40, text: 'THE BLIMP IS NOT FOR SALE. WE ASKED.' },
    { at: 80, text: 'PLEASE KEEP YOUR HANDS INSIDE THE TAPE SHIP AT ALL TIMES.' },
  ],
  waves: [
    // --- Up past the rooftops (no Cart Tanks up here: we're too high) ---
    w(2, 'tag', 7, 'v', 'sway', MID),
    w(6, 'courier', 5, 'v', 'swoop', 200, { mirror: true }),
    w(10, 'spinner', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(13, 'tag', 2, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(18, 'vendor', 1, 'single', 'hover', 220, { mirror: true }),
    w(22, 'auctioneer', 1, 'single', 'hover', MID),
    w(23, 'courier', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(29, 'tag', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(34, 'spinner', 1, 'single', 'sway', 200, { mirror: true }),
    w(37, 'courier', 3, 'v', 'zigzag', 190, { mirror: true }),
    w(41, 'vendor', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (45 s): among the billboards ---
    w(47, 'courier', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(52, 'auctioneer', 1, 'single', 'hover', 210, { mirror: true }),
    w(54, 'tag', 6, 'pincer', 'sway', MID),
    w(59, 'spinner', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(60, 'tag', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(66, 'vendor', 1, 'single', 'hover', MID),
    w(67, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(73, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(77, 'auctioneer', 1, 'single', 'hover', MID),
    w(79, 'courier', 3, 'v', 'zigzag', 160, { mirror: true }),

    // --- 90 s: the Ad-Bot Blimp (checkpoint just before it) ---
  ],
};
