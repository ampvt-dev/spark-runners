/**
 * THE BOSS: Sir Lintsalot, a giant robot vacuum cleaner. Emperor Null made
 * him the "tidy-up knight" of the Junk Dimension, and he takes the job VERY
 * seriously. Knock out one phase's armor and he changes what he does.
 *
 *   Phase 1, Tidy Up:    his side brushes spin, flinging shots round and round,
 *                        and he shoos out Dust Bunny Bots.
 *   Phase 2, Super Suck: he PULLS you toward him (positive `pull`), puffs
 *                        rings of shots and calls in Sock Bots.
 *   Phase 3, Bag Full:   his dust bag bursts! He BLOWS you away (negative
 *                        `pull`), and everything comes out at once.
 *
 * He's the size of a mini-boss (his picture is round, about 224 across),
 * but he's this world's big boss, so he gets three phases.
 * Gun spots (`at`) are measured from his middle; +y is down, toward you.
 * They match his side brushes and the dust hole under his nose.
 */
import type { Boss } from '../../types';

/** The left and right spinning side brushes. */
const BRUSHES = [
  { x: -70, y: 80 },
  { x: 70, y: 80 },
];
/** The dust hole at the front. */
const NOZZLE = [{ x: 0, y: 60 }];

export const JUNK_DIMENSION_BOSSES: Boss[] = [
  {
    id: 'junk-dimension-vacuum',
    name: 'Sir Lintsalot',
    hitRadius: 95,
    scrap: 450,
    music: 'lintsalot',
    intro: 'A giant robot vacuum! Sir Lintsalot, the tidy-up knight!',
    phases: [
      {
        // Tidy Up: brushes spinning, shots twirling out
        armor: 140,
        sprite: 'enemy-secret-vacuum',
        move: { y: 200, range: 200, rate: 0.6 },
        line: 'His brushes fling shots everywhere! Weave through the gaps!',
        attacks: [
          { kind: 'spiral', every: [0.3, 0.3], bulletSpeed: 170, arms: 3, turn: 15 },
          { kind: 'aimed', every: [1.6, 2.2], bulletSpeed: 300, at: BRUSHES },
          { kind: 'summon', every: [8, 10], enemy: 'junk-dimension-dust-bunny', count: 5, formation: 'v', path: 'sway' },
        ],
      },
      {
        // Super Suck: pulls you in, puffs rings
        armor: 160,
        sprite: 'enemy-secret-vacuum',
        move: { y: 210, range: 230, rate: 0.75 },
        pull: 45, // positive: sucks you TOWARD him
        line: "Super suck mode! He's pulling us in. Fly away!",
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 190, count: 14 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 320, at: NOZZLE },
          { kind: 'summon', every: [9, 11], enemy: 'junk-dimension-sock', count: 3, formation: 'line', path: 'sway' },
        ],
      },
      {
        // Bag Full: the dust bag bursts and blows you away
        armor: 180,
        sprite: 'enemy-secret-vacuum',
        move: { y: 190, range: 240, rate: 0.9 },
        pull: -55, // negative: pushes you AWAY, so fly toward him
        line: 'His dust bag burst! Lint everywhere! Push through!',
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 180, arms: 3, turn: 19 },
          { kind: 'spread', every: [2.2, 2.8], bulletSpeed: 260, count: 3, angle: 14, at: BRUSHES },
          { kind: 'summon', every: [10, 12], enemy: 'junk-dimension-dust-bunny', count: 4, formation: 'line', path: 'sway' },
        ],
      },
    ],
  },
];
