/**
 * ROBOTS: the Junk Dimension gang. Everything Emperor Null ever tidied away
 * ended up here: odd socks, lone boots, wind-up toys, fluff. Some of his
 * old helper robots fell in too, and they built themselves new bodies out
 * of the junk. They're still robots (ring eye and all), just very silly ones.
 * Numbers are for Ace; Cadet softens them (src/data/difficulty.ts).
 *
 * You can get here early (it opens after 5 secrets, maybe right after
 * Frostline), so these robots are about as tough as Frostline's.
 *
 * Want to invent a robot? Copy one, give it a new id and name, and change the
 * numbers. Then draw it in looks/robots.ts and list its picture in assets.ts.
 */
import type { Enemy, GroundTarget } from '../../types';

export const JUNK_DIMENSION_ENEMIES: Enemy[] = [
  {
    // A little robot that wears a striped odd sock like a sleeping bag.
    // It lost its other sock. It is still looking.
    id: 'junk-dimension-sock',
    name: 'Sock Bot',
    sprite: 'enemy-junk-dimension-sock',
    armor: 3,
    scrap: 7,
    speed: 170,
    hitRadius: 26,
    wobble: 60,
    attack: { kind: 'aimed', every: [1.8, 2.8], bulletSpeed: 320 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A fluffy ball of lint with two antenna "ears". It never shoots: it just
    // tumbles about in big swarms. Lots of easy scrap (the Odd Sock Drawer's scrap rush).
    id: 'junk-dimension-dust-bunny',
    name: 'Dust Bunny Bot',
    sprite: 'enemy-junk-dimension-dust-bunny',
    armor: 2,
    scrap: 5,
    speed: 200,
    hitRadius: 24,
    wobble: 40,
    attack: { kind: 'none' },
  },
  {
    // An old wind-up toy robot with a big key in its back. It zig-zags about
    // and fires little fans of shots, until it needs winding again.
    id: 'junk-dimension-windup',
    name: 'Wind-Up Bot',
    sprite: 'enemy-junk-dimension-windup',
    armor: 8,
    scrap: 14,
    speed: 120,
    hitRadius: 30,
    wobble: 90,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 280, count: 3, angle: 14 },
    drops: [{ kind: 'shield', chance: 0.12 }],
  },
  {
    // A lone boot made into a little tank: laces for antennas, treads on its sole.
    // Big, slow and tough. Somewhere, its other boot is very sad.
    id: 'junk-dimension-boot',
    name: 'Boot Tank',
    sprite: 'enemy-junk-dimension-boot',
    armor: 26,
    scrap: 45,
    speed: 75,
    hitRadius: 44,
    wobble: 30,
    attack: { kind: 'spread', every: [1.8, 2.6], bulletSpeed: 270, count: 4, angle: 14 },
    drops: [
      { kind: 'power', chance: 0.3 },
      { kind: 'repair', chance: 0.3 },
    ],
  },
  {
    // THE ODD DRONE (a secret): a Rustfall drone in the wrong colors, teal and
    // gold. It slipped out of the Junk Dimension and flies with one wave in
    // Junk Run. Scrap it before it escapes, and a strange door opens.
    // It never shoots, and it's worth lots of scrap.
    id: 'junk-dimension-odd-drone',
    name: 'Odd Drone',
    sprite: 'enemy-rustfall-drone-odd',
    armor: 4,
    scrap: 50,
    speed: 200,
    hitRadius: 26,
    wobble: 120,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
  },
];

/**
 * GROUND TARGETS: things floating ON the Junk Dimension's floor of lost things,
 * to blow up as you fly over. They scroll past with the ground, and touching
 * them never hurts. (This is the gentle secret world, so they're softer.)
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const JUNK_DIMENSION_GROUND_TARGETS: GroundTarget[] = [
  {
    // A heap of lost odds and ends: buttons, keys, a spring. Blast it for the scrap!
    id: 'junk-dimension-toy-heap',
    name: 'Lost Things Heap',
    kind: 'heap',
    sprite: 'ground-junk-dimension-toy-heap',
    armor: 4,
    scrap: 18,
    hitRadius: 36,
  },
  {
    // A wind-up toy box with a little cannon that pops out of the lid. It turns to aim at you.
    id: 'junk-dimension-toybox-turret',
    name: 'Toy Box Turret',
    kind: 'turret',
    sprite: 'ground-junk-dimension-toybox-turret',
    gun: 'ground-junk-dimension-toybox-turret-gun',
    armor: 9,
    scrap: 14,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.4, 3.4], bulletSpeed: 260 },
  },
  {
    // A fort built out of lost couch cushions, with a robot gun in the doorway.
    // Tough! It fires a fan of three, and always drops a power-up.
    id: 'junk-dimension-cushion-fort',
    name: 'Cushion Fort',
    kind: 'base',
    sprite: 'ground-junk-dimension-cushion-fort',
    armor: 26,
    scrap: 34,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.4, 3.2], bulletSpeed: 250, count: 3, angle: 16 },
  },
];
