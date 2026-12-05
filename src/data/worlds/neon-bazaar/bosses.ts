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
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss } from '../../types';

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
        // Ad break: shots from its two side screens and the gondola, Sign Spinners on call
        armor: 240,
        sprite: 'boss-neon-bazaar-ad-bot-blimp',
        move: { y: 180, range: 150, rate: 0.45 },
        line: 'Skip this ad! Shoot the blimp right in the middle!',
        attacks: [
          { kind: 'spread', every: [1.6, 2.1], bulletSpeed: 260, count: 3, angle: 14, at: [{ x: -130, y: 90 }, { x: 130, y: 90 }] },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 330, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [9, 11], enemy: 'neon-bazaar-spinner', count: 2, formation: 'line', path: 'sway' },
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
        ],
      },
    ],
  },
];
