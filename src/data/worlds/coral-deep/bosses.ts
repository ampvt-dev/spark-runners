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
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) are measured from the boss's middle; +y is down, toward you.
 * They match the pictures in looks/bosses.ts, so move both together.
 */
import type { Boss } from '../../types';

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
        // Scooping: shots from both claw scoops, and Buffer Fish on patrol
        armor: 200,
        sprite: 'boss-coral-deep-tide-dredger',
        move: { y: 190, range: 150, rate: 0.45 },
        line: 'Watch the claw scoops! Hit it in the middle!',
        attacks: [
          { kind: 'spread', every: [1.7, 2.3], bulletSpeed: 260, count: 4, angle: 12, at: [{ x: -130, y: 110 }, { x: 130, y: 110 }] },
          { kind: 'summon', every: [8, 10], enemy: 'coral-deep-buffer', count: 5, formation: 'v', path: 'sway' },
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
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 270, count: 5, angle: 12, at: [{ x: -130, y: 110 }, { x: 130, y: 110 }] },
          { kind: 'summon', every: [11, 13], enemy: 'coral-deep-jelly', count: 2, formation: 'line', path: 'pulse' },
        ],
      },
    ],
  },
];
