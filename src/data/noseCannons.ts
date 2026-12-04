/**
 * NOSE CANNONS (Tyrian's "front gun").
 * Each one has 11 power levels. Higher levels fire more and hit harder,
 * but they also need more energy, so a bigger Power Core helps.
 *
 * Want to invent a cannon? Copy one, change the id and name, and play
 * with the numbers. Then add its icon to src/data/assets.ts.
 */
import type { NoseCannon, Shot } from './types';

/** A quick way to write a shot: angle, sideways offset, speed. */
const s = (angle: number, offsetX: number, speed = 1100): Shot => ({ angle, speed, offsetX });

/** A fan of shots at these angles (the offset follows the angle a little). */
const fan = (speed: number, ...angles: number[]): Shot[] => angles.map((a) => s(a, a * 0.6, speed));

export const NOSE_CANNONS: NoseCannon[] = [
  {
    id: 'nose.rivet-blaster',
    slot: 'nose',
    name: 'Rivet Blaster',
    blurb: 'Fires straight rivets. Simple and trusty.',
    icon: 'icon-nose-rivet-blaster',
    price: 0,
    powerPrice: 100,
    shotSprite: 'shot-player-dash',
    unlock: { kind: 'start' },
    levels: [
      /*  1 */ { fireRate: 7, energyPerShot: 2, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  2 */ { fireRate: 8, energyPerShot: 2, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  3 */ { fireRate: 7, energyPerShot: 3, damage: 1, shots: [s(0, -16), s(0, 0), s(0, 16)] },
      /*  4 */ { fireRate: 8, energyPerShot: 3, damage: 1, shots: [s(-4, -16), s(0, 0), s(4, 16)] },
      /*  5 */ { fireRate: 8, energyPerShot: 3, damage: 1, shots: [s(-5, -22), s(0, -8), s(0, 8), s(5, 22)] },
      /*  6 */ { fireRate: 9, energyPerShot: 3, damage: 1, shots: [s(-6, -22), s(0, -8), s(0, 8), s(6, 22)] },
      /*  7 */ { fireRate: 9, energyPerShot: 4, damage: 1, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  8 */ { fireRate: 9, energyPerShot: 4, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  9 */ { fireRate: 10, energyPerShot: 4, damage: 2, shots: [s(-10, -26), s(-4, -12), s(0, 0), s(4, 12), s(10, 26)] },
      /* 10 */ { fireRate: 10, energyPerShot: 5, damage: 2, shots: [s(-12, -28), s(-6, -18), s(-2, -6), s(2, 6), s(6, 18), s(12, 28)] },
      /* 11 */ { fireRate: 11, energyPerShot: 5, damage: 2, shots: [s(-14, -30), s(-8, -20), s(-3, -10), s(0, 0), s(3, 10), s(8, 20), s(14, 30)] },
    ],
  },
  {
    id: 'nose.scatter-pipe',
    slot: 'nose',
    name: 'Scatter Pipe',
    blurb: 'Sprays pellets everywhere. Aiming is optional!',
    icon: 'icon-nose-scatter-pipe',
    price: 500,
    powerPrice: 120,
    shotSprite: 'shot-player-pellet',
    mount: 'mount-nose-scatter-pipe',
    unlock: { kind: 'level', level: 'rustfall-1' },
    levels: [
      /*  1 */ { fireRate: 5, energyPerShot: 3, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  2 */ { fireRate: 6, energyPerShot: 3, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  3 */ { fireRate: 6, energyPerShot: 4, damage: 1, shots: fan(950, -18, -6, 6, 18) },
      /*  4 */ { fireRate: 6, energyPerShot: 4, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  5 */ { fireRate: 7, energyPerShot: 4, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  6 */ { fireRate: 7, energyPerShot: 5, damage: 1, shots: fan(950, -25, -15, -5, 5, 15, 25) },
      /*  7 */ { fireRate: 7, energyPerShot: 5, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  8 */ { fireRate: 8, energyPerShot: 5, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  9 */ { fireRate: 8, energyPerShot: 6, damage: 1, shots: fan(950, -28, -20, -12, -4, 4, 12, 20, 28) },
      /* 10 */ { fireRate: 8, energyPerShot: 6, damage: 2, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /* 11 */ { fireRate: 9, energyPerShot: 7, damage: 2, shots: fan(950, -32, -24, -16, -8, 0, 8, 16, 24, 32) },
    ],
  },
  {
    id: 'nose.bolt-driver',
    slot: 'nose',
    name: 'Bolt Driver',
    blurb: 'Big bolts that punch through robots. Ka-chunk!',
    icon: 'icon-nose-bolt-driver',
    price: 1100,
    powerPrice: 160,
    shotSprite: 'shot-player-bolt',
    mount: 'mount-nose-bolt-driver',
    unlock: { kind: 'level', level: 'rustfall-3' },
    levels: [
      /*  1 */ { fireRate: 4.5, energyPerShot: 3, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  2 */ { fireRate: 5, energyPerShot: 3, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  3 */ { fireRate: 5, energyPerShot: 3, damage: 3, pierce: 3, shots: [s(0, 0, 1400)] },
      /*  4 */ { fireRate: 4.5, energyPerShot: 4, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  5 */ { fireRate: 5, energyPerShot: 4, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  6 */ { fireRate: 5, energyPerShot: 4, damage: 4, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  7 */ { fireRate: 5.5, energyPerShot: 5, damage: 4, pierce: 4, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  8 */ { fireRate: 5, energyPerShot: 5, damage: 4, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /*  9 */ { fireRate: 5.5, energyPerShot: 5, damage: 4, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 10 */ { fireRate: 6, energyPerShot: 6, damage: 5, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 11 */ { fireRate: 6.5, energyPerShot: 6, damage: 5, pierce: 5, shots: [s(-5, -20, 1400), s(0, 0, 1400), s(5, 20, 1400)] },
    ],
  },
];
