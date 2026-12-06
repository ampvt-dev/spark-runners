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
 * Gun spots (`at`) and parts are measured from his middle; +y is down, toward you.
 * They match his side brushes and the dust hole under his nose.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Phase 1: his spinning side brushes are WEAK POINTS: shoot them off before
 *     his middle can be hurt. He zooms forward like a robot vacuum (a CHARGE).
 *   Phase 2: he pushes a wall of lint down the lanes (a SWEEP).
 *   Phase 3: his burst bag DROPS lint balls that pop.
 */
import type { Boss, BossPart } from '../../types';

/** Sir Lintsalot's wall of lint: fluffy grey-lilac. */
const LINT_WALL = 0xcfc6e0;

/**
 * His two spinning side brushes, as PARTS. Weak points: they guard his middle.
 * Each one fires its own aimed shot, so shooting one off means fewer shots.
 */
const BRUSH_PARTS: BossPart[] = [
  {
    id: 'brush-left',
    sprite: 'bosspart-junk-dimension-brush',
    x: -69, // on the brush drawn on its left side
    y: 67,
    hitRadius: 26,
    share: 0.13,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'aimed', every: [1.6, 2.2], bulletSpeed: 300 },
  },
  {
    id: 'brush-right',
    sprite: 'bosspart-junk-dimension-brush',
    x: 69,
    y: 67,
    hitRadius: 26,
    share: 0.13,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    flip: true,
    attack: { kind: 'aimed', every: [1.6, 2.2], bulletSpeed: 300 },
  },
];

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
        line: 'Shoot off his spinning brushes first! Then his middle!',
        parts: BRUSH_PARTS, // weak points: his aimed shots come from them
        attacks: [
          { kind: 'spiral', every: [0.3, 0.3], bulletSpeed: 170, arms: 3, turn: 15 },
          { kind: 'summon', every: [8, 10], enemy: 'junk-dimension-dust-bunny', count: 5, formation: 'v', path: 'sway' },
          // Signature move: he zooms straight forward like a robot vacuum, then backs up
          { kind: 'charge', every: [7, 9], say: 'He zooms forward like a robot vacuum! Out of his lane!' },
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
          // He pushes a wall of lint down the lanes
          { kind: 'sweep', every: [7, 9], gap: 200, color: LINT_WALL, say: 'A wall of lint! Fly through the gap!' },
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
          // Lint balls fall out of his burst bag, blink, and pop
          { kind: 'drop', every: [7, 9], sprite: 'bosspart-junk-dimension-lint', count: 3, shots: 6, say: 'Lint balls! They pop, so keep back!' },
        ],
      },
    ],
  },
];
