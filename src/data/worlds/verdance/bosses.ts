/**
 * BOSSES: Verdance's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Big Snip (mini-boss, The Hedge Maze): a giant pair of garden shears on
 *     legs. In phase 2 it trims hedges into Cube Bots, and those pop into
 *     Cubelets when you scrap them!
 *   Logger Walker (boss, The Cube Factory): a huge walking tree-trimmer with
 *     a saw on each arm. It runs the factory where trees become cubes.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss } from '../../types';

export const VERDANCE_BOSSES: Boss[] = [
  {
    id: 'verdance-big-snip',
    name: 'Big Snip',
    hitRadius: 85,
    scrap: 240,
    intro: 'Big Snip! Keep your wings away from those blades!',
    phases: [
      {
        // Snip snap: shots from both blade tips, and a ring of clippings
        armor: 95,
        sprite: 'miniboss-verdance-big-snip',
        move: { y: 180, range: 220, rate: 0.65 },
        line: 'Shots come from the blade tips. Hit it in the middle!',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 260, count: 3, angle: 12, at: [{ x: -40, y: 90 }, { x: 40, y: 90 }] },
          { kind: 'ring', every: [3.2, 3.8], bulletSpeed: 170, count: 10 },
        ],
      },
      {
        // Trimming time: it whirls clippings around and makes Cube Bots
        armor: 105,
        sprite: 'miniboss-verdance-big-snip',
        move: { y: 200, range: 240, rate: 0.9 },
        line: "It's making Cube Bots! Pop them before they pile up!",
        attacks: [
          { kind: 'spiral', every: [0.22, 0.22], bulletSpeed: 190, arms: 2, turn: 24 },
          { kind: 'aimed', every: [1.3, 1.7], bulletSpeed: 310, at: [{ x: -40, y: 90 }, { x: 40, y: 90 }] },
          { kind: 'summon', every: [8, 10], enemy: 'verdance-cube', count: 2, formation: 'line', path: 'sway' },
        ],
      },
    ],
  },
  {
    id: 'verdance-logger-walker',
    name: 'Logger Walker',
    hitRadius: 150,
    scrap: 500,
    music: 'logger',
    intro: "The Logger Walker! It's as tall as a tree!",
    phases: [
      {
        // Stomping along: shots from both saw arms, and Snippers on patrol
        armor: 175,
        sprite: 'boss-verdance-logger-walker',
        move: { y: 190, range: 150, rate: 0.45 },
        line: 'Watch the saw arms! Shoot the cab in the middle!',
        attacks: [
          { kind: 'spread', every: [1.7, 2.3], bulletSpeed: 250, count: 3, angle: 14, at: [{ x: -130, y: 90 }, { x: 130, y: 90 }] },
          { kind: 'summon', every: [9, 11], enemy: 'verdance-snipper', count: 4, formation: 'v', path: 'sway' },
        ],
      },
      {
        // Saws spinning: sawdust whirls out, rings of shots, and Cube Bots
        armor: 195,
        sprite: 'boss-verdance-logger-walker-attack',
        move: { y: 200, range: 210, rate: 0.7 },
        line: 'Its saws are spinning! Stay back and keep shooting!',
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 200, arms: 3, turn: 18 },
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 180, count: 14 },
          { kind: 'summon', every: [10, 12], enemy: 'verdance-cube', count: 2, formation: 'line', path: 'straight' },
        ],
      },
      {
        // One leg wobbly: a fast whirl of shots, a wide fan, and Leaf Blowers
        armor: 215,
        sprite: 'boss-verdance-logger-walker-damaged',
        move: { y: 190, range: 240, rate: 0.95 },
        line: "One leg is wobbly! It's going to fall. Timber!",
        attacks: [
          { kind: 'spiral', every: [0.17, 0.17], bulletSpeed: 195, arms: 4, turn: 13 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 270, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [10, 12], enemy: 'verdance-blower', count: 4, formation: 'v', path: 'swoop' },
        ],
      },
    ],
  },
];
