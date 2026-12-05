/**
 * SHIELD CORES and POWER CORES: the two "inside the ship" slots.
 *
 * The Power Core makes energy. Guns spend it first; the shield recharges
 * with whatever is left over (see src/systems/energy.ts).
 */
import type { PowerCore, ShieldCore } from './types';

export const SHIELD_CORES: ShieldCore[] = [
  {
    id: 'shield.tin-dome',
    slot: 'shield',
    name: 'Tin Dome',
    blurb: 'A small shield. Better than a hat!',
    icon: 'icon-shield-tin-dome',
    price: 0,
    unlock: { kind: 'start' },
    // Refills fast enough to notice, and you can SEE it drink from the energy gauge
    capacity: 8,
    rechargePerSec: 2,
    energyPerPoint: 4,
    rechargeDelay: 1.5,
  },
  {
    id: 'shield.hubcap',
    slot: 'shield',
    name: 'Hubcap',
    blurb: 'Holds more and recharges faster. Very shiny.',
    icon: 'icon-shield-hubcap',
    price: 450,
    unlock: { kind: 'level', level: 'rustfall-1' },
    capacity: 12,
    rechargePerSec: 3,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // Verdance shop (World 3): made from the bark of a giant jungle tree, and
    // thicker than a Hubcap. It sips LESS energy per point, so it refills
    // faster for the same drink (4 a second × 3 energy = 12 a second, like the Hubcap).
    id: 'shield.bark-shield',
    slot: 'shield',
    name: 'Bark Shield',
    blurb: 'Tough as an old tree. Soaks up lots of hits.',
    icon: 'icon-shield-bark-shield',
    price: 1900,
    unlock: { kind: 'level', level: 'verdance-3' },
    capacity: 18,
    rechargePerSec: 4,
    energyPerPoint: 3,
    rechargeDelay: 1.1,
  },
  {
    // Coral Deep's shield: holds half again as much as the Hubcap and refills sooner,
    // but it drinks 16 energy a second while it refills (the Hubcap drinks 12)
    id: 'shield.bubble-wrap',
    slot: 'shield',
    name: 'Bubble Wrap',
    blurb: 'Wraps your ship in tough bubbles. Please do not pop!',
    icon: 'icon-shield-bubble-wrap',
    price: 900,
    unlock: { kind: 'level', level: 'coral-deep-1' },
    capacity: 18,
    rechargePerSec: 4,
    energyPerPoint: 4,
    rechargeDelay: 1.0,
  },
  {
    // Neon Bazaar's shop (World 5): the biggest shield yet, and the quickest to refill.
    // Refilling flat out drinks about 16 energy a second (4.5 points × 3.5),
    // so a hungry gun still turns the meter yellow.
    id: 'shield.umbrella',
    slot: 'shield',
    name: 'Umbrella',
    blurb: 'Pops open over your ship. Rain or robots, stay dry!',
    icon: 'icon-shield-umbrella',
    price: 2200,
    unlock: { kind: 'level', level: 'neon-bazaar-1' },
    capacity: 22,
    rechargePerSec: 4.5,
    energyPerPoint: 3.5,
    rechargeDelay: 1.0,
  },
  {
    // The Null Citadel's shop (World 6): not the biggest shield, but the quickest
    // to refill by far. It starts refilling almost at once and fills 6 points a
    // second, drinking 18 energy a second while it does.
    id: 'shield.brass-bell',
    slot: 'shield',
    name: 'Brass Bell',
    blurb: 'Ding! Bounces back faster than any other shield.',
    icon: 'icon-shield-brass-bell',
    price: 2400,
    unlock: { kind: 'level', level: 'null-citadel-1' },
    capacity: 20,
    rechargePerSec: 6,
    energyPerPoint: 3,
    rechargeDelay: 0.7,
  },
  {
    // The Junk Dimension's shop (the secret world): found down the back of the
    // galaxy's sofa. Big and soft (you can reach it early, after Frostline), but
    // slow to fluff back up: it waits longer after a hit and refills slowly
    // (2.5 points × 3 energy = 7.5 energy a second, so it sips gently).
    id: 'shield.couch-cushion',
    slot: 'shield',
    name: 'Couch Cushion',
    blurb: 'Big and squishy. Slow to fluff back up after a hit.',
    icon: 'icon-shield-couch-cushion',
    price: 1600,
    unlock: { kind: 'level', level: 'junk-dimension-lost-found' },
    capacity: 20,
    rechargePerSec: 2.5,
    energyPerPoint: 3,
    rechargeDelay: 1.8,
  },

  {
    // Supernova's Hangar tier: a ring of gold light floating over the ship.
    // Not the biggest (the Umbrella is), but the QUICKEST of all, even quicker
    // than the Brass Bell: it starts refilling soonest after a hit and refills
    // fastest, sipping only 2.5 energy a point (7 points a second drinks 17.5
    // energy a second).
    id: 'shield.halo',
    slot: 'shield',
    name: 'Star Halo',
    blurb: 'A ring of starlight. It heals up super fast!',
    icon: 'icon-shield-halo',
    price: 3200,
    unlock: { kind: 'supernova' },
    capacity: 20,
    rechargePerSec: 7,
    energyPerPoint: 2.5,
    rechargeDelay: 0.6,
  },
];

export const POWER_CORES: PowerCore[] = [
  {
    id: 'power.battery-can',
    slot: 'power',
    name: 'Battery Can',
    blurb: 'Barely enough juice. It hums nervously.',
    icon: 'icon-power-battery-can',
    price: 0,
    unlock: { kind: 'start' },
    outputPerSec: 18,
    flame: 0xffa040, // orange: an old battery
    capacity: 40,
  },
  {
    id: 'power.dynamo',
    slot: 'power',
    name: 'Dynamo',
    blurb: 'More energy for bigger guns. Spins like crazy.',
    icon: 'icon-power-dynamo',
    price: 400,
    unlock: { kind: 'start' },
    outputPerSec: 28,
    flame: 0x5fe8ff, // cyan: a proper dynamo
    capacity: 60,
  },
  {
    id: 'power.turbo-kettle',
    slot: 'power',
    name: 'Turbo Kettle',
    blurb: 'Tons of energy. Whistles when it works hard.',
    icon: 'icon-power-turbo-kettle',
    price: 1000,
    unlock: { kind: 'level', level: 'rustfall-2' },
    outputPerSec: 40,
    flame: 0xd8f4ff, // white-hot blue: full steam!
    capacity: 80,
  },
  {
    // Runs the hungriest power levels (10 and 11), so buying them is never a downgrade
    id: 'power.thunder-toaster',
    slot: 'power',
    name: 'Thunder Toaster',
    blurb: 'Toasts bread AND robots. Crackles with lightning.',
    icon: 'icon-power-thunder-toaster',
    price: 2400,
    unlock: { kind: 'level', level: 'frostline-2' },
    outputPerSec: 56,
    flame: 0xc49bff, // lightning purple
    capacity: 100,
  },
];
