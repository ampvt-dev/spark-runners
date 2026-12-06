/**
 * SECRET LEVEL: The Odd Sock Drawer. A giant drawer full of odd socks, and
 * swarms of Dust Bunny Bots tumbling about in it.
 *
 * Opens when you scrap the Odd Drone in Junk Run (Rustfall 1).
 *
 * THE RULE IT BREAKS: a SCRAP RUSH. Most robots here never shoot, they just
 * swarm, and scrap counts triple until you clear it once (scrapBonus).
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, g, sp, w } from './helpers';

export const JUNK_DIMENSION_DRAWER: Level = {
  id: 'junk-dimension-drawer',
  name: 'The Odd Sock Drawer',
  world: 'junk-dimension',
  lengthSecs: 75,
  checkpoints: [],
  scenery: 'junk-dimension-drawer',
  music: 'junk-drawer',
  intro: 'A scrap rush! Triple scrap from every robot in here!',
  clearLine: 'So much scrap! And not one matching sock.',
  story: { before: 'junk-dimension-drawer-before', after: 'junk-dimension-drawer-after' },
  scrapBonus: 3,
  flyers: { enemies: ['junk-dimension-dust-bunny'], every: [1.5, 3], quietNear: 1 },
  // Things on the drawer floor: heaps of lost things to blast for triple scrap
  ground: [
    g(3, 'toy-heap', 170),
    g(12, 'toy-heap', 600),
    g(22, 'cushion-fort', 190),
    g(32, 'toy-heap', 600),
    g(44, 'toybox-turret', 180),
    g(56, 'toy-heap', 600),
  ],
  carriers: [{ at: 21, enemy: 'dust-bunny', boost: 'full-blast' }, { at: 53, enemy: 'boot', boost: 'zoom-juice' }],
  waves: [
    w(2, 'dust-bunny', 6, 'v', 'sway', MID),
    w(5, 'dust-bunny', 5, 'line', 'cross', OFF_LEFT, { y: 150, mirror: true, spacing: 70 }),
    ...sp.conveyor(9, 'dust-bunny', 4), // SET PIECE: Dust Bunnies roll down the middle in pairs, then split
    w(13, 'dust-bunny', 6, 'column', 'sway', 150, { mirror: true, spacing: 80 }),
    w(17, 'sock', 5, 'v', 'sway', MID),
    w(21, 'dust-bunny', 8, 'box', 'sway', MID, { spacing: 90 }),
    w(25, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 220, mirror: true, spacing: 70 }),
    w(29, 'windup', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(33, 'dust-bunny', 8, 'pincer', 'sway', MID, { spacing: 85 }),
    w(37, 'dust-bunny', 7, 'arc', 'sway', MID, { spacing: 80 }),
    w(41, 'sock', 4, 'column', 'sway', 200, { mirror: true, spacing: 90 }),
    ...sp.crossfire(45, 'dust-bunny', 4), // SET PIECE: Dust Bunnies criss-cross the screen
    w(49, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 70 }),
    w(53, 'boot', 1, 'single', 'hover', MID),
    ...sp.rush(57, 'dust-bunny', 4), // SET PIECE: Dust Bunnies sneak up from behind you!
    w(61, 'dust-bunny', 7, 'v', 'sway', 200, { mirror: true }),
    w(66, 'sock', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(70, 'dust-bunny', 8, 'circle', 'sway', MID, { spacing: 72 }),
  ],
};
