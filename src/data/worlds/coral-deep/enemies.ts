/**
 * ROBOTS: the Coral Deep gang. Emperor Null built these helpers to tidy the
 * ocean faster, and they follow their orders a little TOO well.
 * Numbers are for Ace; Cadet softens them (src/data/difficulty.ts).
 *
 * Tougher than Frostline's robots (about two worlds tougher), and two new tricks:
 *   - the Puffer Bot POPS into a ring of shots when you scrap it (popRing),
 *   - the Jelly Drone swims in spurts (the 'pulse' path), so it's hard to aim at.
 *
 * Want to invent a robot? Copy one, give it a new id and name, and change the
 * numbers. Then draw it in looks/robots.ts and list its picture in assets.ts.
 * (Sea creatures are never robots' targets, and never enemies: only robot fish!)
 */
import type { Enemy, GroundTarget } from '../../types';

export const CORAL_DEEP_ENEMIES: Enemy[] = [
  {
    // The basic Coral Deep robot: a robot fish with a spinning polishing pad on its nose.
    // Its order: "Polish every shell." So it polishes every shell. Then polishes it again.
    id: 'coral-deep-buffer',
    name: 'Buffer Fish',
    sprite: 'enemy-coral-deep-buffer',
    armor: 4,
    scrap: 8,
    speed: 170,
    hitRadius: 26,
    wobble: 50,
    attack: { kind: 'aimed', every: [1.6, 2.6], bulletSpeed: 330 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // Its order: "Line the fish up in neat rows." Now it lines up with its friends,
    // nose to tail, and swims across the screen from the side (the 'cross' path).
    id: 'coral-deep-rowbot',
    name: 'Row Bot',
    sprite: 'enemy-coral-deep-rowbot',
    armor: 4,
    scrap: 8,
    speed: 230,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'aimed', every: [2.2, 3.2], bulletSpeed: 320 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A jellyfish-shaped dusting drone. Its tentacles are feather dusters.
    // It swims in spurts (push, pause, push), so lead your shots!
    id: 'coral-deep-jelly',
    name: 'Jelly Drone',
    sprite: 'enemy-coral-deep-jelly',
    armor: 8,
    scrap: 14,
    speed: 90,
    hitRadius: 32,
    wobble: 40,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 280, count: 3, angle: 16 },
    drops: [{ kind: 'shield', chance: 0.15 }],
  },
  {
    // THE NEW TRICK: its order was "keep the sea bubbly", so it puffed ITSELF up.
    // When you scrap it, it POPS into a ring of slow shots. Scrap it from far away!
    id: 'coral-deep-puffer',
    name: 'Puffer Bot',
    sprite: 'enemy-coral-deep-puffer',
    armor: 8,
    scrap: 15,
    speed: 70,
    hitRadius: 34,
    wobble: 30,
    attack: { kind: 'aimed', every: [2.8, 3.8], bulletSpeed: 260 },
    drops: [{ kind: 'shield', chance: 0.2 }],
    popRing: { count: 10, bulletSpeed: 170 },
  },
  {
    // A little submarine tank crawling on the sea floor, vacuuming the sand flat.
    // Very, very flat. Its turret turns to aim at you.
    id: 'coral-deep-sub',
    name: 'Sweeper Sub',
    sprite: 'enemy-coral-deep-sub',
    armor: 14,
    scrap: 24,
    speed: 14, // a little faster than the sea floor scrolls
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'spread', every: [1.7, 2.5], bulletSpeed: 300, count: 2, angle: 10 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-coral-deep-sub-turret',
  },
  {
    // Big, slow and armored: a robot crab that stacks every pebble into a neat tower.
    // It stops to fire wide fans of shots. Lots of scrap inside!
    id: 'coral-deep-crab',
    name: 'Stacker Crab',
    sprite: 'enemy-coral-deep-crab',
    armor: 40,
    scrap: 65,
    speed: 75,
    hitRadius: 58,
    wobble: 50,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 270, count: 6, angle: 13 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
  },
  {
    // SECRET: a round little spy sub with a periscope. It sneaks UP from behind
    // you (the 'rise' path) and never shoots. Scrap all three in Kelp Forest to
    // find a hidden level (see secrets in levels/coral-deep-2.ts).
    id: 'coral-deep-peeker',
    name: 'Periscope Peeker',
    sprite: 'enemy-coral-deep-peeker',
    armor: 8,
    scrap: 45,
    speed: 110,
    hitRadius: 30,
    wobble: 22,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
  },
];

/**
 * GROUND TARGETS: things sitting ON Coral Deep's sea floor, to blow up as you swim over.
 * They scroll past with the ground, and touching them never hurts.
 * They're all robot-made: no sea creature is ever a target.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const CORAL_DEEP_GROUND_TARGETS: GroundTarget[] = [
  {
    // A pile of sunken scrap from old wrecks. Blast it and it bursts into scrap!
    id: 'coral-deep-wreck-heap',
    name: 'Wreck Heap',
    kind: 'heap',
    sprite: 'ground-coral-deep-wreck-heap',
    armor: 7,
    scrap: 24,
    hitRadius: 36,
  },
  {
    // A robot gun bolted to a rock. It turns to aim at you, and fires two shots at once.
    id: 'coral-deep-reef-turret',
    name: 'Rock Turret',
    kind: 'turret',
    sprite: 'ground-coral-deep-reef-turret',
    gun: 'ground-coral-deep-reef-turret-gun',
    armor: 14,
    scrap: 20,
    hitRadius: 34,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 280, count: 2, angle: 8 },
  },
  {
    // A round glass dome on the sea floor: Null's little undersea base. Tough!
    // It fires a fan of four, and always drops a power-up.
    id: 'coral-deep-reef-dome',
    name: 'Sea Dome',
    kind: 'base',
    sprite: 'ground-coral-deep-reef-dome',
    armor: 38,
    scrap: 46,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.4, 3.2], bulletSpeed: 250, count: 4, angle: 15 },
  },
];
