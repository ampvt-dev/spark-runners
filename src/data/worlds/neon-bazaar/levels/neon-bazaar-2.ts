/**
 * NEON BAZAAR 2: Market Lanes. Down among the crowded stalls: striped
 * awnings, hover-carts and puddles shining with neon. Cart Tanks race
 * down the street, and Vending Bots try to sell you soda.
 *
 * SECRET: a hidden shop's sign has come loose. Its four neon letters,
 * O, P, E and N, zip across the top of the screen one at a time (tags
 * letter-o to letter-n). They never shoot, but they're quick! Scrap all four
 * in one go and the sign says OPEN: the Secret Shop opens on the map.
 * (Rustfall's secret is chasing shiny drones and Frostline's is towers at
 * the edges; this one is about spotting a fast flier and being quick.)
 */
import type { Level } from '../../../types';
import { LETTER_X, LETTER_Y, MID, STREET_LEFT, g, sp, w } from './helpers';

export const NEON_BAZAAR_2: Level = {
  id: 'neon-bazaar-2',
  name: 'Market Lanes',
  world: 'neon-bazaar',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'neon-bazaar-lanes',
  music: 'bazaar-lanes',
  intro: "Market Lanes. Stay close. And don't touch anything shiny.",
  clearLine: 'We beat the rush! The shopping rush, I mean.',
  story: { before: 'neon-bazaar-2-before', after: 'neon-bazaar-2-after' },
  secrets: [
    {
      id: 'neon-bazaar-2-letters',
      kind: 'destroyTagged',
      tags: ['letter-o', 'letter-p', 'letter-e', 'letter-n'],
      destination: 'neon-bazaar-shop',
      hint: {
        cadet: 'Scrap the 4 flying letters on Market Lanes: O, P, E, N.',
        ace: 'A loose sign zips by. Spell what a shop says.',
      },
    },
  ],
  tagHints: {
    'letter-o': 'A flying neon letter O! Quick, scrap it!',
    'letter-p': "A letter P! That's two letters!",
    'letter-e': 'Letter E! What are they spelling?',
    'letter-n': 'The letter N! O, P, E, N... Get it!',
  },
  flyers: { enemies: ['neon-bazaar-courier', 'neon-bazaar-tag'], every: [3, 4.8], quietNear: 2 },
  announcements: [
    { at: 6, text: "WELCOME TO MARKET LANES! MIND THE CARTS. THEY DON'T MIND YOU." },
    { at: 50, text: 'NEW! SQUARE WHEELS, FOR ROBOTS WHO HATE ROLLING.' },
    { at: 110, text: 'WARNING: PRICES ARE FALLING. PLEASE STAND BACK.' },
    { at: 165, text: 'THE MARKET CLOSES NEVER. THANK YOU FOR SHOPPING!' },
  ],
  // Things on the market floor, away from the street (set pieces stay clear of the flying letters)
  ground: [
    g(8, 'crate-stack', 200),
    g(24, 'sign-turret', 580),
    g(46, 'crate-stack', 580),
    g(66, 'robo-stall', 200),
    g(88, 'sign-turret', 580),
    g(108, 'crate-stack', 200),
    g(136, 'sign-turret', 200),
    g(158, 'crate-stack', 580),
  ],
  carriers: [{ at: 23, enemy: 'tag', boost: 'shimmer-shell' }, { at: 91, enemy: 'vendor', boost: 'full-blast' }],
  waves: [
    // --- Into the lanes ---
    w(2, 'courier', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'tag', 6, 'v', 'sway', MID),
    w(10, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(14, 'courier', 6, 'circle', 'straight', MID, { spacing: 70 }),
    w(16, 'letter-o', 1, 'single', 'cross', LETTER_X, { y: LETTER_Y, tag: 'letter-o' }),
    w(19, 'spinner', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(23, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(28, 'courier', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    ...sp.snipers(33, 'spinner', 'courier', { snipers: 2, swoopers: 4 }), // SET PIECE: Sign Spinners park at both edges while Couriers swoop
    w(40, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(44, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(49, 'spinner', 1, 'single', 'sway', 230, { mirror: true }),
    w(53, 'tag', 4, 'line', 'dive', MID, { spacing: 140 }),
    w(56, 'auctioneer', 1, 'single', 'hover', MID),
    w(58, 'letter-p', 1, 'single', 'cross', LETTER_X, { y: LETTER_Y + 40, tag: 'letter-p' }),

    // --- Checkpoint 1 (60 s): the busiest lane in the market ---
    w(63, 'tag', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(68, 'cart', 2, 'line', 'ground', MID, { spacing: 170 }),
    ...sp.crossfire(70, 'courier', 3), // SET PIECE: Couriers criss-cross the screen
    w(75, 'tag', 2, 'line', 'dive', 200, { mirror: true, spacing: 120 }),
    w(80, 'spinner', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(86, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(91, 'vendor', 1, 'single', 'hover', MID),
    w(92, 'tag', 3, 'column', 'sway', MID, { spacing: 100 }),
    w(99, 'letter-e', 1, 'single', 'cross', LETTER_X, { y: LETTER_Y, tag: 'letter-e' }),
    w(101, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(104, 'courier', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(109, 'tag', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(113, 'auctioneer', 1, 'single', 'hover', MID),
    w(116, 'courier', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),

    // --- Checkpoint 2 (120 s): out the far end of the market ---
    w(123, 'tag', 5, 'v', 'dive', MID),
    w(124, 'cart', 1, 'single', 'ground', STREET_LEFT, { mirror: true }),
    w(128, 'courier', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(133, 'vendor', 1, 'single', 'hover', MID),
    w(134, 'tag', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(140, 'spinner', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(144, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(147, 'letter-n', 1, 'single', 'cross', LETTER_X, { y: LETTER_Y + 20, tag: 'letter-n' }),
    ...sp.wall(151, 'tag', 260, { places: 9 }), // SET PIECE: a wall of Price Tags with one gap
    w(156, 'cart', 2, 'column', 'ground', STREET_LEFT, { mirror: true, spacing: 200 }),
    w(160, 'courier', 3, 'v', 'zigzag', 170, { mirror: true }),
    w(164, 'spinner', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(170, 'tag', 7, 'v', 'sway', MID),
  ],
};
