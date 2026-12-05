/**
 * BOSSES: the Far Rift's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Loading Wheel (mini-boss, Buffer Zone): a giant spinning "please wait"
 *     wheel. It sprays spirals of shots while it loads, and calls in Blips.
 *   Static Prime (boss, The Signal): the crackly signal from deep space, a
 *     huge old TV-set robot with rabbit-ear antennas and a screen full of
 *     static. Spooky-silly: it's very loud, and very lonely.
 *     Its LAST phase hides behind a Spark shield: only a Spark Burst breaks it.
 *     So nobody gets stuck, it calls in Spark Plugs (each drops a Spark shard),
 *     and {mentor} beams down more shards (src/systems/sparkShield.ts).
 *
 * The Far Rift is only in Supernova, so these bosses are already tough:
 * Static Prime gets no extra Supernova phase (`supernovaPhase: 'none'`).
 * The Loading Wheel gets the usual one (src/systems/elites.ts).
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss } from '../../types';

export const FAR_RIFT_BOSSES: Boss[] = [
  {
    id: 'far-rift-loading-wheel',
    name: 'Loading Wheel',
    hitRadius: 90,
    scrap: 360,
    intro: "A Loading Wheel! It's loading... something bad. Probably bullets.",
    phases: [
      {
        // Loading: a spiral of shots from its spinning dots, and Blips on call
        armor: 150,
        sprite: 'miniboss-far-rift-loading-wheel',
        move: { y: 190, range: 220, rate: 0.6 },
        line: "It's still loading! Scrap it before it finishes!",
        attacks: [
          { kind: 'spiral', every: [0.24, 0.24], bulletSpeed: 190, arms: 3, turn: 21 },
          { kind: 'aimed', every: [1.3, 1.7], bulletSpeed: 330, at: [{ x: -60, y: 60 }, { x: 60, y: 60 }] },
          { kind: 'summon', every: [9, 11], enemy: 'far-rift-blip', count: 4, formation: 'v', path: 'glitch' },
        ],
      },
      {
        // 99%: it spins faster, rings out, and calls an Echo Bot
        armor: 170,
        sprite: 'miniboss-far-rift-loading-wheel',
        move: { y: 210, range: 250, rate: 0.9 },
        line: 'Ninety-nine percent! Hurry, before it finishes loading!',
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 200, arms: 4, turn: 15 },
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 180, count: 16 },
          { kind: 'summon', every: [11, 13], enemy: 'far-rift-echo', count: 1, formation: 'single', path: 'sway' },
        ],
      },
    ],
  },
  {
    id: 'far-rift-static-prime',
    name: 'Static Prime',
    hitRadius: 170,
    scrap: 900,
    music: 'static-prime',
    intro: 'Static Prime! The loudest thing in space. Cover your ears!',
    supernovaPhase: 'none', // it only lives in Supernova: its four phases are plenty
    needsSparkBurst: true, // its last phase starts behind a Spark shield
    phases: [
      {
        // Tuning in: fans of static from its two speakers, a shot from its mouth slot, Blips on call
        armor: 260,
        sprite: 'boss-far-rift-static-prime-1',
        move: { y: 180, range: 150, rate: 0.5 },
        line: "It's tuning in! Dodge the static and shoot back!",
        attacks: [
          { kind: 'spread', every: [1.7, 2.2], bulletSpeed: 270, count: 4, angle: 13, at: [{ x: -120, y: 40 }, { x: 120, y: 40 }] },
          { kind: 'aimed', every: [1.1, 1.5], bulletSpeed: 340, at: [{ x: 0, y: 140 }] },
          { kind: 'summon', every: [9, 11], enemy: 'far-rift-blip', count: 4, formation: 'v', path: 'glitch' },
        ],
      },
      {
        // Channel surfing: it flips channels, and every channel is a spiral of shots
        armor: 280,
        sprite: 'boss-far-rift-static-prime-2',
        move: { y: 190, range: 220, rate: 0.8 },
        line: 'Channel surfing! Every channel is the bullet channel!',
        attacks: [
          { kind: 'spiral', every: [0.21, 0.21], bulletSpeed: 195, arms: 4, turn: 17 },
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 180, count: 16 },
          { kind: 'summon', every: [10, 12], enemy: 'far-rift-scrambler', count: 4, formation: 'v', path: 'swoop' },
        ],
      },
      {
        // Full volume: its noise pushes you back, and the static comes in rings
        armor: 300,
        sprite: 'boss-far-rift-static-prime-3',
        move: { y: 200, range: 230, rate: 0.95 },
        pull: -60, // negative: the noise pushes you AWAY from it
        line: 'Full volume! The noise pushes us back. Fly in close!',
        attacks: [
          { kind: 'ring', every: [2.0, 2.5], bulletSpeed: 185, count: 20 },
          { kind: 'spiral', every: [0.19, 0.19], bulletSpeed: 200, arms: 3, turn: 23 },
          { kind: 'summon', every: [12, 14], enemy: 'far-rift-echo', count: 1, formation: 'single', path: 'sway' },
        ],
      },
      {
        // THE SPARK SHIELD: gentler shots, so there's time to grab Spark shards.
        // Spark Plugs keep coming: scrap them for shards, fill the meter, tap SPARK!
        armor: 260,
        sprite: 'boss-far-rift-static-prime-4',
        move: { y: 200, range: 200, rate: 0.7 },
        line: 'Scrap the Spark Plugs! They drop Spark shards!',
        attacks: [
          { kind: 'aimed', every: [1.5, 2.0], bulletSpeed: 300, at: [{ x: -120, y: 40 }, { x: 120, y: 40 }] },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 260, count: 5, angle: 12, at: [{ x: 0, y: 140 }] },
          { kind: 'summon', every: [5, 6], enemy: 'far-rift-spark-plug', count: 2, formation: 'line', path: 'sway' },
        ],
      },
    ],
  },
];
