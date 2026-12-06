/**
 * SECRET LEVEL: the Secret Shop. A dusty old shop hidden behind the market,
 * with crates, shelves and treasure everywhere. Long ago, Null shopped here...
 *
 * Opens when you scrap the four flying letters (O, P, E, N) on Market Lanes.
 * Like the other treasure levels it's a short run: double scrap until you
 * clear it (scrapBonus). Rustfall's shiny Glint Drones are hiding in the
 * shelves, and the Vending Bots here pay out jackpots.
 * It's indoors, so there's no rain.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const NEON_BAZAAR_SHOP: Level = {
  id: 'neon-bazaar-shop',
  name: 'The Secret Shop',
  world: 'neon-bazaar',
  lengthSecs: 80,
  checkpoints: [],
  scenery: 'neon-bazaar-shop',
  music: 'bazaar-lanes',
  intro: 'A secret shop, full of treasure! Grab it all!',
  clearLine: 'We cleaned out the shop! Do we get a receipt?',
  story: { before: 'neon-bazaar-shop-before', after: 'neon-bazaar-shop-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'neon-bazaar-tag'], every: [2, 3.5], quietNear: 1 },
  announcements: [
    { at: 3, text: "PSST. SECRET SALE. DON'T TELL THE OTHER SHOPPERS." },
    { at: 60, text: 'SHOP CLOSING SOON. PLEASE TAKE ALL THE SCRAP. REALLY.' },
  ],
  // Things on the shop floor: lots of Crate Stacks to blast for double scrap
  ground: [
    g(4, 'crate-stack', 180),
    g(14, 'crate-stack', 600),
    g(24, 'robo-stall', 190),
    g(34, 'crate-stack', 600),
    g(50, 'sign-turret', 190),
    g(58, 'crate-stack', 600),
  ],
  carriers: [{ at: 16, enemy: 'vendor', boost: 'full-blast' }, { at: 47, enemy: 'tag', boost: 'zoom-juice' }],
  waves: [
    w(2, 'tag', 6, 'v', 'sway', MID),
    w(6, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    ...sp.conveyor(11, 'courier', 3), // SET PIECE: Couriers roll down the middle in pairs, then split
    w(16, 'vendor', 1, 'single', 'hover', 200, { mirror: true }),
    w(23, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'courier', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(35, 'spinner', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(41, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(47, 'tag', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(53, 'auctioneer', 1, 'single', 'hover', MID),
    w(58, 'rustfall-glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    ...sp.crossfire(64, 'courier', 4), // SET PIECE: Couriers criss-cross the screen
    w(70, 'vendor', 1, 'single', 'hover', MID),
    w(71, 'rustfall-glint', 4, 'column', 'zigzag', 140, { mirror: true, spacing: 90 }),
  ],
};
