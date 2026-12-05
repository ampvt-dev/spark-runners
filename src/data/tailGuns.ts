/**
 * TAIL GUNS (Tyrian's "rear gun").
 * A Tail Gun has two modes. Tap the arrow button on the dashboard (or press T)
 * to switch between them while you fly. Both modes share one power level.
 *
 * On the power curve (see src/data/noseCannons.ts), each mode does about a
 * third (35%) of what its tier's best Nose Cannon does at the same power
 * level, and both modes do about the same. It needs 3.5 energy a second at
 * power 1, and 20 to 28 at power 11 (more for later worlds).
 */
import type { Shot, TailGun } from './types';

/** Shots at these angles. 180 = straight back, 90 = right, -90 = left. */
const at = (speed: number, ...angles: number[]): Shot[] =>
  angles.map((a) => ({ angle: a, speed, offsetX: a === 180 ? 0 : Math.sign(a) * 14 }));

export const TAIL_GUNS: TailGun[] = [
  {
    id: 'tail.back-blaster',
    slot: 'tail',
    name: 'Back Blaster',
    blurb: 'Shoots behind you. Or sideways! Sneaky robots beware.',
    icon: 'icon-tail-back-blaster',
    price: 300,
    powerPrice: 90,
    shotSprite: 'shot-player-dash',
    mount: 'mount-tail-back-blaster',
    unlock: { kind: 'level', level: 'rustfall-1' },
    modes: [
      {
        label: 'Back',
        icon: 'icon-tailmode-back',
        levels: [
          /*  1 */ { fireRate: 2.8, energyPerShot: 1.25, damage: 2, shots: at(900, 180) },
          /*  2 */ { fireRate: 3.5, energyPerShot: 1.19, damage: 2, shots: at(900, 180) },
          /*  3 */ { fireRate: 2.2, energyPerShot: 2.25, damage: 2, shots: at(900, 176, 184) },
          /*  4 */ { fireRate: 2.8, energyPerShot: 2.1, damage: 2, shots: at(900, 176, 184) },
          /*  5 */ { fireRate: 4.75, energyPerShot: 1.47, damage: 1, shots: at(900, 170, 180, 190) },
          /*  6 */ { fireRate: 2.95, energyPerShot: 2.83, damage: 2, shots: at(900, 170, 180, 190) },
          /*  7 */ { fireRate: 2.8, energyPerShot: 3.55, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /*  8 */ { fireRate: 3.5, energyPerShot: 3.38, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /*  9 */ { fireRate: 4.5, energyPerShot: 3.13, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /* 10 */ { fireRate: 4.5, energyPerShot: 3.73, damage: 2, shots: at(900, 160, 170, 180, 190, 200) },
          /* 11 */ { fireRate: 5.75, energyPerShot: 3.47, damage: 2, shots: at(900, 160, 170, 180, 190, 200) },
        ],
      },
      {
        label: 'Sides',
        icon: 'icon-tailmode-sides',
        levels: [
          /*  1 */ { fireRate: 2.8, energyPerShot: 1.25, damage: 1, shots: at(900, -90, 90) },
          /*  2 */ { fireRate: 3.5, energyPerShot: 1.19, damage: 1, shots: at(900, -90, 90) },
          /*  3 */ { fireRate: 2.2, energyPerShot: 2.25, damage: 1, shots: at(900, -85, -95, 85, 95) },
          /*  4 */ { fireRate: 2.8, energyPerShot: 2.1, damage: 1, shots: at(900, -85, -95, 85, 95) },
          /*  5 */ { fireRate: 2.35, energyPerShot: 2.99, damage: 1, shots: at(900, -80, -90, -100, 80, 90, 100) },
          /*  6 */ { fireRate: 2.95, energyPerShot: 2.83, damage: 1, shots: at(900, -80, -90, -100, 80, 90, 100) },
          /*  7 */ { fireRate: 3.75, energyPerShot: 2.65, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /*  8 */ { fireRate: 4.75, energyPerShot: 2.49, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /*  9 */ { fireRate: 6, energyPerShot: 2.35, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /* 10 */ { fireRate: 5.5, energyPerShot: 3.05, damage: 1, shots: at(900, -45, -70, -100, -125, 45, 70, 100, 125) },
          /* 11 */ { fireRate: 7, energyPerShot: 2.85, damage: 1, shots: at(900, -45, -70, -100, -125, 45, 70, 100, 125) },
        ],
      },
    ],
  },

  // --- Verdance shop (World 3). New Tail Guns go at the END (save codes number them by place). ---

  {
    // A jungle pod-launcher bolted on backwards. It SPRAYS seeds instead of
    // firing single shots: a wide fan behind you, or a spray out to both sides.
    // Great for robots that sneak up from behind (hint, hint).
    id: 'tail.seed-spitter',
    slot: 'tail',
    name: 'Seed Spitter',
    blurb: 'Sprays seeds behind you. Surprise, sneaky robots!',
    icon: 'icon-tail-seed-spitter',
    price: 1900,
    powerPrice: 180,
    shotSprite: 'shot-player-pellet',
    mount: 'mount-tail-seed-spitter',
    unlock: { kind: 'level', level: 'verdance-1' },
    modes: [
      {
        label: 'Back',
        icon: 'icon-tailmode-back',
        levels: [
          /*  1 */ { fireRate: 2.1, energyPerShot: 1.66, damage: 2, shots: at(850, 165, 180, 195) },
          /*  2 */ { fireRate: 2.65, energyPerShot: 1.6, damage: 2, shots: at(850, 165, 180, 195) },
          /*  3 */ { fireRate: 2.5, energyPerShot: 2.05, damage: 2, shots: at(850, 160, 173, 187, 200) },
          /*  4 */ { fireRate: 3.25, energyPerShot: 1.91, damage: 2, shots: at(850, 160, 173, 187, 200) },
          /*  5 */ { fireRate: 3.25, energyPerShot: 2.32, damage: 2, shots: at(850, 155, 167, 180, 193, 205) },
          /*  6 */ { fireRate: 4, energyPerShot: 2.29, damage: 2, shots: at(850, 155, 167, 180, 193, 205) },
          /*  7 */ { fireRate: 4.25, energyPerShot: 2.61, damage: 2, shots: at(850, 150, 162, 174, 186, 198, 210) },
          /*  8 */ { fireRate: 5.25, energyPerShot: 2.56, damage: 2, shots: at(850, 150, 162, 174, 186, 198, 210) },
          /*  9 */ { fireRate: 4.5, energyPerShot: 3.62, damage: 3, shots: at(850, 150, 162, 174, 186, 198, 210) },
          /* 10 */ { fireRate: 4.75, energyPerShot: 4.16, damage: 3, shots: at(850, 145, 157, 169, 180, 191, 203, 215) },
          /* 11 */ { fireRate: 5.25, energyPerShot: 4.57, damage: 3, shots: at(850, 142, 153, 164, 175, 185, 196, 207, 218) },
        ],
      },
      {
        label: 'Sides',
        icon: 'icon-tailmode-sides',
        levels: [
          /*  1 */ { fireRate: 3.25, energyPerShot: 1.07, damage: 1, shots: at(850, -90, -120, 90, 120) },
          /*  2 */ { fireRate: 4, energyPerShot: 1.06, damage: 1, shots: at(850, -90, -120, 90, 120) },
          /*  3 */ { fireRate: 3.25, energyPerShot: 1.58, damage: 1, shots: at(850, -80, -100, -125, 80, 100, 125) },
          /*  4 */ { fireRate: 4.25, energyPerShot: 1.46, damage: 1, shots: at(850, -80, -100, -125, 80, 100, 125) },
          /*  5 */ { fireRate: 4, energyPerShot: 1.89, damage: 1, shots: at(850, -75, -95, -115, -135, 75, 95, 115, 135) },
          /*  6 */ { fireRate: 5, energyPerShot: 1.83, damage: 1, shots: at(850, -75, -95, -115, -135, 75, 95, 115, 135) },
          /*  7 */ { fireRate: 6.25, energyPerShot: 1.77, damage: 1, shots: at(850, -75, -95, -115, -135, 75, 95, 115, 135) },
          /*  8 */ { fireRate: 4, energyPerShot: 3.36, damage: 2, shots: at(850, -75, -95, -115, -135, 75, 95, 115, 135) },
          /*  9 */ { fireRate: 4, energyPerShot: 4.08, damage: 2, shots: at(850, -70, -88, -106, -124, -142, 70, 88, 106, 124, 142) },
          /* 10 */ { fireRate: 5, energyPerShot: 3.95, damage: 2, shots: at(850, -70, -88, -106, -124, -142, 70, 88, 106, 124, 142) },
          /* 11 */ { fireRate: 4.25, energyPerShot: 5.64, damage: 3, shots: at(850, -70, -88, -106, -124, -142, 70, 88, 106, 124, 142) },
        ],
      },
    ],
  },

  {
    // Coral Deep's Tail Gun: a WIDE spray of slower pellets, like a splash behind you.
    // It spreads much wider than the Back Blaster, and drinks more energy at high power.
    // (Angles below -90 are back-left, so the left and right sides match.)
    id: 'tail.back-splash',
    slot: 'tail',
    name: 'Back Splash',
    blurb: 'Sprays a wide splash of pellets behind you. Sploosh!',
    icon: 'icon-tail-back-splash',
    price: 2400,
    powerPrice: 210,
    shotSprite: 'shot-player-pellet',
    mount: 'mount-tail-back-splash',
    unlock: { kind: 'level', level: 'coral-deep-3' },
    modes: [
      {
        label: 'Back',
        icon: 'icon-tailmode-back',
        levels: [
          /*  1 */ { fireRate: 3.25, energyPerShot: 1.07, damage: 2, shots: at(760, -165, 180, 165) },
          /*  2 */ { fireRate: 4, energyPerShot: 1.07, damage: 2, shots: at(760, -165, 180, 165) },
          /*  3 */ { fireRate: 3.75, energyPerShot: 1.41, damage: 2, shots: at(760, -160, -172, 172, 160) },
          /*  4 */ { fireRate: 4.75, energyPerShot: 1.37, damage: 2, shots: at(760, -160, -172, 172, 160) },
          /*  5 */ { fireRate: 4.75, energyPerShot: 1.69, damage: 2, shots: at(760, -155, -167, 180, 167, 155) },
          /*  6 */ { fireRate: 4, energyPerShot: 2.47, damage: 3, shots: at(760, -155, -167, 180, 167, 155) },
          /*  7 */ { fireRate: 4.25, energyPerShot: 2.86, damage: 3, shots: at(760, -150, -162, -174, 174, 162, 150) },
          /*  8 */ { fireRate: 5.25, energyPerShot: 2.85, damage: 3, shots: at(760, -150, -162, -174, 174, 162, 150) },
          /*  9 */ { fireRate: 5, energyPerShot: 3.69, damage: 4, shots: at(760, -150, -162, -174, 174, 162, 150) },
          /* 10 */ { fireRate: 5.5, energyPerShot: 4.13, damage: 4, shots: at(760, -145, -156, -168, 180, 168, 156, 145) },
          /* 11 */ { fireRate: 5.5, energyPerShot: 5.09, damage: 5, shots: at(760, -145, -156, -168, 180, 168, 156, 145) },
        ],
      },
      {
        label: 'Sides',
        icon: 'icon-tailmode-sides',
        levels: [
          /*  1 */ { fireRate: 2.35, energyPerShot: 1.48, damage: 2, shots: at(760, -100, -80, 80, 100) },
          /*  2 */ { fireRate: 3, energyPerShot: 1.43, damage: 2, shots: at(760, -100, -80, 80, 100) },
          /*  3 */ { fireRate: 2.5, energyPerShot: 2.12, damage: 2, shots: at(760, -110, -90, -70, 70, 90, 110) },
          /*  4 */ { fireRate: 3.25, energyPerShot: 2, damage: 2, shots: at(760, -110, -90, -70, 70, 90, 110) },
          /*  5 */ { fireRate: 3, energyPerShot: 2.68, damage: 2, shots: at(760, -120, -100, -80, -60, 60, 80, 100, 120) },
          /*  6 */ { fireRate: 3.75, energyPerShot: 2.63, damage: 2, shots: at(760, -120, -100, -80, -60, 60, 80, 100, 120) },
          /*  7 */ { fireRate: 4.75, energyPerShot: 2.56, damage: 2, shots: at(760, -130, -105, -80, -55, 55, 80, 105, 130) },
          /*  8 */ { fireRate: 6, energyPerShot: 2.5, damage: 2, shots: at(760, -130, -105, -80, -55, 55, 80, 105, 130) },
          /*  9 */ { fireRate: 5, energyPerShot: 3.69, damage: 3, shots: at(760, -130, -105, -80, -55, 55, 80, 105, 130) },
          /* 10 */ { fireRate: 5, energyPerShot: 4.54, damage: 3, shots: at(760, -140, -118, -96, -74, -52, 52, 74, 96, 118, 140) },
          /* 11 */ { fireRate: 4.75, energyPerShot: 5.89, damage: 4, shots: at(760, -140, -118, -96, -74, -52, 52, 74, 96, 118, 140) },
        ],
      },
    ],
  },
];
