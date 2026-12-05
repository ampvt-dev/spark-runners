/**
 * ROBOTS: the Verdance gang. Null sent his gardening robots to "tidy" the
 * jungle: they trim every tree and bush into a neat little cube. The jungle
 * does not want to be a cube.
 *
 * Numbers are for Ace; Cadet softens them (src/data/difficulty.ts).
 * A little harder than Frostline: the small robots are just as tough, but
 * they shoot a bit faster, Leaf Blowers puff three shots, and the big ones
 * have more armor.
 *
 * THE NEW TRICK: the Cube Bot. Scrap it and it pops into four little
 * Cubelets that tumble off sideways (its `split`, see src/systems/split.ts).
 *
 * Want to invent a robot? Copy one, give it a new id (start it with
 * 'verdance-'), change the numbers, and add its picture to assets.ts and looks.ts.
 */
import type { Enemy } from '../../types';

export const VERDANCE_ENEMIES: Enemy[] = [
  {
    // The basic Verdance robot: a flying pair of hedge clippers. Snip snip!
    // Flies in formation and fires single shots.
    id: 'verdance-snipper',
    name: 'Snipper',
    sprite: 'enemy-verdance-snipper',
    armor: 3,
    scrap: 7,
    speed: 165,
    hitRadius: 26,
    wobble: 55,
    attack: { kind: 'aimed', every: [1.6, 2.6], bulletSpeed: 320 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A robot that is mostly one big nozzle. It swoops in fast and puffs
    // three shots at once, like blowing leaves off a path.
    id: 'verdance-blower',
    name: 'Leaf Blower',
    sprite: 'enemy-verdance-blower',
    armor: 3,
    scrap: 8,
    speed: 330,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'spread', every: [2.6, 3.6], bulletSpeed: 280, count: 3, angle: 12 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A ride-on lawn mower turned into a tank. It mows neat stripes in the
    // jungle floor, and its turret turns to aim at you.
    id: 'verdance-mower',
    name: 'Mower',
    sprite: 'enemy-verdance-mower',
    armor: 11,
    scrap: 20,
    speed: 14, // a little faster than the ground scrolls
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'spread', every: [1.8, 2.6], bulletSpeed: 290, count: 3, angle: 10 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-verdance-mower-turret',
  },
  {
    // Big, slow and armored, with a long toothy trimmer bar across its front.
    // It hovers and fires a wide fan of shots. Lots of scrap.
    id: 'verdance-trimmer',
    name: 'Hedge Trimmer',
    sprite: 'enemy-verdance-trimmer',
    armor: 32,
    scrap: 55,
    speed: 75,
    hitRadius: 56,
    wobble: 50,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 260, count: 5, angle: 13 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
  },
  {
    // THE NEW TRICK: a hedge trimmed into a perfect cube, with a robot inside.
    // It floats down slowly, shooting. Scrap it and it POPS into 4 Cubelets!
    id: 'verdance-cube',
    name: 'Cube Bot',
    sprite: 'enemy-verdance-cube',
    armor: 8,
    scrap: 14,
    speed: 70,
    hitRadius: 36,
    wobble: 30,
    attack: { kind: 'aimed', every: [2.0, 3.0], bulletSpeed: 290 },
    drops: [{ kind: 'shield', chance: 0.15 }],
    split: { enemy: 'verdance-cubelet', count: 4 },
  },
  {
    // A tiny cube from a popped Cube Bot. Too small to shoot: it just tumbles
    // away sideways. One hit scraps it. (It doesn't split again!)
    id: 'verdance-cubelet',
    name: 'Cubelet',
    sprite: 'enemy-verdance-cubelet',
    armor: 1,
    scrap: 3,
    speed: 210,
    hitRadius: 18,
    wobble: 0,
    attack: { kind: 'none' },
  },
  {
    // SECRET: a little robot running off with one of the jungle's golden seeds.
    // It sneaks up from BEHIND you (the bottom of the screen) and runs away up
    // the jungle floor. It never shoots. Scrap all three in Waterfall Gorge to
    // find a hidden level (see secrets in levels/verdance-2.ts).
    id: 'verdance-snatcher',
    name: 'Seed Snatcher',
    sprite: 'enemy-verdance-snatcher',
    armor: 6,
    scrap: 30,
    speed: -240, // NEGATIVE: it runs UP the screen, faster than the ground scrolls down
    hitRadius: 30,
    wobble: 0,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
    ground: true,
  },
];
