/**
 * ROBOTS: Emperor Null's army. Every enemy is a robot.
 * This is the Rustfall gang. Numbers are for Ace; Cadet softens them
 * (src/data/difficulty.ts).
 */
import type { Enemy, GroundTarget } from '../../types';

export const RUSTFALL_ENEMIES: Enemy[] = [
  {
    id: 'rustfall-drone',
    name: 'Null Drone',
    sprite: 'enemy-rustfall-drone',
    armor: 3,
    scrap: 5,
    speed: 150,
    hitRadius: 26,
    wobble: 40,
    attack: { kind: 'aimed', every: [1.8, 3.0], bulletSpeed: 300 },
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
  },
  {
    id: 'rustfall-swooper',
    name: 'Swooper',
    sprite: 'enemy-rustfall-swooper',
    armor: 2,
    scrap: 5,
    speed: 300,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'none' }, // too busy swooping to shoot
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
  },
  {
    id: 'rustfall-crawler',
    name: 'Crawler',
    sprite: 'enemy-rustfall-crawler',
    armor: 8,
    scrap: 15,
    speed: 10, // a little faster than the ground scrolls
    hitRadius: 38,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.6, 2.4], bulletSpeed: 280 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-rustfall-crawler-turret',
  },
  {
    id: 'rustfall-sawbot',
    name: 'Sawbot',
    sprite: 'enemy-rustfall-sawbot',
    armor: 7,
    scrap: 10,
    speed: 130,
    hitRadius: 36,
    wobble: 200,
    attack: { kind: 'ring', every: [2.6, 3.6], bulletSpeed: 220, count: 8 },
    drops: [{ kind: 'shield', chance: 0.2 }],
    spin: 360,
  },
  {
    id: 'rustfall-hauler',
    name: 'Hauler',
    sprite: 'enemy-rustfall-hauler',
    armor: 24,
    scrap: 40,
    speed: 80,
    hitRadius: 52,
    wobble: 60,
    attack: { kind: 'spread', every: [2.0, 3.0], bulletSpeed: 260, count: 3, angle: 18 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
  },
  {
    id: 'rustfall-zapper',
    name: 'Zapper',
    sprite: 'enemy-rustfall-zapper',
    armor: 3,
    scrap: 10,
    speed: 360,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.4], bulletSpeed: 340, count: 2, angle: 6 }, // a quick double zap
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
  },
  {
    id: 'rustfall-bunker',
    name: 'Bunker',
    sprite: 'enemy-rustfall-bunker',
    armor: 14,
    scrap: 25,
    speed: 0, // bolted to the ground: it scrolls past with the dunes
    hitRadius: 44,
    wobble: 0,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 260, count: 3, angle: 14 },
    drops: [{ kind: 'repair', chance: 0.2 }],
    ground: true,
    turret: 'enemy-rustfall-crawler-turret', // same gun as the Crawler
  },
  {
    // Shiny and shy: it never shoots, it just zig-zags away. Scrap all three
    // in Crawler Canyon to open a secret level (see secrets in rustfall-2.ts).
    id: 'rustfall-glint',
    name: 'Glint Drone',
    sprite: 'enemy-rustfall-glint',
    armor: 4,
    scrap: 30,
    speed: 220,
    hitRadius: 28,
    wobble: 90,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
  },
];

/**
 * GROUND TARGETS: things sitting ON Rustfall's sand, to blow up as you fly over.
 * They scroll past with the ground, and touching them never hurts.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const RUSTFALL_GROUND_TARGETS: GroundTarget[] = [
  {
    // A heap of old scrap. It can't shoot: blast it and it bursts into scrap!
    id: 'rustfall-junk-heap',
    name: 'Junk Heap',
    kind: 'heap',
    sprite: 'ground-rustfall-junk-heap',
    armor: 4,
    scrap: 16,
    hitRadius: 36,
  },
  {
    // A little gun on a post. It turns to aim at you, and fires slow single shots.
    id: 'rustfall-gun-post',
    name: 'Gun Post',
    kind: 'turret',
    sprite: 'ground-rustfall-gun-post',
    gun: 'ground-rustfall-gun-post-gun',
    armor: 8,
    scrap: 12,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.6, 3.6], bulletSpeed: 240 },
  },
  {
    // A tough little fort of welded scrap panels. It fires a fan of three, and
    // always drops a power-up when you scrap it.
    id: 'rustfall-scrap-fort',
    name: 'Scrap Fort',
    kind: 'base',
    sprite: 'ground-rustfall-scrap-fort',
    armor: 22,
    scrap: 30,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.6, 3.4], bulletSpeed: 240, count: 3, angle: 16 },
  },
];
