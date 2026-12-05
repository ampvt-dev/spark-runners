/**
 * ROBOTS: the Null Citadel staff. Emperor Null's own office robots, and
 * they keep EVERYTHING perfectly tidy. Numbers are for Ace; Cadet softens
 * them (src/data/difficulty.ts).
 *
 * World 6, the last world, so they're a bit tougher than Neon Bazaar's.
 * The new trick: the Alarm Clock moves on the 'tick' path, in clockwork
 * steps (hop, stand still, hop...), and every so often its bells RING out
 * a circle of shots.
 *
 * Want to invent a robot? Copy one, give it a new id (starting with
 * 'null-citadel-'), and play with the numbers. Its picture goes in looks/robots.ts.
 */
import type { Enemy, GroundTarget } from '../../types';

export const NULL_CITADEL_ENEMIES: Enemy[] = [
  {
    // The basic Citadel robot: a little round cleaning bot with a feather duster.
    id: 'null-citadel-tidy',
    name: 'Tidy-Bot',
    sprite: 'enemy-null-citadel-tidy',
    armor: 6,
    scrap: 12,
    speed: 180,
    hitRadius: 26,
    wobble: 55,
    attack: { kind: 'aimed', every: [1.4, 2.2], bulletSpeed: 340 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A flying stapler: swoops in fast and fires two staples as it passes.
    id: 'null-citadel-stapler',
    name: 'Stapler',
    sprite: 'enemy-null-citadel-stapler',
    armor: 6,
    scrap: 12,
    speed: 370,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'spread', every: [1.7, 2.5], bulletSpeed: 350, count: 2, angle: 8 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
  },
  {
    // A filing cabinet on tank treads. It rolls down the carpet faster than the
    // floor scrolls, and the turret on its top drawer turns to aim at you.
    id: 'null-citadel-cabinet',
    name: 'Cabinet Tank',
    sprite: 'enemy-null-citadel-cabinet',
    armor: 19,
    scrap: 30,
    speed: 60, // + the ground's 70: it rolls past
    hitRadius: 44,
    wobble: 0,
    attack: { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 310, count: 3, angle: 12 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-null-citadel-cabinet-turret',
  },
  {
    // A big spinning gear with a ring eye in its hub. It fires from three teeth
    // at once as it turns, so its shots spray round like a sprinkler.
    id: 'null-citadel-cog',
    name: 'Cog Spinner',
    sprite: 'enemy-null-citadel-cog',
    armor: 10,
    scrap: 18,
    speed: 105,
    hitRadius: 32,
    wobble: 40,
    attack: { kind: 'ring', every: [0.5, 0.62], bulletSpeed: 175, count: 3 },
    drops: [{ kind: 'shield', chance: 0.15 }],
    spin: 120,
  },
  {
    // Little box-bots that ride the conveyor belts in a perfectly neat line.
    // They cross the screen from the side, one after another, like a conga line.
    id: 'null-citadel-crawler',
    name: 'Belt Crawler',
    sprite: 'enemy-null-citadel-crawler',
    armor: 5,
    scrap: 10,
    speed: 230,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'aimed', every: [2.2, 3.2], bulletSpeed: 320 },
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
  },
  {
    // THE NEW TRICK: a big wind-up alarm clock. It moves in clockwork steps
    // (use the 'tick' path), and every couple of seconds its bells RING out a
    // slow circle of shots, one for every hour on its face. Dodge, then shoot!
    id: 'null-citadel-alarm',
    name: 'Alarm Clock',
    sprite: 'enemy-null-citadel-alarm',
    armor: 44,
    scrap: 70,
    speed: 75,
    hitRadius: 54,
    wobble: 80, // each clockwork step shuffles it 40 to one side, then the other
    attack: { kind: 'ring', every: [2.0, 2.6], bulletSpeed: 170, count: 12 }, // slow, so you can slip between
    drops: [
      { kind: 'power', chance: 0.4 },
      { kind: 'spark-shard', chance: 0.35 },
    ],
  },
];

/**
 * GROUND TARGETS: things sitting ON the Null Citadel's tidy floors, to blow up as you fly over.
 * They scroll past with the ground, and touching them never hurts.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const NULL_CITADEL_GROUND_TARGETS: GroundTarget[] = [
  {
    // A neat pile of spare cogs, swept into a perfect cone. Blast it and it bursts into scrap!
    id: 'null-citadel-cog-heap',
    name: 'Cog Pile',
    kind: 'heap',
    sprite: 'ground-null-citadel-cog-heap',
    armor: 9,
    scrap: 32,
    hitRadius: 36,
  },
  {
    // A brass turret shaped like a giant rubber stamp. It turns to aim at you,
    // and fires a fan of three.
    id: 'null-citadel-stamp-turret',
    name: 'Stamp Turret',
    kind: 'turret',
    sprite: 'ground-null-citadel-stamp-turret',
    gun: 'ground-null-citadel-stamp-turret-gun',
    armor: 19,
    scrap: 26,
    hitRadius: 34,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 290, count: 3, angle: 12 },
  },
  {
    // A clockwork pillbox: a round brass bunker with a clock face on top. Tough!
    // When its clock strikes, it puffs a ring of shots. It always drops a power-up.
    id: 'null-citadel-pillbox',
    name: 'Clockwork Pillbox',
    kind: 'base',
    sprite: 'ground-null-citadel-pillbox',
    armor: 50,
    scrap: 64,
    hitRadius: 50,
    attack: { kind: 'ring', every: [2.8, 3.6], bulletSpeed: 200, count: 10 },
  },
];
