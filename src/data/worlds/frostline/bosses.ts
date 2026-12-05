/**
 * BOSSES: Frostline's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Blizzard Blower (mini-boss, Whiteout): a giant fan. Its wind PUSHES you
 *     away (a negative `pull`), so you have to fly toward it to hit it.
 *   Cryo Sentinel (boss, The Ice Fortress): the old ice guard. It opens its
 *     chest core in phase 2 (and sucks you in), then its armor cracks.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss } from '../../types';

export const FROSTLINE_BOSSES: Boss[] = [
  {
    id: 'frostline-blizzard-blower',
    name: 'Blizzard Blower',
    hitRadius: 85,
    scrap: 220,
    intro: "A Blizzard Blower! Don't let it blow you away!",
    phases: [
      {
        armor: 85,
        sprite: 'miniboss-frostline-blizzard-blower',
        move: { y: 180, range: 210, rate: 0.6 },
        pull: -50, // negative: the wind pushes you AWAY from it
        line: 'Its wind pushes us back! Fly toward it and shoot!',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 250, count: 5, angle: 12 },
          { kind: 'ring', every: [3.0, 3.6], bulletSpeed: 170, count: 12 },
        ],
      },
      {
        armor: 95,
        sprite: 'miniboss-frostline-blizzard-blower',
        move: { y: 200, range: 240, rate: 0.85 },
        pull: -80,
        line: "Full power! Hold on, it's blowing a gale!",
        attacks: [
          { kind: 'spiral', every: [0.22, 0.22], bulletSpeed: 190, arms: 3, turn: 21 },
          { kind: 'aimed', every: [1.3, 1.7], bulletSpeed: 300, at: [{ x: -60, y: 70 }, { x: 60, y: 70 }] },
          { kind: 'summon', every: [9, 11], enemy: 'frostline-flurry', count: 3, formation: 'v', path: 'sway' },
        ],
      },
    ],
  },
  {
    id: 'frostline-cryo-sentinel',
    name: 'Cryo Sentinel',
    hitRadius: 150,
    scrap: 450,
    music: 'cryo',
    intro: "The Cryo Sentinel! It's taller than a snow fort!",
    phases: [
      {
        // Standing guard: ice shards from both shoulder cannons, and Skaters on patrol
        armor: 160,
        sprite: 'boss-frostline-cryo-sentinel',
        move: { y: 190, range: 140, rate: 0.45 },
        line: 'Dodge the ice shards! Hit it right in the middle!',
        attacks: [
          { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 240, count: 3, angle: 14, at: [{ x: -120, y: 100 }, { x: 120, y: 100 }] },
          { kind: 'summon', every: [9, 11], enemy: 'frostline-skater', count: 4, formation: 'v', path: 'swoop' },
        ],
      },
      {
        // Chest core open: it breathes in (pulling you closer) and blasts rings of frost
        armor: 180,
        sprite: 'boss-frostline-cryo-sentinel-attack',
        move: { y: 200, range: 200, rate: 0.7 },
        pull: 35,
        line: "Its core is open! It's pulling us in. Keep shooting!",
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 190, count: 16 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 320, at: [{ x: 0, y: 140 }] },
        ],
      },
      {
        // Cracked and wobbly: a whirling blizzard of shots, and Frost Mines
        armor: 200,
        sprite: 'boss-frostline-cryo-sentinel-damaged',
        move: { y: 190, range: 230, rate: 0.95 },
        line: "Its ice armor is cracking! Don't stop now!",
        attacks: [
          { kind: 'spiral', every: [0.18, 0.18], bulletSpeed: 190, arms: 4, turn: 14 },
          { kind: 'spread', every: [2.6, 3.2], bulletSpeed: 260, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [11, 13], enemy: 'frostline-mine', count: 2, formation: 'line', path: 'straight' },
        ],
      },
    ],
  },
];
