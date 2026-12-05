/**
 * SHIELD CORES and POWER CORES: the two "inside the ship" slots.
 *
 * The Power Core makes energy. Guns spend it first; the shield recharges
 * with whatever is left over (see src/systems/energy.ts).
 *
 * Every world's shop has a Shield Core and a Power Core (some added in the
 * depth pass), each a step up from the world before (tiers: src/data/tiers.ts).
 * The rule for Power Cores: a tier's best core can run that tier's best Nose
 * Cannon at power 11 (tests/balance.test.ts checks it).
 * New cores go at the END of their lists (save codes number them by place).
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
    // Coral Deep's shield: holds nearly twice as much as the Hubcap and refills sooner,
    // but it drinks 18 energy a second while it refills (the Hubcap drinks 12)
    id: 'shield.bubble-wrap',
    slot: 'shield',
    name: 'Bubble Wrap',
    blurb: 'Wraps your ship in tough bubbles. Please do not pop!',
    icon: 'icon-shield-bubble-wrap',
    price: 2300,
    unlock: { kind: 'level', level: 'coral-deep-1' },
    capacity: 22,
    rechargePerSec: 4.5,
    energyPerPoint: 4,
    rechargeDelay: 1.0,
  },
  {
    // Neon Bazaar's shop (World 5): the biggest shield of all.
    // Refilling flat out drinks 17.5 energy a second (5 points × 3.5),
    // so a hungry gun still turns the meter yellow.
    id: 'shield.umbrella',
    slot: 'shield',
    name: 'Umbrella',
    blurb: 'Pops open over your ship. Rain or robots, stay dry!',
    icon: 'icon-shield-umbrella',
    price: 2800,
    unlock: { kind: 'level', level: 'neon-bazaar-1' },
    capacity: 26,
    rechargePerSec: 5,
    energyPerPoint: 3.5,
    rechargeDelay: 0.95,
  },
  {
    // The Null Citadel's shop (World 6): not the biggest shield, but the quickest
    // to refill by far. It starts refilling almost at once and fills 7 points a
    // second, drinking 21 energy a second while it does.
    id: 'shield.brass-bell',
    slot: 'shield',
    name: 'Brass Bell',
    blurb: 'Ding! Bounces back faster than any other shield.',
    icon: 'icon-shield-brass-bell',
    price: 3400,
    unlock: { kind: 'level', level: 'null-citadel-1' },
    capacity: 24,
    rechargePerSec: 7,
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
    // fastest, sipping only 2.5 energy a point (8.5 points a second drinks
    // about 21 energy a second).
    id: 'shield.halo',
    slot: 'shield',
    name: 'Star Halo',
    blurb: 'A ring of starlight. It heals up super fast!',
    icon: 'icon-shield-halo',
    price: 4000,
    unlock: { kind: 'supernova' },
    capacity: 24,
    rechargePerSec: 8.5,
    energyPerPoint: 2.5,
    rechargeDelay: 0.6,
  },

  // --- Frostline's shop (World 2), added in the depth pass ---

  {
    // A snow globe around your ship: bigger than the Hubcap and a little
    // quicker to refill (3.5 points a second × 3.5 energy = about 12 a second).
    id: 'shield.snow-globe',
    slot: 'shield',
    name: 'Snow Globe',
    blurb: 'A glass bubble full of snow. Shake off those hits!',
    icon: 'icon-shield-snow-globe',
    price: 1200,
    unlock: { kind: 'level', level: 'frostline-3' },
    capacity: 15,
    rechargePerSec: 3.5,
    energyPerPoint: 3.5,
    rechargeDelay: 1.15,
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
    // Rustfall (World 1): runs any Rustfall cannon at power 11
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
    // Frostline (World 2): runs a Boom Tube or Nail Gun at power 11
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

  // --- One Power Core for each later world's shop, added in the depth pass ---
  // Each one runs its world's best Nose Cannon at power 11.

  {
    // Verdance (World 3): a jar full of glowing fireflies. Runs a Thistle Blaster at power 11.
    id: 'power.firefly-jar',
    slot: 'power',
    name: 'Firefly Jar',
    blurb: 'A jar of happy fireflies. They glow with energy!',
    icon: 'icon-power-firefly-jar',
    price: 2800,
    unlock: { kind: 'level', level: 'verdance-1' },
    outputPerSec: 72,
    flame: 0xc8ff6a, // firefly green
    capacity: 120,
  },
  {
    // Coral Deep (World 4): a little underwater turbine spun by the tides. Runs a Bubble Popper at power 11.
    id: 'power.tide-turbine',
    slot: 'power',
    name: 'Tide Turbine',
    blurb: 'Spun by ocean waves. Whirr, swoosh, POWER!',
    icon: 'icon-power-tide-turbine',
    price: 3200,
    unlock: { kind: 'level', level: 'coral-deep-2' },
    outputPerSec: 90,
    flame: 0x3fe0c8, // sea green
    capacity: 140,
  },
  {
    // Neon Bazaar (World 5): the glowing heart of an old arcade machine. Runs a Neon Noodle at power 11.
    id: 'power.arcade-reactor',
    slot: 'power',
    name: 'Arcade Reactor',
    blurb: 'Powered by a thousand arcade games. Insert coin!',
    icon: 'icon-power-arcade-reactor',
    price: 3600,
    unlock: { kind: 'level', level: 'neon-bazaar-2' },
    outputPerSec: 110,
    flame: 0xe07aff, // neon pink
    capacity: 160,
  },
  {
    // The Null Citadel (World 6): a giant wind-up spring from Null's clocks. Runs a Cog Cannon
    // (and Supernova's Star Shower) at power 11.
    id: 'power.mighty-mainspring',
    slot: 'power',
    name: 'Mighty Mainspring',
    blurb: 'A giant wind-up spring. Fully wound, full power!',
    icon: 'icon-power-mighty-mainspring',
    price: 4200,
    unlock: { kind: 'level', level: 'null-citadel-1' },
    outputPerSec: 136,
    flame: 0xffd277, // brass gold
    capacity: 190,
  },
];
