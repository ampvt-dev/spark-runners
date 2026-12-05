/**
 * WINGBOTS: little helper bots that fly next to your ship.
 * You have a left and a right wing slot, and each takes any Wingbot.
 * They run on their own batteries, so they never use the Power Core.
 *
 * On the power curve (see src/data/noseCannons.ts), a tier's best Wingbot
 * does about 8 damage a second in Rustfall (tier 1), and 1.5 times as much
 * for each tier after that (src/data/tiers.ts). Saws only bite when they
 * touch, so they sit a little lower.
 *
 * New Wingbots go at the END of the list (save codes number them by their place).
 */
import type { Wingbot } from './types';

export const WINGBOTS: Wingbot[] = [
  {
    id: 'wing.buzz-drone',
    slot: 'wing',
    name: 'Buzz Drone',
    blurb: 'A tiny friend that never stops shooting.',
    icon: 'wing-buzz-drone',
    sprite: 'wing-buzz-drone',
    price: 350,
    unlock: { kind: 'start' },
    // Playtest: "side bots didn't seem to do much". Fewer, harder shots: 7 damage a second
    behavior: { kind: 'drone', fireRate: 3.5, damage: 2, shotSpeed: 1000 },
  },
  {
    id: 'wing.rocket-pod',
    slot: 'wing',
    name: 'Rocket Pod',
    blurb: '12 homing rockets, and it builds more. Fwoosh!',
    icon: 'wing-rocket-pod',
    sprite: 'wing-rocket-pod',
    price: 700,
    unlock: { kind: 'level', level: 'rustfall-2' },
    // Holds 12 rockets and builds a new one every 3 seconds, so it never runs dry for long.
    // 8 damage a second while it has rockets: tier 1's best Wingbot.
    behavior: { kind: 'launcher', ammo: 12, fireEvery: 1.0, damage: 8, shotSpeed: 560, turn: 4, reload: 3 },
  },

  // --- Little helpers that copy the new Nose Cannons (weaker, but on their own battery) ---

  {
    // A small spinning saw that hovers beside the ship. Brush past robots to chew them.
    // 7.5 damage a second (it only bites when it touches, and it's much gentler than the Wrench Saw).
    id: 'wing.saw-bot',
    slot: 'wing',
    name: 'Saw Bot',
    blurb: 'A buzzing mini saw. Brush robots with it!',
    icon: 'wing-saw-bot',
    sprite: 'wing-saw-bot',
    price: 800,
    unlock: { kind: 'level', level: 'frostline-1' },
    behavior: { kind: 'saw', biteRate: 3.75, damage: 2, radius: 26 },
  },
  {
    // A tiny Boom Tube: a slow-start missile every so often, with a small boom.
    // About 12 damage a second, counting half the blast: tier 2's best Wingbot.
    id: 'wing.mini-boom',
    slot: 'wing',
    name: 'Mini Boom',
    blurb: 'A pocket-sized Boom Tube. Small boom, big grin.',
    icon: 'wing-mini-boom',
    sprite: 'wing-mini-boom',
    price: 1200,
    unlock: { kind: 'level', level: 'frostline-cave' },
    behavior: {
      kind: 'boom',
      fireEvery: 1.4,
      damage: 13,
      shotSpeed: 900,
      missile: { launchSpeed: 120, kickAfter: 0.3, blastRadius: 60, blastDamage: 8 },
    },
  },
  {
    // A little Wishbone: fires a small V of two shots (11 damage a second).
    id: 'wing.wishbone-jr',
    slot: 'wing',
    name: 'Wishbone Jr',
    blurb: 'Fires a tiny V. Two of them make a W!',
    icon: 'wing-wishbone-jr',
    sprite: 'wing-wishbone-jr',
    price: 900,
    unlock: { kind: 'level', level: 'frostline-3' },
    behavior: { kind: 'vee', fireRate: 5.5, damage: 1, shotSpeed: 1100, angle: 9 },
  },

  // --- Verdance (World 3) ---

  {
    // A stripy bee-shaped drone found in the glowing mushroom cave (the Verdance
    // secret). Lots of tiny homing darts instead of a few big rockets: perfect
    // for swarms of small robots, like Cubelets. Builds a new dart every second.
    // About 16 damage a second while it has darts.
    id: 'wing.bumble-bot',
    slot: 'wing',
    name: 'Bumble Bot',
    blurb: 'Buzzes out tiny homing darts. Bye-bye, little robots!',
    icon: 'wing-bumble-bot',
    sprite: 'wing-bumble-bot',
    price: 1500,
    unlock: { kind: 'level', level: 'verdance-grotto' },
    behavior: { kind: 'launcher', ammo: 24, fireEvery: 0.45, damage: 7, shotSpeed: 600, turn: 6, reload: 1 },
  },

  // --- Coral Deep ---

  {
    // A big brother for the Rocket Pod: fewer, slower torpedoes that hit much harder,
    // and it builds a new one every 2.5 seconds. About 27 damage a second: tier 4's best.
    id: 'wing.torpedo-pup',
    slot: 'wing',
    name: 'Torpedo Pup',
    blurb: 'Fetches robots with homing torpedoes. Good pup!',
    icon: 'wing-torpedo-pup',
    sprite: 'wing-torpedo-pup',
    price: 2000,
    unlock: { kind: 'level', level: 'coral-deep-2' },
    behavior: { kind: 'launcher', ammo: 8, fireEvery: 1.5, damage: 40, shotSpeed: 420, turn: 2.5, reload: 2.5 },
  },

  // --- Neon Bazaar's shop (World 5) ---

  {
    // A bigger, faster Rocket Pod: homing fireworks that hit harder, and it builds a new one every 2 seconds.
    // 40 damage a second while it has fireworks: tier 5's best.
    id: 'wing.firework-pod',
    slot: 'wing',
    name: 'Firework Pod',
    blurb: 'Homing fireworks! Sixteen of them, and it builds more.',
    icon: 'wing-firework-pod',
    sprite: 'wing-firework-pod',
    price: 2400,
    unlock: { kind: 'level', level: 'neon-bazaar-shop' },
    behavior: { kind: 'launcher', ammo: 16, fireEvery: 0.8, damage: 32, shotSpeed: 600, turn: 4.5, reload: 2 },
  },

  // --- The Null Citadel's shop (World 6) ---

  {
    // The little bird from the Cuckoo Clock, rescued and on your side. A drone like the
    // Buzz Drone, but its shots hit 10 times as hard: "cuckoo!" every third of a second
    // (60 damage a second: tier 6's best).
    id: 'wing.cuckoo',
    slot: 'wing',
    name: 'Cuckoo',
    blurb: 'The clock bird joined your team! Cuckoo! Cuckoo!',
    icon: 'wing-cuckoo',
    sprite: 'wing-cuckoo',
    price: 2900,
    unlock: { kind: 'level', level: 'null-citadel-3' },
    behavior: { kind: 'drone', fireRate: 3, damage: 20, shotSpeed: 1100 },
  },

  // --- The Junk Dimension's shop (the secret world) ---

  {
    // Sir Lintsalot's little pup: a bigger, hungrier Saw Bot. It spins beside your
    // ship and nibbles robots that touch it, 6 bites a second, 3 damage a bite (18 a second).
    id: 'wing.vac-pup',
    slot: 'wing',
    name: 'Vac Pup',
    blurb: 'A happy little robot vacuum. It nibbles robots. Good pup!',
    icon: 'wing-vac-pup',
    sprite: 'wing-vac-pup',
    price: 1700,
    unlock: { kind: 'level', level: 'junk-dimension-1' },
    behavior: { kind: 'saw', biteRate: 6, damage: 3, radius: 32 },
  },

  // --- Supernova's Hangar tier ---

  {
    // A little star that fires a V of two gold sparkles, fast. On its own battery.
    // About 91 damage a second: the strongest Wingbot of all.
    id: 'wing.twinkle',
    slot: 'wing',
    name: 'Twinkle',
    blurb: 'A tiny star buddy. Twinkle, twinkle, little robot-scrapper!',
    icon: 'wing-twinkle',
    sprite: 'wing-twinkle',
    price: 3400,
    unlock: { kind: 'supernova' },
    behavior: { kind: 'vee', fireRate: 3.5, damage: 13, shotSpeed: 1100, angle: 8 },
  },
];
