/**
 * BOSSES: big robots with phases. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 * These are Rustfall's: the Magnet Crane (mini-boss) and Scrapjaw.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 */
import type { Boss } from '../../types';

export const RUSTFALL_BOSSES: Boss[] = [
  {
    id: 'rustfall-magnet-crane',
    name: 'Magnet Crane',
    hitRadius: 80,
    scrap: 200,
    intro: "A Magnet Crane! Don't let it pull you in!",
    phases: [
      {
        armor: 80,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 180, range: 200, rate: 0.6 },
        pull: 45,
        line: 'Fly against the pull! Like swimming upstream. In space.',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 250, count: 3, angle: 16 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 300, at: [{ x: -60, y: 60 }, { x: 60, y: 60 }] },
        ],
      },
      {
        armor: 90,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 200, range: 240, rate: 0.85 },
        pull: 75,
        line: "It's mad now! Its magnet got stronger!",
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 200, count: 10 },
          { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 270, count: 5, angle: 14 },
        ],
      },
    ],
  },
  {
    id: 'rustfall-scrapjaw',
    name: 'Scrapjaw',
    hitRadius: 150,
    scrap: 400,
    intro: 'Scrapjaw! It eats ships for breakfast. And lunch.',
    phases: [
      {
        armor: 150,
        sprite: 'boss-rustfall-scrapjaw',
        move: { y: 190, range: 150, rate: 0.5 },
        line: 'Shoot the big jaws! Stay out of the middle!',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 240, count: 5, angle: 14, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [8, 10], enemy: 'rustfall-swooper', count: 3, formation: 'v', path: 'swoop' },
        ],
      },
      {
        armor: 170,
        sprite: 'boss-rustfall-scrapjaw-attack',
        move: { y: 210, range: 190, rate: 0.7 },
        line: 'Its mouth is open! Gross. Keep shooting!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 200, count: 14 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 300, at: [{ x: -110, y: 120 }, { x: 110, y: 120 }] },
        ],
      },
      {
        armor: 190,
        sprite: 'boss-rustfall-scrapjaw-damaged',
        move: { y: 190, range: 220, rate: 0.9 },
        line: "It's falling apart! One more big push!",
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 200, arms: 3, turn: 17 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 260, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [10, 12], enemy: 'rustfall-drone', count: 4, formation: 'line', path: 'sway' },
        ],
      },
    ],
  },
];
