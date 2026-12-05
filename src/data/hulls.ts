/**
 * HULLS (Tyrian's "ship"): armor, speed and looks.
 * The hitbox is the small circle in the middle of the ship, so near-misses
 * really are misses.
 * The decal spot is where stickers from the Paint Shop go, on each wing.
 *
 * Every world's shop has a hull (from Frostline on, added in the depth pass),
 * each a step up: 2 more armor and a bit more speed than the world before.
 * New hulls go at the END of the list (save codes number them by their place).
 */
import type { Hull } from './types';

export const HULLS: Hull[] = [
  {
    id: 'hull.scrapper',
    slot: 'hull',
    name: 'Scrapper',
    blurb: 'Built from junk. Flies anyway!',
    icon: 'hull-scrapper-1',
    price: 0,
    unlock: { kind: 'start' },
    armor: 10,
    speed: 900,
    hitRadius: 14,
    sprites: ['hull-scrapper-1', 'hull-scrapper-2', 'hull-scrapper-3', 'hull-scrapper-4'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 9 },
  },
  {
    id: 'hull.dune-hopper',
    slot: 'hull',
    name: 'Dune Hopper',
    blurb: "Light and zippy. Please don't scratch it.",
    icon: 'hull-dune-hopper-1',
    price: 600,
    unlock: { kind: 'level', level: 'rustfall-2' },
    armor: 7,
    speed: 1150,
    hitRadius: 12,
    sprites: ['hull-dune-hopper-1', 'hull-dune-hopper-2', 'hull-dune-hopper-3', 'hull-dune-hopper-4'],
    muzzle: { x: 0, y: -40 },
    thruster: { x: 0, y: 34 },
    decalSpot: { x: 19, y: 15 },
  },
  {
    id: 'hull.tin-turtle',
    slot: 'hull',
    name: 'Tin Turtle',
    blurb: 'Slow, tough, and very proud of its shell.',
    icon: 'hull-tin-turtle-1',
    price: 1300,
    unlock: { kind: 'level', level: 'rustfall-3' },
    armor: 16,
    speed: 720,
    hitRadius: 16,
    sprites: ['hull-tin-turtle-1', 'hull-tin-turtle-2', 'hull-tin-turtle-3', 'hull-tin-turtle-4'],
    muzzle: { x: 0, y: -36 },
    thruster: { x: 0, y: 34 },
    decalSpot: { x: 24, y: 10 },
  },

  // --- The TRUE ENDING's reward (Supernova) ---------------------------------------

  {
    // The legendary hull: it shows up in the shop, FREE, once you beat Static
    // Prime in the Far Rift (src/systems/supernova.ts). The toughest AND the
    // zippiest ship, with a small hitbox. Wear it with the Supernova Gold paint!
    id: 'hull.rift-runner',
    slot: 'hull',
    name: 'Rift Runner',
    blurb: 'One of a kind. It flew through the Rift and back!',
    icon: 'hull-rift-runner-1',
    price: 0,
    unlock: { kind: 'trueEnding' },
    armor: 26, // tougher than every world's hull (the Brass Beetle has 24)
    speed: 1180, // and zippier than the Dune Hopper (1150)
    hitRadius: 12,
    sprites: ['hull-rift-runner-1', 'hull-rift-runner-2', 'hull-rift-runner-3', 'hull-rift-runner-4'],
    muzzle: { x: 0, y: -42 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 12 },
  },

  // --- One hull for each world's shop, added in the depth pass -----------------

  {
    // Frostline (World 2): round, fluffy wings like a snowy owl
    id: 'hull.snow-owl',
    slot: 'hull',
    name: 'Snow Owl',
    blurb: 'Fluffy, tough and quiet as snow. Hoo-hoo!',
    icon: 'hull-snow-owl-1',
    price: 1700,
    unlock: { kind: 'level', level: 'frostline-4' },
    armor: 16,
    speed: 940,
    hitRadius: 14,
    sprites: ['hull-snow-owl-1', 'hull-snow-owl-2', 'hull-snow-owl-3', 'hull-snow-owl-4'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 10 },
  },
  {
    // Verdance (World 3): a stubby green jumper with sticky toe-pads on its wingtips
    id: 'hull.tree-frog',
    slot: 'hull',
    name: 'Tree Frog',
    blurb: 'Springy, sticky and super tough. Ribbit!',
    icon: 'hull-tree-frog-1',
    price: 2200,
    unlock: { kind: 'level', level: 'verdance-4' },
    armor: 18,
    speed: 980,
    hitRadius: 14,
    sprites: ['hull-tree-frog-1', 'hull-tree-frog-2', 'hull-tree-frog-3', 'hull-tree-frog-4'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 23, y: 12 },
  },
  {
    // Coral Deep (World 4): wide, flat wings like a gliding ray
    id: 'hull.reef-ray',
    slot: 'hull',
    name: 'Reef Ray',
    blurb: 'Glides like a stingray. Smooth, swift and strong.',
    icon: 'hull-reef-ray-1',
    price: 2700,
    unlock: { kind: 'level', level: 'coral-deep-4' },
    armor: 20,
    speed: 1020,
    hitRadius: 14,
    sprites: ['hull-reef-ray-1', 'hull-reef-ray-2', 'hull-reef-ray-3', 'hull-reef-ray-4'],
    muzzle: { x: 0, y: -40 },
    thruster: { x: 0, y: 38 },
    decalSpot: { x: 24, y: 10 },
  },
  {
    // Neon Bazaar (World 5): big glowing wings, like a moth round a neon sign
    id: 'hull.neon-moth',
    slot: 'hull',
    name: 'Neon Moth',
    blurb: 'Loves bright lights. Its glowing wings dazzle robots!',
    icon: 'hull-neon-moth-1',
    price: 3200,
    unlock: { kind: 'level', level: 'neon-bazaar-4' },
    armor: 22,
    speed: 1060,
    hitRadius: 13,
    sprites: ['hull-neon-moth-1', 'hull-neon-moth-2', 'hull-neon-moth-3', 'hull-neon-moth-4'],
    muzzle: { x: 0, y: -40 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 24, y: 8 },
  },
  {
    // The Null Citadel (World 6): a wind-up clockwork beetle with a polished shell
    id: 'hull.brass-beetle',
    slot: 'hull',
    name: 'Brass Beetle',
    blurb: 'A clockwork beetle with a super-tough brass shell.',
    icon: 'hull-brass-beetle-1',
    price: 3800,
    unlock: { kind: 'level', level: 'null-citadel-3' },
    armor: 24,
    speed: 1100,
    hitRadius: 13,
    sprites: ['hull-brass-beetle-1', 'hull-brass-beetle-2', 'hull-brass-beetle-3', 'hull-brass-beetle-4'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 12 },
  },
];
