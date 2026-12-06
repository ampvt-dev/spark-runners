/**
 * BOSSES: Coral Deep's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Octo-Mop (mini-boss, Shipwreck Shoals): a giant robot with eight mop arms,
 *     scrubbing the old shipwreck. Phase 1 its whirlpool PULLS you in;
 *     phase 2 is the rinse cycle, and it PUSHES you away (negative `pull`).
 *   Tide Dredger (boss, The Bubbling Vents): a huge machine vacuuming the sea
 *     floor. It opens its nozzle and sucks you in, then it clogs, leaks, and
 *     sprays you away.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Octo-Mop: one mop arm reaches way out on a chain (a LUNGE). Swim aside!
 *   Tide Dredger: its two claw scoops are WEAK POINTS: shoot them off before
 *     its middle can be hurt. It dumps barnacle mines that pop (a DROP),
 *     blows a wall of bubbles down the lanes (a SWEEP), and when it's
 *     clogged it CHARGES at you.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) and parts are measured from the boss's middle; +y is down, toward you.
 * They match the pictures in looks/bosses.ts, so move both together.
 */
import type { Boss, BossPart } from '../../types';

/** The Tide Dredger's wall of bubbles: pale sea blue. */
const BUBBLE_WALL = 0x8fe9ff;
/** The barnacle mines the Tide Dredger dumps (Emperor Null borrows them too). */
const BARNACLE_MINE = 'bosspart-coral-deep-barnacle';

/**
 * The Tide Dredger's claw scoops. Weak points: they guard its middle.
 * Each one fires its own fan of shots, so shooting one off means fewer shots.
 */
const CLAW_SCOOPS: BossPart[] = [
  {
    id: 'claw-left',
    sprite: 'bosspart-coral-deep-claw',
    x: -132, // on the claw drawn on its left arm
    y: 106,
    hitRadius: 40,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'spread', every: [1.7, 2.3], bulletSpeed: 260, count: 4, angle: 12 },
  },
  {
    id: 'claw-right',
    sprite: 'bosspart-coral-deep-claw',
    x: 132,
    y: 106,
    hitRadius: 40,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    flip: true,
    attack: { kind: 'spread', every: [1.7, 2.3], bulletSpeed: 260, count: 4, angle: 12 },
  },
];

export const CORAL_DEEP_BOSSES: Boss[] = [
  {
    id: 'coral-deep-octo-mop',
    name: 'Octo-Mop',
    hitRadius: 90,
    scrap: 280,
    intro: "It's Octo-Mop! Eight arms of pure scrubbing!",
    phases: [
      {
        // Mop spin: a whirlpool that drags you toward it, and soapy shots spinning out
        armor: 110,
        sprite: 'miniboss-coral-deep-octo-mop',
        move: { y: 190, range: 200, rate: 0.6 },
        pull: 40, // positive: the whirlpool pulls you TOWARD it
        line: 'Its whirlpool pulls us in! Pull away and shoot!',
        attacks: [
          { kind: 'spiral', every: [0.24, 0.24], bulletSpeed: 180, arms: 4, turn: 17 },
          { kind: 'aimed', every: [1.4, 1.8], bulletSpeed: 320, at: [{ x: -70, y: 80 }, { x: 70, y: 80 }] },
          // Signature move: one mop arm reaches way out on a chain, then pulls back
          { kind: 'lunge', every: [6, 8], reach: 520, sprite: 'bosspart-coral-deep-mop', from: { x: 0, y: 60 }, say: 'A mop arm reaches out! Swim out of the way!' },
        ],
      },
      {
        // Rinse cycle: it blows you AWAY, sprays rings, and calls in Puffer Bots
        armor: 120,
        sprite: 'miniboss-coral-deep-octo-mop',
        move: { y: 200, range: 240, rate: 0.85 },
        pull: -70, // negative: it pushes you away, so fly toward it
        line: "Rinse cycle! Now it's pushing us away!",
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 190, count: 14 },
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 280, count: 5, angle: 12 },
          { kind: 'summon', every: [9, 11], enemy: 'coral-deep-puffer', count: 2, formation: 'line', path: 'sway' },
          { kind: 'lunge', every: [5, 6.5], reach: 560, sprite: 'bosspart-coral-deep-mop', from: { x: 0, y: 60 } },
        ],
      },
    ],
  },
  {
    id: 'coral-deep-tide-dredger',
    name: 'Tide Dredger',
    hitRadius: 155,
    scrap: 560,
    music: 'dredger',
    intro: "The Tide Dredger! It's vacuuming the whole sea floor!",
    phases: [
      {
        // Scooping: shots from both claw scoops, and Buffer Fish on patrol.
        // The claw scoops are weak points (their fans of shots come from them).
        armor: 200,
        sprite: 'boss-coral-deep-tide-dredger',
        move: { y: 190, range: 150, rate: 0.45 },
        line: 'Shoot off its claw scoops first! Then hit the middle!',
        parts: CLAW_SCOOPS,
        attacks: [
          { kind: 'summon', every: [8, 10], enemy: 'coral-deep-buffer', count: 5, formation: 'v', path: 'sway' },
          // Signature move: it dumps barnacle mines that land, blink, and pop into shots
          { kind: 'drop', every: [8, 10], sprite: BARNACLE_MINE, count: 3, shots: 6, say: 'It dumps barnacle mines! They pop, so keep back!' },
        ],
      },
      {
        // Nozzle open: it SUCKS you closer and blasts rings of bubbles
        armor: 230,
        sprite: 'boss-coral-deep-tide-dredger-attack',
        move: { y: 200, range: 200, rate: 0.7 },
        pull: 45,
        line: "Its nozzle is open! It's sucking us in. Fly back!",
        attacks: [
          { kind: 'ring', every: [2.0, 2.6], bulletSpeed: 200, count: 18 },
          { kind: 'aimed', every: [0.8, 1.2], bulletSpeed: 340, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [10, 12], enemy: 'coral-deep-puffer', count: 2, formation: 'line', path: 'sway' },
          // Its nozzle blows a wall of bubbles down the lanes
          { kind: 'sweep', every: [7, 9], gap: 200, color: BUBBLE_WALL, say: 'A wall of bubbles! Swim through the gap!' },
        ],
      },
      {
        // Clogged and leaky: a sprinkler of shots, and it sprays you away
        armor: 250,
        sprite: 'boss-coral-deep-tide-dredger-damaged',
        move: { y: 190, range: 240, rate: 1.0 },
        pull: -45,
        line: "It's clogged and spraying everywhere! Finish it!",
        attacks: [
          { kind: 'spiral', every: [0.18, 0.18], bulletSpeed: 200, arms: 4, turn: 13 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 270, count: 5, angle: 12, at: [{ x: -132, y: 106 }, { x: 132, y: 106 }] },
          { kind: 'summon', every: [11, 13], enemy: 'coral-deep-jelly', count: 2, formation: 'line', path: 'pulse' },
          // Clogged up, it lurches down at you, then back
          { kind: 'charge', every: [7, 9], say: "It's charging! Swim out of its lane!" },
        ],
      },
    ],
  },
];
