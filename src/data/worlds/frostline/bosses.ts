/**
 * BOSSES: Frostline's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Blizzard Blower (mini-boss, Whiteout): a giant fan. Its wind PUSHES you
 *     away (a negative `pull`), so you have to fly toward it to hit it.
 *   Cryo Sentinel (boss, The Ice Fortress): the old ice guard. It opens its
 *     chest core in phase 2 (and sucks you in), then its armor cracks.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Blizzard Blower: it blows a wall of snow down the lanes (a SWEEP). Fly
 *     through the gap!
 *   Cryo Sentinel: its two shoulder cannons are WEAK POINTS: shoot them off
 *     before its middle can be hurt. It CHARGES down at you like a sled,
 *     and once its core is open it breathes a SWEEP of frost.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Blizzard Blower's wall of snow: snowy white. */
const SNOW_WALL = 0xdff1ff;
/** The Cryo Sentinel's frost breath: cold cyan. */
const FROST_BREATH = 0x7fe8ff;

/**
 * The Cryo Sentinel's shoulder cannons. Weak points: they guard its middle.
 * Each one fires its own fan of ice shards, so shooting one off means fewer shots.
 */
const SHOULDER_CANNONS: BossPart[] = [
  {
    id: 'cannon-left',
    sprite: 'bosspart-frostline-cryo-cannon',
    x: -119, // on the cannon drawn on its left shoulder
    y: 64,
    hitRadius: 38,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 240, count: 3, angle: 14, at: [{ x: 0, y: 36 }] }, // from the barrel's mouth
  },
  {
    id: 'cannon-right',
    sprite: 'bosspart-frostline-cryo-cannon',
    x: 119,
    y: 64,
    hitRadius: 38,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    flip: true,
    attack: { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 240, count: 3, angle: 14, at: [{ x: 0, y: 36 }] }, // from the barrel's mouth
  },
];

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
          // Signature move: a wall of snow blows down every lane, with one gap
          { kind: 'sweep', every: [7, 9], gap: 220, color: SNOW_WALL, say: 'A wall of snow! Fly through the gap!' },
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
          { kind: 'sweep', every: [6, 7.5], gap: 200, color: SNOW_WALL },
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
        // Standing guard: ice shards from both shoulder cannons, and Skaters on patrol.
        // The cannons are weak points (their fans of shards come from them).
        armor: 160,
        sprite: 'boss-frostline-cryo-sentinel',
        move: { y: 190, range: 140, rate: 0.45 },
        line: 'Shoot its shoulder cannons off first! Then hit the middle!',
        parts: SHOULDER_CANNONS,
        attacks: [
          { kind: 'summon', every: [9, 11], enemy: 'frostline-skater', count: 4, formation: 'v', path: 'swoop' },
          // Signature move: it slides down at you like a giant sled, then back up
          { kind: 'charge', every: [8, 10], say: "It's charging at us! Get out of its lane!" },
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
          // Its open core breathes a wall of frost down the lanes
          { kind: 'sweep', every: [7, 9], gap: 200, color: FROST_BREATH, say: 'Frost breath! Fly through the gap in it!' },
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
          { kind: 'charge', every: [7, 9] }, // wobbly, but it can still slide at you
        ],
      },
    ],
  },
];
