/**
 * BOSSES: Neon Bazaar's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Mega Register (mini-boss, Midnight Madness): a giant cash register.
 *     It spits fans of coins, then rings up a CLEARANCE SALE of spinning shots.
 *     Its helpers are Vending Bots, and they pay out prizes when scrapped!
 *   Ad-Bot Blimp (boss, Billboard Sky): Null's advertising blimp, covered in
 *     screens and loudspeakers. Its speakers blast you back (a negative pull),
 *     then it springs a leak and sucks you in (a positive pull) as it deflates.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Mega Register: KA-CHING! Its cash drawer shoots out on a chain (a LUNGE),
 *     then in its sale it DROPS bags of coins that pop.
 *   Ad-Bot Blimp: its two side screens are WEAK POINTS: shoot them off
 *     before the blimp can be hurt. It rolls a giant banner ad down the lanes
 *     (a SWEEP: fly through the hole!), DROPS bargain bags, and when it
 *     leaks it zooms down at you (a CHARGE).
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Ad-Bot Blimp's giant banner ad: bright sale yellow. */
const BANNER_AD = 0xffd04a;
/** A bag of coins (the Register's sale, and the Blimp's bargain bags). */
const COIN_BAG = 'bosspart-neon-bazaar-coin-bag';

/**
 * The Ad-Bot Blimp's side screens. Weak points: they guard the blimp.
 * Each one fires its own fan of shots, so shooting one off means fewer shots.
 */
const SIDE_SCREENS: BossPart[] = [
  {
    id: 'screen-left',
    sprite: 'bosspart-neon-bazaar-screen',
    x: -130, // on the screen drawn on its left side
    y: 90,
    hitRadius: 40,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'spread', every: [1.6, 2.1], bulletSpeed: 260, count: 3, angle: 14 },
  },
  {
    id: 'screen-right',
    sprite: 'bosspart-neon-bazaar-screen',
    x: 130,
    y: 90,
    hitRadius: 40,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    flip: true,
    attack: { kind: 'spread', every: [1.6, 2.1], bulletSpeed: 260, count: 3, angle: 14 },
  },
];

export const NEON_BAZAAR_BOSSES: Boss[] = [
  {
    id: 'neon-bazaar-mega-register',
    name: 'Mega Register',
    hitRadius: 90,
    scrap: 320,
    intro: 'A Mega Register! It wants exact change. In bullets!',
    phases: [
      {
        // Ringing up: fans of coins from its cash drawer, and Price Tags on call
        armor: 130,
        sprite: 'miniboss-neon-bazaar-mega-register',
        move: { y: 190, range: 220, rate: 0.6 },
        line: "It's spitting coins! Dodge the change and shoot back!",
        attacks: [
          { kind: 'spread', every: [1.4, 1.9], bulletSpeed: 270, count: 5, angle: 12, at: [{ x: 0, y: 90 }] },
          { kind: 'ring', every: [2.8, 3.4], bulletSpeed: 180, count: 14 },
          { kind: 'summon', every: [9, 11], enemy: 'neon-bazaar-tag', count: 4, formation: 'v', path: 'sway' },
          // Signature move: KA-CHING! Its cash drawer shoots out on a chain
          { kind: 'lunge', every: [6, 8], reach: 520, sprite: 'bosspart-neon-bazaar-drawer', from: { x: 0, y: 80 }, say: 'Ka-ching! Its cash drawer shoots out! Dodge it!' },
        ],
      },
      {
        // CLEARANCE SALE: a whirl of coins, shots from both coin chutes, and
        // Vending Bots (scrap them: they pay out power-ups and shields)
        armor: 150,
        sprite: 'miniboss-neon-bazaar-mega-register',
        move: { y: 210, range: 250, rate: 0.9 },
        line: 'Clearance sale! Scrap its Vending Bots for prizes!',
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 200, arms: 4, turn: 17 },
          { kind: 'aimed', every: [1.1, 1.5], bulletSpeed: 330, at: [{ x: -70, y: 60 }, { x: 70, y: 60 }] },
          { kind: 'summon', every: [11, 13], enemy: 'neon-bazaar-vendor', count: 1, formation: 'single', path: 'hover' },
          // Its sale: bags of coins land, blink, and pop into shots
          { kind: 'drop', every: [7, 9], sprite: COIN_BAG, count: 3, shots: 6, say: 'Coin bags! They burst, so keep back!' },
        ],
      },
    ],
  },
  {
    id: 'neon-bazaar-ad-bot-blimp',
    name: 'Ad-Bot Blimp',
    hitRadius: 160,
    scrap: 650,
    music: 'ad-bot',
    intro: "The Ad-Bot Blimp! It's one giant flying advertisement!",
    phases: [
      {
        // Ad break: shots from its two side screens and the gondola, Sign Spinners on call.
        // The side screens are weak points (their fans of shots come from them).
        armor: 240,
        sprite: 'boss-neon-bazaar-ad-bot-blimp',
        move: { y: 180, range: 150, rate: 0.45 },
        line: 'Skip this ad! Shoot its screens off first!',
        parts: SIDE_SCREENS,
        attacks: [
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 330, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [9, 11], enemy: 'neon-bazaar-spinner', count: 2, formation: 'line', path: 'sway' },
          // Signature move: a giant banner ad rolls down every lane, with one hole in it
          { kind: 'sweep', every: [8, 10], gap: 200, color: BANNER_AD, say: 'A giant banner ad! Fly through the hole!' },
        ],
      },
      {
        // TOO LOUD: its speakers swing out and blast rings of sound that push you away
        armor: 270,
        sprite: 'boss-neon-bazaar-ad-bot-blimp-attack',
        move: { y: 190, range: 210, rate: 0.7 },
        pull: -70, // negative: the blast pushes you AWAY from it
        line: 'Its speakers are blasting us back! Fly in close!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.7], bulletSpeed: 190, count: 18 },
          { kind: 'spiral', every: [0.22, 0.22], bulletSpeed: 200, arms: 3, turn: 19 },
          { kind: 'summon', every: [10, 12], enemy: 'neon-bazaar-courier', count: 4, formation: 'v', path: 'swoop' },
          // Bargain bags drop out of its gondola, blink, and pop
          { kind: 'drop', every: [8, 10], sprite: COIN_BAG, count: 3, shots: 6, say: 'Bargain bags! They pop, so keep your distance!' },
        ],
      },
      {
        // Sprung a leak: it wobbles, sucks in air (and you!), and sprays everything
        armor: 300,
        sprite: 'boss-neon-bazaar-ad-bot-blimp-damaged',
        move: { y: 200, range: 240, rate: 0.95 },
        pull: 30, // positive: the leak pulls you IN
        line: "It's leaking air and sucking us in! Keep shooting!",
        attacks: [
          { kind: 'spiral', every: [0.17, 0.17], bulletSpeed: 200, arms: 5, turn: 13 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 270, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [12, 14], enemy: 'neon-bazaar-vendor', count: 1, formation: 'single', path: 'hover' },
          // Leaking air, it zooms down at you like a let-go balloon, then floats back
          { kind: 'charge', every: [7, 9], say: "It's zooming around, leaking air! Out of its lane!" },
        ],
      },
    ],
  },
];
