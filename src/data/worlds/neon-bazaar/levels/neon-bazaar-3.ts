/**
 * NEON BAZAAR 3: Midnight Madness. The big midnight sale in the market's
 * plaza: giant screens, wet tiles, a rainstorm and lightning. The robots
 * come thick and fast, and the Mega Register is waiting at the end.
 */
import type { Level } from '../../../types';
import { MID, STREET_LEFT, g, sp, w } from './helpers';

export const NEON_BAZAAR_3: Level = {
  id: 'neon-bazaar-3',
  name: 'Midnight Madness',
  world: 'neon-bazaar',
  lengthSecs: 160,
  checkpoints: [55, 110, 159],
  boss: 'neon-bazaar-mega-register',
  scenery: 'neon-bazaar-plaza',
  music: 'midnight-sale',
  intro: "Midnight Madness! Everything's on sale. Including danger, apparently.",
  clearLine: 'The Mega Register is closed! Out of order. Forever.',
  story: { before: 'neon-bazaar-3-before', after: 'neon-bazaar-3-after' },
  flyers: { enemies: ['neon-bazaar-tag', 'neon-bazaar-courier', 'neon-bazaar-spinner'], every: [2.8, 4.4], quietNear: 2 },
  announcements: [
    { at: 5, text: 'MIDNIGHT MADNESS! EVERYTHING HALF PRICE! ROBOTS FULL PRICE.' },
    { at: 40, text: 'BALLOONS ON SALE! FLOATING NOT INCLUDED.' },
    { at: 85, text: "TONIGHT ONLY: MYSTERY BOXES. EVEN WE DON'T KNOW!" },
    { at: 130, text: "CUSTOMER SERVICE IS CLOSED. ALSO OPEN. WE'RE NOT SURE." },
    { at: 155, text: 'ATTENTION: THE MEGA REGISTER IS NOW OPEN. RUN!' },
  ],
  // Things in the plaza, away from the street
  ground: [
    g(6, 'crate-stack', 590),
    g(26, 'sign-turret', 200),
    g(44, 'crate-stack', 580),
    g(62, 'robo-stall', 200),
    g(84, 'sign-turret', 580),
    g(108, 'crate-stack', 200),
    g(128, 'sign-turret', 580),
    g(144, 'crate-stack', 200),
  ],
  carriers: [{ at: 34, enemy: 'tag', boost: 'zoom-juice' }, { at: 124, enemy: 'vendor', boost: 'shimmer-shell' }],
  waves: [
    // --- The doors open: the shoppers rush in ---
    w(2, 'courier', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'tag', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(15, 'spinner', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(19, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    ...sp.crossfire(22, 'courier', 3), // SET PIECE: Couriers criss-cross the screen
    w(27, 'vendor', 1, 'single', 'hover', MID),
    w(28, 'tag', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(34, 'tag', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(38, 'cart', 2, 'column', 'ground', STREET_LEFT, { mirror: true, spacing: 200 }),
    w(42, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    ...sp.escort(47, 'auctioneer', 'tag', { guards: 8 }), // SET PIECE: an Auctioneer inside a ring of Price Tags
    w(51, 'spinner', 1, 'single', 'sway', 200, { mirror: true }),

    // --- Checkpoint 1 (55 s): the middle of the plaza ---
    w(58, 'vendor', 1, 'single', 'hover', MID),
    w(59, 'courier', 3, 'v', 'zigzag', 160, { mirror: true }),
    w(64, 'cart', 2, 'line', 'ground', MID, { spacing: 170 }),
    w(65, 'courier', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(70, 'tag', 6, 'pincer', 'sway', MID),
    w(75, 'spinner', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(80, 'tag', 5, 'v', 'dive', MID),
    w(81, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(86, 'courier', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(91, 'auctioneer', 1, 'single', 'hover', 220, { mirror: true }),
    w(92, 'tag', 5, 'v', 'sway', MID),
    ...sp.bombingRun(98, 'courier', 7, { from: 'right', every: 0.6 }), // SET PIECE: Couriers drop in one by one, right to left
    w(102, 'spinner', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(104, 'courier', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (110 s): the last rush before the register ---
    w(112, 'tag', 8, 'arc', 'sway', MID, { spacing: 80 }),
    w(116, 'spinner', 1, 'single', 'straight', MID),
    w(117, 'courier', 3, 'v', 'zigzag', 200, { mirror: true }),
    w(122, 'cart', 2, 'column', 'ground', STREET_LEFT, { mirror: true, spacing: 200 }),
    w(124, 'vendor', 1, 'single', 'hover', MID),
    w(130, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(135, 'tag', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(138, 'auctioneer', 1, 'single', 'hover', MID),
    w(140, 'tag', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(143, 'spinner', 1, 'single', 'sway', 220, { mirror: true }),
    w(148, 'courier', 8, 'circle', 'straight', MID, { spacing: 75 }),

    // --- 160 s: the Mega Register (checkpoint just before it) ---
  ],
};
