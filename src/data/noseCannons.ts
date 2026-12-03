/**
 * NOSE CANNONS (Tyrian's "front gun").
 * Each one will get 11 power levels in M3. M1 only uses level 1.
 */
import type { NoseCannon } from './types';

export const NOSE_CANNONS: NoseCannon[] = [
  {
    id: 'nose.rivet-blaster',
    name: 'Rivet Blaster',
    blurb: 'Fires straight rivets. Simple and trusty.',
    icon: 'icon-nose-rivet-blaster',
    price: 0,
    levels: [
      // Level 1: two side-by-side rivets
      {
        fireRate: 7,
        energyPerShot: 2,
        damage: 1,
        shots: [
          { angle: 0, speed: 1100, offsetX: -10 },
          { angle: 0, speed: 1100, offsetX: 10 },
        ],
      },
    ],
  },
];
