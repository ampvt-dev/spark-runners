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
    name: 'Tin Dome',
    blurb: 'A small shield. Better than a hat!',
    icon: 'icon-shield-tin-dome',
    price: 0,
    capacity: 6,
    rechargePerSec: 1,
    energyPerPoint: 3,
    rechargeDelay: 2,
  },
];

export const POWER_CORES: PowerCore[] = [
  {
    id: 'power.battery-can',
    name: 'Battery Can',
    blurb: 'Barely enough juice. It hums nervously.',
    icon: 'icon-power-battery-can',
    price: 0,
    outputPerSec: 18,
    capacity: 40,
  },
  {
    id: 'power.dynamo',
    name: 'Dynamo',
    blurb: 'More energy for bigger guns. Spins like crazy.',
    icon: 'icon-power-dynamo',
    price: 400,
    outputPerSec: 28,
    capacity: 60,
  },
];
