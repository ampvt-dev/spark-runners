/**
 * ROBOTS: the Far Rift gang. Robots that have been listening to the crackly
 * signal for a very long time, so they're glitchy: they flicker, skip and
 * fizz like an old TV. Spooky-silly, never scary. Numbers are for Ace;
 * Cadet softens them, and Supernova toughens them (src/data/difficulty.ts).
 *
 * World 7, and only in Supernova, so they're the toughest robots yet. The new tricks:
 *   - the 'glitch' path: Blips drift down and SKIP sideways in jumps.
 *     Watch where they land, not where they are!
 *   - Spark Plugs never shoot, and ALWAYS drop a Spark shard. Static Prime
 *     calls them in when its Spark shield is up, so your Spark meter fills.
 *
 * Want to invent a robot? Copy one, give it a new id (starting with
 * 'far-rift-'), and play with the numbers. Its picture goes in looks/robots.ts.
 */
import type { Enemy, GroundTarget } from '../../types';

export const FAR_RIFT_ENEMIES: Enemy[] = [
  {
    // The basic Far Rift robot: a little TV-head robot with one bent antenna.
    // It skips sideways in jumps (the 'glitch' path).
    id: 'far-rift-blip',
    name: 'Blip',
    sprite: 'enemy-far-rift-blip',
    armor: 7,
    scrap: 14,
    speed: 170,
    hitRadius: 26,
    wobble: 70, // how far each glitchy skip jumps
    attack: { kind: 'aimed', every: [1.4, 2.2], bulletSpeed: 340 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
  },
  {
    // A jumble of pixel blocks that never quite lines up. Fast swooper, fires two shots as it passes.
    id: 'far-rift-scrambler',
    name: 'Scrambler',
    sprite: 'enemy-far-rift-scrambler',
    armor: 8,
    scrap: 15,
    speed: 340,
    hitRadius: 26,
    wobble: 0,
    attack: { kind: 'spread', every: [1.6, 2.4], bulletSpeed: 350, count: 2, angle: 9 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
  },
  {
    // An old TV aerial on tank treads, crawling over the rift's crystal floor.
    // Its "rabbit ears" turret turns to aim at you.
    id: 'far-rift-rabbit-ears',
    name: 'Rabbit Ears',
    sprite: 'enemy-far-rift-rabbit-ears',
    armor: 20,
    scrap: 30,
    speed: 55, // + the ground's 70
    hitRadius: 42,
    wobble: 0,
    attack: { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 310, count: 3, angle: 12 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-far-rift-rabbit-ears-turret',
  },
  {
    // A spinning dish that throws back whatever it hears: little rings of three, spun round like a sprinkler.
    id: 'far-rift-echo',
    name: 'Echo Bot',
    sprite: 'enemy-far-rift-echo',
    armor: 10,
    scrap: 18,
    speed: 105,
    hitRadius: 32,
    wobble: 45,
    attack: { kind: 'ring', every: [0.45, 0.6], bulletSpeed: 170, count: 3 },
    drops: [{ kind: 'shield', chance: 0.15 }],
    spin: 140,
  },
  {
    // A big old TV set that hovers and hums. Its screen is all static.
    // Fires wide fans, and pays out power-ups when scrapped.
    id: 'far-rift-hum',
    name: 'Big Hum',
    sprite: 'enemy-far-rift-hum',
    armor: 55,
    scrap: 85,
    speed: 70,
    hitRadius: 58,
    wobble: 45,
    attack: { kind: 'spread', every: [1.3, 1.8], bulletSpeed: 300, count: 5, angle: 11 },
    drops: [
      { kind: 'power', chance: 0.45 },
      { kind: 'shield', chance: 0.3 },
      { kind: 'spark-shard', chance: 0.4 },
    ],
  },
  {
    // A little robot carrying a big glowing spark plug. It NEVER shoots, and
    // it ALWAYS drops a Spark shard. Static Prime calls them in while its
    // Spark shield is up (so nobody is stuck with an empty Spark meter).
    id: 'far-rift-spark-plug',
    name: 'Spark Plug',
    sprite: 'enemy-far-rift-spark-plug',
    armor: 6,
    scrap: 12,
    speed: 120,
    hitRadius: 28,
    wobble: 50,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
    // Its elite (Supernova's gold leader) stays easy to scrap: it's here to help
    elite: { armor: 6 },
  },
];

/**
 * GROUND TARGETS: things sitting ON the Far Rift's glitchy ground, to blow up as you fly over.
 * They scroll past with the ground, and touching them never hurts.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const FAR_RIFT_GROUND_TARGETS: GroundTarget[] = [
  {
    // A heap of loose pixels that fell out of the picture. Blast it for the scrap!
    id: 'far-rift-pixel-heap',
    name: 'Pixel Heap',
    kind: 'heap',
    sprite: 'ground-far-rift-pixel-heap',
    armor: 10,
    scrap: 36,
    hitRadius: 36,
  },
  {
    // A crooked little antenna tower with a gun on top. It turns to aim at you,
    // and fires a fan of three.
    id: 'far-rift-glitch-tower',
    name: 'Glitch Tower',
    kind: 'turret',
    sprite: 'ground-far-rift-glitch-tower',
    gun: 'ground-far-rift-glitch-tower-gun',
    armor: 22,
    scrap: 30,
    hitRadius: 34,
    attack: { kind: 'spread', every: [2.0, 2.7], bulletSpeed: 310, count: 3, angle: 12 },
  },
  {
    // A bunker made of old TV sets, all showing static. Tough! It puffs a ring
    // of shots, and always drops a power-up.
    id: 'far-rift-static-bunker',
    name: 'Static Bunker',
    kind: 'base',
    sprite: 'ground-far-rift-static-bunker',
    armor: 60,
    scrap: 76,
    hitRadius: 50,
    attack: { kind: 'ring', every: [2.6, 3.4], bulletSpeed: 210, count: 12 },
  },
];
