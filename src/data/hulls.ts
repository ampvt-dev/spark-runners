/**
 * HULLS (Tyrian's "ship"): armor, speed and looks.
 * The hitbox is the small circle in the middle of the ship, so near-misses
 * really are misses.
 * The decal spot is where stickers from the Paint Shop go, on each wing.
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
    armor: 20,
    speed: 1150,
    hitRadius: 12,
    sprites: ['hull-rift-runner-1', 'hull-rift-runner-2', 'hull-rift-runner-3', 'hull-rift-runner-4'],
    muzzle: { x: 0, y: -42 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 12 },
  },
];
