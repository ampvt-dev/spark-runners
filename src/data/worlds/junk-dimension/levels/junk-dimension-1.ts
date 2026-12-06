/**
 * JUNK DIMENSION 1: The Lost Sock Nebula. The only level on the Junk
 * Dimension's trail: a drift through the void, then Sir Lintsalot.
 *
 * THE RULE IT BREAKS: the void has sideways currents. Lots of robots drift
 * in from the LEFT and RIGHT edges (the 'cross' path), not just from the top.
 */
import type { Level } from '../../../types';
import { MID, OFF_LEFT, g, sp, w } from './helpers';

export const JUNK_DIMENSION_1: Level = {
  id: 'junk-dimension-1',
  name: 'The Lost Sock Nebula',
  world: 'junk-dimension',
  lengthSecs: 100,
  checkpoints: [50, 99],
  scenery: 'junk-dimension-nebula',
  music: 'junk-dimension',
  boss: 'junk-dimension-vacuum',
  intro: 'The Junk Dimension! Everything Null tidied away ends up here.',
  clearLine: "The vacuum is scrap! I'll never complain about chores again.",
  story: { before: 'junk-dimension-1-before', after: 'junk-dimension-1-after' },
  flyers: { enemies: ['junk-dimension-sock', 'junk-dimension-dust-bunny'], every: [3.5, 5.5], quietNear: 2 },
  // Things floating on the floor of lost things: heaps, Toy Box Turrets and a Cushion Fort
  ground: [
    g(5, 'toy-heap', 590),
    g(18, 'toybox-turret', 200),
    g(34, 'toy-heap', 580),
    g(48, 'cushion-fort', 200),
    g(62, 'toybox-turret', 580),
    g(80, 'toy-heap', 200),
  ],
  carriers: [{ at: 20, enemy: 'sock', boost: 'zoom-juice' }, { at: 78, enemy: 'boot', boost: 'full-blast' }],
  waves: [
    // --- Drifting in: socks on the currents ---
    w(2, 'sock', 5, 'v', 'sway', MID),
    w(6, 'sock', 5, 'line', 'cross', OFF_LEFT, { y: 140, mirror: true, spacing: 75 }),
    w(11, 'dust-bunny', 6, 'circle', 'sway', MID, { spacing: 70 }),
    w(15, 'windup', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(20, 'sock', 5, 'line', 'cross', OFF_LEFT, { y: 200, mirror: true, spacing: 75 }),
    ...sp.escort(25, 'boot', 'sock'), // SET PIECE: a Boot Bot inside a ring of Odd Socks
    w(35, 'windup', 2, 'column', 'zigzag', 220, { mirror: true, spacing: 110 }),
    ...sp.crossfire(40, 'sock', 3), // SET PIECE: Odd Socks criss-cross the screen
    w(45, 'dust-bunny', 6, 'line', 'cross', OFF_LEFT, { y: 120, mirror: true, spacing: 70 }),

    // --- Checkpoint 1 (50 s): deeper into the junk ---
    w(53, 'boot', 1, 'single', 'hover', 230, { mirror: true }),
    w(58, 'sock', 5, 'line', 'cross', OFF_LEFT, { y: 160, mirror: true, spacing: 75 }),
    w(63, 'windup', 3, 'v', 'zigzag', MID, { spacing: 120 }),
    ...sp.ambush(68, 'dust-bunny', 4), // SET PIECE: Dust Bunnies jump out from both sides at once
    w(73, 'sock', 4, 'column', 'sway', 160, { mirror: true, spacing: 90 }),
    w(78, 'boot', 1, 'single', 'hover', MID),
    w(82, 'windup', 2, 'line', 'zigzag', MID, { spacing: 300 }),
    w(86, 'sock', 6, 'line', 'cross', OFF_LEFT, { y: 130, mirror: true, spacing: 72 }),
    w(91, 'dust-bunny', 7, 'v', 'sway', MID),
    // --- Checkpoint 2 (99 s), then Sir Lintsalot ---
  ],
};
