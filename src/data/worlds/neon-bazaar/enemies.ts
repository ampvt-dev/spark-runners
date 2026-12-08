/**
 * ROBOTS: the Neon Bazaar gang. Null's shop-robots, and they ALL want to
 * sell you something. Numbers are for Ace; Cadet softens them
 * (src/data/difficulty.ts).
 *
 * World 5, so they're a lot tougher than Frostline's. The new tricks:
 *   - `pitches`: shop-robots shout sales pitches as they fly in.
 *   - The Sign Spinner twirls, so its little rings spray like a sprinkler.
 *   - The Vending Bot pays out a jackpot of pickups when you scrap it.
 *
 * Want to invent a robot? Copy one, give it a new id (starting with
 * 'neon-bazaar-'), and play with the numbers. Its picture goes in looks.ts.
 */
import type { Enemy, GroundTarget } from '../../types';

/** One of the four secret flying letters. They spell a word... (see levels/neon-bazaar-2.ts) */
function letter(ch: 'o' | 'p' | 'e' | 'n'): Enemy {
  return {
    id: `neon-bazaar-letter-${ch}`,
    name: `Neon Letter ${ch.toUpperCase()}`,
    sprite: `enemy-neon-bazaar-letter-${ch}`,
    // Tough for a sign, so a stream of shots up the middle won't scrap it by
    // luck as it zips past: you have to chase it. In the level, with the Neon
    // Bazaar's toughness (4.2), that's about 168 on Cadet and 262 on Ace.
    // (Secret robots keep their written speed, so the chase stays fair.)
    armor: 50,
    scrap: 60,
    speed: 280, // zips across the top of the screen: be quick!
    hitRadius: 34,
    wobble: 0,
    upright: true, // stays the right way up, so you can read the letter
    attack: { kind: 'none' }, // a sign, not a fighter
    drops: [{ kind: 'spark-shard', chance: 1 }],
  };
}

export const NEON_BAZAAR_ENEMIES: Enemy[] = [
  {
    // The basic Neon Bazaar robot: a flying price tag with a ring eye in its hole.
    id: 'neon-bazaar-tag',
    name: 'Price Tag',
    sprite: 'enemy-neon-bazaar-tag',
    armor: 5,
    scrap: 10,
    speed: 175,
    hitRadius: 26,
    wobble: 55,
    attack: { kind: 'aimed', every: [1.5, 2.4], bulletSpeed: 330 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
    pitches: ['SALE!', 'BUY ONE, GET ONE!', 'EVERYTHING MUST GO!'],
  },
  {
    // A delivery drone carrying a parcel. The fastest swooper yet, firing two shots as it passes.
    id: 'neon-bazaar-courier',
    name: 'Rush Courier',
    sprite: 'enemy-neon-bazaar-courier',
    armor: 5,
    scrap: 11,
    speed: 360,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'spread', every: [1.8, 2.6], bulletSpeed: 340, count: 2, angle: 8 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
    pitches: ['SPECIAL DELIVERY!', 'SIGN HERE!', 'EXPRESS SHIPPING!'],
  },
  {
    // A market hover-cart turned into a tank. It races down the dark street,
    // faster than the ground scrolls, and its turret turns to aim at you.
    id: 'neon-bazaar-cart',
    name: 'Cart Tank',
    sprite: 'enemy-neon-bazaar-cart',
    armor: 16,
    scrap: 26,
    speed: 60, // + the ground's 70: it zooms past
    hitRadius: 42,
    wobble: 0,
    attack: { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 300, count: 3, angle: 12 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-neon-bazaar-cart-turret',
    pitches: ['HOT SOUP! VERY HOT!', 'FRESH BOLTS!'],
  },
  {
    // THE NEW TRICK: a drone twirling a big arrow sign. It spins fast and fires
    // two shots from the ends of its sign, so the shots spray round like a sprinkler.
    id: 'neon-bazaar-spinner',
    name: 'Sign Spinner',
    sprite: 'enemy-neon-bazaar-spinner',
    armor: 8,
    scrap: 16,
    speed: 105,
    hitRadius: 32,
    wobble: 40,
    attack: { kind: 'ring', every: [0.42, 0.55], bulletSpeed: 170, count: 2 },
    drops: [{ kind: 'shield', chance: 0.15 }],
    spin: 150,
    pitches: ['THIS WAY!', 'BIG SALE, THAT WAY!'],
  },
  {
    // A vending machine that hovers and shoots fans of soda cans.
    // Scrap it and it pays out like a jackpot: power, shield, repair, sparks!
    id: 'neon-bazaar-vendor',
    name: 'Vending Bot',
    sprite: 'enemy-neon-bazaar-vendor',
    armor: 26,
    scrap: 50,
    speed: 80,
    hitRadius: 48,
    wobble: 40,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 280, count: 4, angle: 12 },
    drops: [
      { kind: 'power', chance: 0.5 },
      { kind: 'shield', chance: 0.5 },
      { kind: 'repair', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.5 },
    ],
    pitches: ['COLD SODA! 99 BOLTS!', 'EXACT CHANGE ONLY!', 'HAVE A FIZZY DAY!'],
  },
  {
    // Big, slow and loud, with a gavel and a megaphone. It fires quick
    // little fans of "bids": going once, going twice... Lots of scrap.
    id: 'neon-bazaar-auctioneer',
    name: 'Auctioneer',
    sprite: 'enemy-neon-bazaar-auctioneer',
    armor: 46,
    scrap: 75,
    speed: 70,
    hitRadius: 58,
    wobble: 50,
    attack: { kind: 'spread', every: [1.0, 1.4], bulletSpeed: 320, count: 3, angle: 9 },
    drops: [
      { kind: 'power', chance: 0.4 },
      { kind: 'spark-shard', chance: 0.35 },
    ],
    pitches: ['GOING ONCE!', 'GOING TWICE!', 'SOLD! TO THE TAPE SHIP!'],
  },
  // SECRET: four flying neon letters from a hidden shop's sign. They never
  // shoot. Scrap all four on Market Lanes to find the Secret Shop.
  letter('o'),
  letter('p'),
  letter('e'),
  letter('n'),
];

/**
 * GROUND TARGETS: things sitting ON the Neon Bazaar's market streets, to blow up as you fly over.
 * They scroll past with the ground, and touching them never hurts.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const NEON_BAZAAR_GROUND_TARGETS: GroundTarget[] = [
  {
    // A stack of shipping crates full of robot parts. Blast it and it bursts into scrap!
    id: 'neon-bazaar-crate-stack',
    name: 'Crate Stack',
    kind: 'heap',
    sprite: 'ground-neon-bazaar-crate-stack',
    armor: 8,
    scrap: 28,
    hitRadius: 36,
  },
  {
    // A flashing neon sign with a gun on top. It turns to aim at you, and fires two shots at once.
    id: 'neon-bazaar-sign-turret',
    name: 'Sign Turret',
    kind: 'turret',
    sprite: 'ground-neon-bazaar-sign-turret',
    gun: 'ground-neon-bazaar-sign-turret-gun',
    armor: 16,
    scrap: 22,
    hitRadius: 34,
    attack: { kind: 'spread', every: [2.1, 2.9], bulletSpeed: 290, count: 2, angle: 8 },
  },
  {
    // A robot market stall with a striped awning and a gun under the counter.
    // Tough! It fires a fan of four, and always drops a power-up.
    id: 'neon-bazaar-robo-stall',
    name: 'Robo Stall',
    kind: 'base',
    sprite: 'ground-neon-bazaar-robo-stall',
    armor: 44,
    scrap: 56,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 260, count: 4, angle: 15 },
  },
];
