/**
 * NOSE CANNONS (Tyrian's "front gun").
 * Each one has 11 power levels. Higher levels fire more and hit harder,
 * but they also need more energy, so a bigger Power Core helps.
 *
 * THE POWER CURVE: every cannon sits on one curve, so a cannon from a later
 * world is always a real step up (tiers: src/data/tiers.ts).
 *  - A tier's best cannon does about 16 damage a second at power 1 in
 *    Rustfall (tier 1), and 1.5 times as much for each tier after that.
 *  - Each power level adds about a quarter (power 11 is about 10 times power 1).
 *  - Every cannon needs about 12.75 energy a second at power 1. At power 11 it
 *    needs about what its own tier's best Power Core makes (src/data/cores.ts).
 * Each cannon keeps its own style (fan, V, saw, missiles...), so some are a
 * little under the curve: the Rivet Blaster, the Scatter Pipe (it hits
 * everything, so each shot is weaker), the Bolt Driver and the Wishbone.
 * Ship Power (src/systems/power.ts) adds it all up.
 *
 * Want to invent a cannon? Copy one, change the id and name, and play
 * with the numbers. Then add its icon to src/data/assets.ts.
 *
 * New cannons go at the END of the list (save codes number them by their place).
 * Why each one is the way it is: design/notes/new-weapons.md.
 */
import type { MissileStats, NoseCannon, Shot } from './types';
import { columns, vShots } from '../systems/shotPatterns';

/** A quick way to write a shot: angle, sideways offset, speed. */
const s = (angle: number, offsetX: number, speed = 1100): Shot => ({ angle, speed, offsetX });

/** A fan of shots at these angles (the offset follows the angle a little). */
const fan = (speed: number, ...angles: number[]): Shot[] => angles.map((a) => s(a, a * 0.6, speed));

/** Boom Tube missiles, one from each tube (sideways offsets), all flying straight ahead. */
const tubes = (...offsets: number[]): Shot[] => offsets.map((x) => s(0, x, 1000));

/**
 * How a Boom Tube missile flies: it creeps out at 140 for `kickAfter` seconds,
 * then rockets off. Its blast hits robots within `blastRadius` for `blastDamage`.
 */
const boom = (kickAfter: number, blastRadius: number, blastDamage: number): MissileStats => ({ launchSpeed: 140, kickAfter, blastRadius, blastDamage });

/**
 * Thistle Blaster thorns: each pair starts out to the sides and angles IN,
 * so the two thorns cross in front of the ship. A pair is [how far out, angle].
 * `middle` adds one thorn straight up the middle.
 */
const thorns = (middle: boolean, ...pairs: [offset: number, angle: number][]): Shot[] => {
  const shots: Shot[] = [];
  for (const [offset, angle] of pairs) {
    shots.push(s(angle, -offset, 1150)); // from the left, angled right
    shots.push(s(-angle, offset, 1150)); // from the right, angled left
  }
  if (middle) shots.push(s(0, 0, 1150));
  return shots;
};

/** How a Bubble Popper bubble flies: it bobs out a bit faster than a Boom Tube missile, then zooms. */
const bubble = (blastRadius: number, blastDamage: number): MissileStats => ({ launchSpeed: 220, kickAfter: 0.25, blastRadius, blastDamage });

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
      /*  1 */ { fireRate: 7, energyPerShot: 1.82, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  2 */ { fireRate: 8.75, energyPerShot: 1.62, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  3 */ { fireRate: 7.5, energyPerShot: 2.11, damage: 1, shots: [s(0, -16), s(0, 0), s(0, 16)] },
      /*  4 */ { fireRate: 9.25, energyPerShot: 1.91, damage: 1, shots: [s(-4, -16), s(0, 0), s(4, 16)] },
      /*  5 */ { fireRate: 8.75, energyPerShot: 2.25, damage: 1, shots: [s(-5, -22), s(0, -8), s(0, 8), s(5, 22)] },
      /*  6 */ { fireRate: 5.5, energyPerShot: 4, damage: 2, shots: [s(-6, -22), s(0, -8), s(0, 8), s(6, 22)] },
      /*  7 */ { fireRate: 5.5, energyPerShot: 4.46, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  8 */ { fireRate: 7, energyPerShot: 3.91, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  9 */ { fireRate: 9, energyPerShot: 3.39, damage: 2, shots: [s(-10, -26), s(-4, -12), s(0, 0), s(4, 12), s(10, 26)] },
      /* 10 */ { fireRate: 9.25, energyPerShot: 3.68, damage: 2, shots: [s(-12, -28), s(-6, -18), s(-2, -6), s(2, 6), s(6, 18), s(12, 28)] },
      /* 11 */ { fireRate: 10, energyPerShot: 3.8, damage: 2, shots: [s(-14, -30), s(-8, -20), s(-3, -10), s(0, 0), s(3, 10), s(8, 20), s(14, 30)] },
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
      /*  1 */ { fireRate: 4.25, energyPerShot: 3, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  2 */ { fireRate: 5.5, energyPerShot: 2.58, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  3 */ { fireRate: 5, energyPerShot: 3.17, damage: 1, shots: fan(950, -18, -6, 6, 18) },
      /*  4 */ { fireRate: 5, energyPerShot: 3.53, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  5 */ { fireRate: 6.5, energyPerShot: 3.03, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  6 */ { fireRate: 6.75, energyPerShot: 3.26, damage: 1, shots: fan(950, -25, -15, -5, 5, 15, 25) },
      /*  7 */ { fireRate: 7.25, energyPerShot: 3.38, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  8 */ { fireRate: 9.25, energyPerShot: 2.96, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  9 */ { fireRate: 10.25, energyPerShot: 2.97, damage: 1, shots: fan(950, -28, -20, -12, -4, 4, 12, 20, 28) },
      /* 10 */ { fireRate: 7.25, energyPerShot: 4.69, damage: 2, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /* 11 */ { fireRate: 7.25, energyPerShot: 5.24, damage: 2, shots: fan(950, -32, -24, -16, -8, 0, 8, 16, 24, 32) },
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
      /*  1 */ { fireRate: 4.5, energyPerShot: 2.83, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  2 */ { fireRate: 5.75, energyPerShot: 2.47, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  3 */ { fireRate: 5, energyPerShot: 3.17, damage: 4, pierce: 3, shots: [s(0, 0, 1400)] },
      /*  4 */ { fireRate: 4.25, energyPerShot: 4.16, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  5 */ { fireRate: 5.25, energyPerShot: 3.75, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  6 */ { fireRate: 5, energyPerShot: 4.4, damage: 4, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  7 */ { fireRate: 5.75, energyPerShot: 4.26, damage: 4, pierce: 4, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  8 */ { fireRate: 5, energyPerShot: 5.47, damage: 4, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /*  9 */ { fireRate: 5, energyPerShot: 6.1, damage: 5, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 10 */ { fireRate: 6.25, energyPerShot: 5.45, damage: 5, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 11 */ { fireRate: 6.5, energyPerShot: 5.84, damage: 6, pierce: 5, shots: [s(-5, -20, 1400), s(0, 0, 1400), s(5, 20, 1400)] },
    ],
  },

  // --- Added after the kids asked for "weird on-theme weapons" -------------------

  {
    // A SAW, not a gun: no bullets at all. A spinning wrench-blade in front of
    // the nose bites every robot it touches. Fly close! (src/systems/saw.ts)
    // fireRate = bites per second, energyPerShot = energy per bite (only when it bites),
    // damage = per bite. From power 5 it also chews up robot bullets.
    id: 'nose.wrench-saw',
    slot: 'nose',
    name: 'Wrench Saw',
    blurb: 'A spinning wrench buzzsaw. Get close and chew robots!',
    icon: 'icon-nose-wrench-saw',
    price: 1400,
    powerPrice: 170,
    shotSprite: 'blade-wrench-saw', // for a saw: the blade (the game spins it)
    mount: 'mount-nose-wrench-saw',
    unlock: { kind: 'level', level: 'rustfall-4' },
    levels: [
      /*  1 */ { fireRate: 8, energyPerShot: 1.59, damage: 2, shots: [], saw: { reach: 40, radius: 30 } },
      /*  2 */ { fireRate: 6.75, energyPerShot: 2.1, damage: 3, shots: [], saw: { reach: 41, radius: 31 } },
      /*  3 */ { fireRate: 8.5, energyPerShot: 1.86, damage: 3, shots: [], saw: { reach: 42, radius: 32 } },
      /*  4 */ { fireRate: 8, energyPerShot: 2.21, damage: 4, shots: [], saw: { reach: 43, radius: 33 } },
      /*  5 */ { fireRate: 10, energyPerShot: 1.97, damage: 4, shots: [], saw: { reach: 44, radius: 34, eatsShots: true } },
      /*  6 */ { fireRate: 10.25, energyPerShot: 2.14, damage: 5, shots: [], saw: { reach: 45, radius: 35, eatsShots: true } },
      /*  7 */ { fireRate: 10.75, energyPerShot: 2.28, damage: 6, shots: [], saw: { reach: 46, radius: 36, eatsShots: true } },
      /*  8 */ { fireRate: 11.5, energyPerShot: 2.38, damage: 7, shots: [], saw: { reach: 47, radius: 37, eatsShots: true } },
      /*  9 */ { fireRate: 11.25, energyPerShot: 2.71, damage: 9, shots: [], saw: { reach: 48, radius: 38, eatsShots: true } },
      /* 10 */ { fireRate: 11.75, energyPerShot: 2.89, damage: 11, shots: [], saw: { reach: 49, radius: 39, eatsShots: true } },
      /* 11 */ { fireRate: 11.5, energyPerShot: 3.3, damage: 14, shots: [], saw: { reach: 50, radius: 40, eatsShots: true } },
    ],
  },
  {
    // Heavy MISSILES: each one creeps out of the tube, then its rocket kicks in
    // and it zooms straight ahead. Aim where the robot WILL be! It goes BOOM:
    // a big blast (75 wide at power 1, 130 at power 11) hits every robot
    // near the bang for 60% of a direct hit. (src/systems/missiles.ts)
    id: 'nose.boom-tube',
    slot: 'nose',
    name: 'Boom Tube',
    blurb: 'Slow-start missiles that go BOOM. Aim ahead!',
    icon: 'icon-nose-boom-tube',
    price: 1800,
    powerPrice: 200,
    shotSprite: 'shot-player-missile',
    mount: 'mount-nose-boom-tube',
    unlock: { kind: 'level', level: 'frostline-1' },
    levels: [
      /*  1 */ { fireRate: 1.4, energyPerShot: 9.1, damage: 13, shots: [s(0, 0, 1000)], missile: boom(0.3, 75, 8) },
      /*  2 */ { fireRate: 1.55, energyPerShot: 9.46, damage: 15, shots: [s(0, 0, 1000)], missile: boom(0.3, 81, 9) },
      /*  3 */ { fireRate: 1.6, energyPerShot: 10.55, damage: 18, shots: [s(0, 0, 1000)], missile: boom(0.28, 86, 11) },
      /*  4 */ { fireRate: 1.35, energyPerShot: 14.39, damage: 14, shots: tubes(-14, 14), missile: boom(0.28, 92, 8) },
      /*  5 */ { fireRate: 1.45, energyPerShot: 15.42, damage: 16, shots: tubes(-14, 14), missile: boom(0.26, 97, 10) },
      /*  6 */ { fireRate: 1.55, energyPerShot: 16.61, damage: 19, shots: tubes(-14, 14), missile: boom(0.26, 103, 11) },
      /*  7 */ { fireRate: 1.3, energyPerShot: 22.79, damage: 19, shots: tubes(-20, 0, 20), missile: boom(0.24, 108, 11) },
      /*  8 */ { fireRate: 1.4, energyPerShot: 24.36, damage: 22, shots: tubes(-20, 0, 20), missile: boom(0.24, 114, 13) },
      /*  9 */ { fireRate: 1.5, energyPerShot: 26.17, damage: 26, shots: tubes(-20, 0, 20), missile: boom(0.22, 119, 16) },
      /* 10 */ { fireRate: 1.4, energyPerShot: 32.27, damage: 26, shots: tubes(-30, -10, 10, 30), missile: boom(0.22, 125, 16) },
      /* 11 */ { fireRate: 1.5, energyPerShot: 34.66, damage: 31, shots: tubes(-30, -10, 10, 30), missile: boom(0.2, 130, 19) },
    ],
  },
  {
    // A V of shots, like a wishbone: two arms angled out from the nose, and
    // NOTHING up the middle. Put a robot on an arm! Up close, both arms hit.
    // (The Scatter Pipe sprays a fan; this fires two strong arms with a gap.)
    id: 'nose.wishbone',
    slot: 'nose',
    name: 'Wishbone',
    blurb: 'Shoots a V. Line robots up on the arms!',
    icon: 'icon-nose-wishbone',
    price: 800,
    powerPrice: 140,
    shotSprite: 'shot-player-chevron',
    mount: 'mount-nose-wishbone',
    unlock: { kind: 'level', level: 'rustfall-2' },
    levels: [
      /*  1 */ { fireRate: 7.5, energyPerShot: 1.7, damage: 1, shots: vShots(1150, [10, 1]) },
      /*  2 */ { fireRate: 9.5, energyPerShot: 1.49, damage: 1, shots: vShots(1150, [10, 1]) },
      /*  3 */ { fireRate: 12, energyPerShot: 1.32, damage: 1, shots: vShots(1150, [11, 1]) },
      /*  4 */ { fireRate: 7.5, energyPerShot: 2.35, damage: 2, shots: vShots(1150, [11, 1]) },
      /*  5 */ { fireRate: 9.5, energyPerShot: 2.07, damage: 2, shots: vShots(1150, [12, 1]) },
      /*  6 */ { fireRate: 6, energyPerShot: 3.66, damage: 2, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  7 */ { fireRate: 7.5, energyPerShot: 3.27, damage: 2, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  8 */ { fireRate: 9.5, energyPerShot: 2.88, damage: 2, shots: vShots(1150, [13, 1], [26, 1]) },
      /*  9 */ { fireRate: 8, energyPerShot: 3.81, damage: 3, shots: vShots(1150, [13, 1], [26, 1]) },
      /* 10 */ { fireRate: 6.75, energyPerShot: 5.04, damage: 3, shots: vShots(1150, [13, 2], [26, 1]) },
      /* 11 */ { fireRate: 9.5, energyPerShot: 4, damage: 2, shots: vShots(1150, [14, 2], [28, 1], [42, 1]) },
    ],
  },
  {
    // A super-fast stream of nails, ALWAYS straight ahead. It never angles out:
    // more power means faster, harder nails, then extra columns side by side.
    // Get right under a robot and hammer it!
    id: 'nose.nail-gun',
    slot: 'nose',
    name: 'Nail Gun',
    blurb: 'Rat-a-tat nails, straight ahead only. Hammer time!',
    icon: 'icon-nose-nail-gun',
    price: 2200,
    powerPrice: 220,
    shotSprite: 'shot-player-nail',
    mount: 'mount-nose-nail-gun',
    unlock: { kind: 'level', level: 'frostline-2' },
    levels: [
      /*  1 */ { fireRate: 24, energyPerShot: 0.53, damage: 1, shots: columns(1500, 1, 0) },
      /*  2 */ { fireRate: 15, energyPerShot: 0.97, damage: 2, shots: columns(1500, 1, 0) },
      /*  3 */ { fireRate: 19, energyPerShot: 0.88, damage: 2, shots: columns(1500, 1, 0) },
      /*  4 */ { fireRate: 24, energyPerShot: 0.8, damage: 1, shots: columns(1500, 2, 10) },
      /*  5 */ { fireRate: 15, energyPerShot: 1.49, damage: 2, shots: columns(1500, 2, 10) },
      /*  6 */ { fireRate: 19, energyPerShot: 1.35, damage: 2, shots: columns(1500, 2, 10) },
      /*  7 */ { fireRate: 16, energyPerShot: 1.85, damage: 2, shots: columns(1500, 3, 10) },
      /*  8 */ { fireRate: 20.25, energyPerShot: 1.68, damage: 2, shots: columns(1500, 3, 10) },
      /*  9 */ { fireRate: 17, energyPerShot: 2.3, damage: 3, shots: columns(1500, 3, 10) },
      /* 10 */ { fireRate: 16, energyPerShot: 2.82, damage: 4, shots: columns(1500, 3, 10) },
      /* 11 */ { fireRate: 20.25, energyPerShot: 2.56, damage: 3, shots: columns(1500, 4, 10) },
    ],
  },

  // --- Neon Bazaar's shop (World 5) -------------------------------------------

  {
    // Long glowing neon tubes that zap straight through a whole row of robots.
    // Slow and hungry, but each tube hits hard and goes through 3 to 6 robots.
    // Power 11 needs almost all of an Arcade Reactor (104 of its 110 a second).
    id: 'nose.neon-noodle',
    slot: 'nose',
    name: 'Neon Noodle',
    blurb: 'Long neon tubes that zap through rows of robots.',
    icon: 'icon-nose-neon-noodle',
    price: 3500,
    powerPrice: 270,
    shotSprite: 'shot-player-noodle',
    mount: 'mount-nose-neon-noodle',
    unlock: { kind: 'level', level: 'neon-bazaar-3' },
    levels: [
      /*  1 */ { fireRate: 3.25, energyPerShot: 3.92, damage: 21, pierce: 3, shots: columns(1600, 1, 0) },
      /*  2 */ { fireRate: 3.5, energyPerShot: 4.49, damage: 24, pierce: 3, shots: columns(1600, 1, 0) },
      /*  3 */ { fireRate: 3.5, energyPerShot: 5.54, damage: 31, pierce: 3, shots: columns(1600, 1, 0) },
      /*  4 */ { fireRate: 2.95, energyPerShot: 8.11, damage: 23, pierce: 3, shots: columns(1600, 2, 24) },
      /*  5 */ { fireRate: 3.5, energyPerShot: 8.43, damage: 23, pierce: 4, shots: columns(1600, 2, 24) },
      /*  6 */ { fireRate: 3.5, energyPerShot: 10.4, damage: 28, pierce: 4, shots: columns(1600, 2, 24) },
      /*  7 */ { fireRate: 3.5, energyPerShot: 12.83, damage: 24, pierce: 4, shots: columns(1600, 3, 18) },
      /*  8 */ { fireRate: 4, energyPerShot: 13.85, damage: 26, pierce: 5, shots: columns(1600, 3, 18) },
      /*  9 */ { fireRate: 4, energyPerShot: 17.08, damage: 33, pierce: 5, shots: columns(1600, 3, 18) },
      /* 10 */ { fireRate: 4, energyPerShot: 21.07, damage: 31, pierce: 5, shots: columns(1600, 4, 18) },
      /* 11 */ { fireRate: 4.5, energyPerShot: 23.11, damage: 35, pierce: 6, shots: columns(1600, 4, 18) },
    ],
  },

  // --- The Null Citadel's shop (World 6) --------------------------------------

  {
    // A fan of spinning brass cogs that each go through two or three robots.
    // A wide, steady cannon: good for crowds, and power 11 still fits a
    // Mighty Mainspring (128 of its 136 energy a second).
    id: 'nose.cog-cannon',
    slot: 'nose',
    name: 'Cog Cannon',
    blurb: 'Fires a fan of spinning cogs. They go right through!',
    icon: 'icon-nose-cog-cannon',
    price: 4200,
    powerPrice: 300,
    shotSprite: 'shot-player-cog',
    mount: 'mount-nose-cog-cannon',
    unlock: { kind: 'level', level: 'null-citadel-2' },
    levels: [
      /*  1 */ { fireRate: 4, energyPerShot: 3.18, damage: 14, pierce: 2, shots: fan(1150, -8, 8) },
      /*  2 */ { fireRate: 5, energyPerShot: 3.21, damage: 14, pierce: 2, shots: fan(1150, -8, 8) },
      /*  3 */ { fireRate: 4, energyPerShot: 5.05, damage: 15, pierce: 2, shots: fan(1150, -12, 0, 12) },
      /*  4 */ { fireRate: 4.5, energyPerShot: 5.65, damage: 16, pierce: 2, shots: fan(1150, -12, 0, 12) },
      /*  5 */ { fireRate: 5, energyPerShot: 6.41, damage: 14, pierce: 2, shots: fan(1150, -15, -5, 5, 15) },
      /*  6 */ { fireRate: 5.25, energyPerShot: 7.69, damage: 17, pierce: 2, shots: fan(1150, -15, -5, 5, 15) },
      /*  7 */ { fireRate: 4.5, energyPerShot: 11.3, damage: 18, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /*  8 */ { fireRate: 5, energyPerShot: 12.81, damage: 20, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /*  9 */ { fireRate: 5, energyPerShot: 16.13, damage: 26, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /* 10 */ { fireRate: 5, energyPerShot: 20.32, damage: 27, pierce: 3, shots: fan(1150, -20, -12, -4, 4, 12, 20) },
      /* 11 */ { fireRate: 5.5, energyPerShot: 23.27, damage: 27, pierce: 3, shots: fan(1150, -21, -14, -7, 0, 7, 14, 21) },
    ],
  },

  // --- Supernova's Hangar tier (only in the shop once Supernova is unlocked) ---

  {
    // A wide fan of twinkly gold stars that each go through 2 robots, and
    // LOTS of them: up to 8 at power 11. The strongest cannon of all.
    // Power 11 needs 132 energy a second, just under a Mighty Mainspring's 136.
    id: 'nose.star-shower',
    slot: 'nose',
    name: 'Star Shower',
    blurb: 'A whole fan of shooting stars. Make a wish!',
    icon: 'icon-nose-star-shower',
    price: 5000,
    powerPrice: 340,
    shotSprite: 'shot-player-star',
    mount: 'mount-nose-star-shower',
    unlock: { kind: 'supernova' },
    levels: [
      /*  1 */ { fireRate: 6.25, energyPerShot: 2.04, damage: 9, pierce: 2, shots: fan(1250, -6, 0, 6) },
      /*  2 */ { fireRate: 7, energyPerShot: 2.3, damage: 10, pierce: 2, shots: fan(1250, -6, 0, 6) },
      /*  3 */ { fireRate: 8, energyPerShot: 2.54, damage: 9, pierce: 2, shots: fan(1250, -8, -3, 3, 8) },
      /*  4 */ { fireRate: 8.25, energyPerShot: 3.11, damage: 10, pierce: 2, shots: fan(1250, -8, -3, 3, 8) },
      /*  5 */ { fireRate: 8.25, energyPerShot: 3.93, damage: 10, pierce: 2, shots: fan(1250, -10, -5, 0, 5, 10) },
      /*  6 */ { fireRate: 8, energyPerShot: 5.12, damage: 13, pierce: 2, shots: fan(1250, -10, -5, 0, 5, 10) },
      /*  7 */ { fireRate: 9.25, energyPerShot: 5.6, damage: 12, pierce: 2, shots: fan(1250, -12, -6, -2, 2, 6, 12) },
      /*  8 */ { fireRate: 9.25, energyPerShot: 7.07, damage: 15, pierce: 2, shots: fan(1250, -12, -6, -2, 2, 6, 12) },
      /*  9 */ { fireRate: 8.75, energyPerShot: 9.45, damage: 17, pierce: 2, shots: fan(1250, -14, -9, -4, 0, 4, 9, 14) },
      /* 10 */ { fireRate: 10, energyPerShot: 10.44, damage: 19, pierce: 2, shots: fan(1250, -14, -9, -4, 0, 4, 9, 14) },
      /* 11 */ { fireRate: 10, energyPerShot: 13.2, damage: 21, pierce: 2, shots: fan(1250, -16, -11, -6, -2, 2, 6, 11, 16) },
    ],
  },

  // --- Verdance's shop (World 3), added in the depth pass ----------------------

  {
    // Thorny darts in criss-crossing pairs: each pair starts wide and crosses
    // in front of the nose, so robots right ahead get hit twice. More pairs
    // (and a thorn up the middle) as it powers up.
    id: 'nose.thistle-blaster',
    slot: 'nose',
    name: 'Thistle Blaster',
    blurb: 'Thorny darts that criss-cross. Prickly for robots!',
    icon: 'icon-nose-thistle-blaster',
    price: 2600,
    powerPrice: 240,
    shotSprite: 'shot-player-thorn',
    mount: 'mount-nose-thistle-blaster',
    unlock: { kind: 'level', level: 'verdance-2' },
    levels: [
      /*  1 */ { fireRate: 6, energyPerShot: 2.12, damage: 3, shots: thorns(false, [26, 6]) },
      /*  2 */ { fireRate: 7.5, energyPerShot: 2, damage: 3, shots: thorns(false, [26, 6]) },
      /*  3 */ { fireRate: 6.25, energyPerShot: 2.85, damage: 3, shots: thorns(true, [26, 6]) },
      /*  4 */ { fireRate: 8, energyPerShot: 2.63, damage: 3, shots: thorns(true, [26, 6]) },
      /*  5 */ { fireRate: 5.75, energyPerShot: 4.33, damage: 4, shots: thorns(false, [26, 6], [44, 9]) },
      /*  6 */ { fireRate: 5.75, energyPerShot: 5.12, damage: 4, shots: thorns(true, [26, 6], [44, 9]) },
      /*  7 */ { fireRate: 7.25, energyPerShot: 4.8, damage: 4, shots: thorns(true, [26, 6], [44, 9]) },
      /*  8 */ { fireRate: 6, energyPerShot: 6.85, damage: 5, shots: thorns(false, [26, 6], [44, 9], [62, 12]) },
      /*  9 */ { fireRate: 6.5, energyPerShot: 7.48, damage: 5, shots: thorns(true, [26, 6], [44, 9], [62, 12]) },
      /* 10 */ { fireRate: 6.75, energyPerShot: 8.52, damage: 6, shots: thorns(true, [26, 6], [44, 9], [62, 12]) },
      /* 11 */ { fireRate: 6.75, energyPerShot: 10.07, damage: 6, shots: thorns(true, [26, 6], [44, 9], [62, 12], [80, 15]) },
    ],
  },

  // --- Coral Deep's shop (World 4), added in the depth pass ---------------------

  {
    // A fan of fizzy bubble missiles. Each bubble bobs out, zooms off and POPS
    // on a robot, splashing the robots next to it (60% of a direct hit).
    // Smaller booms than the Boom Tube, but lots of them!
    id: 'nose.bubble-popper',
    slot: 'nose',
    name: 'Bubble Popper',
    blurb: 'Fizzy bubble missiles that pop on robots. Pop pop pop!',
    icon: 'icon-nose-bubble-popper',
    price: 3000,
    powerPrice: 250,
    shotSprite: 'shot-player-bubble',
    mount: 'mount-nose-bubble-popper',
    unlock: { kind: 'level', level: 'coral-deep-1' },
    levels: [
      /*  1 */ { fireRate: 1.55, energyPerShot: 8.22, damage: 9, shots: fan(800, -8, 0, 8), missile: bubble(50, 5) },
      /*  2 */ { fireRate: 1.75, energyPerShot: 8.8, damage: 10, shots: fan(800, -8, 0, 8), missile: bubble(53, 6) },
      /*  3 */ { fireRate: 1.85, energyPerShot: 10.07, damage: 12, shots: fan(800, -8, 0, 8), missile: bubble(56, 7) },
      /*  4 */ { fireRate: 1.6, energyPerShot: 14.07, damage: 13, shots: fan(800, -12, -4, 4, 12), missile: bubble(59, 8) },
      /*  5 */ { fireRate: 1.75, energyPerShot: 15.56, damage: 15, shots: fan(800, -12, -4, 4, 12), missile: bubble(62, 9) },
      /*  6 */ { fireRate: 1.75, energyPerShot: 18.81, damage: 19, shots: fan(800, -12, -4, 4, 12), missile: bubble(65, 11) },
      /*  7 */ { fireRate: 1.65, energyPerShot: 24.11, damage: 20, shots: fan(800, -14, -7, 0, 7, 14), missile: bubble(68, 12) },
      /*  8 */ { fireRate: 1.75, energyPerShot: 27.49, damage: 24, shots: fan(800, -14, -7, 0, 7, 14), missile: bubble(71, 14) },
      /*  9 */ { fireRate: 1.75, energyPerShot: 33.23, damage: 30, shots: fan(800, -14, -7, 0, 7, 14), missile: bubble(74, 18) },
      /* 10 */ { fireRate: 1.6, energyPerShot: 43.94, damage: 35, shots: fan(800, -16, -10, -3, 3, 10, 16), missile: bubble(77, 21) },
      /* 11 */ { fireRate: 1.75, energyPerShot: 48.57, damage: 40, shots: fan(800, -16, -10, -3, 3, 10, 16), missile: bubble(80, 24) },
    ],
  },
];
