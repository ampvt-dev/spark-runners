/**
 * NOSE CANNONS (Tyrian's "front gun").
 * Each one has 11 power levels. Higher levels fire more and hit harder,
 * but they also need more energy, so a bigger Power Core helps.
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
      /*  6 */ { fireRate: 9, energyPerShot: 3, damage: 2, shots: [s(-6, -22), s(0, -8), s(0, 8), s(6, 22)] },
      /*  7 */ { fireRate: 9, energyPerShot: 4, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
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
      /* 11 */ { fireRate: 9, energyPerShot: 6, damage: 2, shots: fan(950, -32, -24, -16, -8, 0, 8, 16, 24, 32) },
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
      /*  1 */ { fireRate: 7, energyPerShot: 1.9, damage: 3, shots: [], saw: { reach: 40, radius: 30 } },
      /*  2 */ { fireRate: 8, energyPerShot: 1.9, damage: 3, shots: [], saw: { reach: 41, radius: 31 } },
      /*  3 */ { fireRate: 8, energyPerShot: 2.5, damage: 4, shots: [], saw: { reach: 42, radius: 32 } },
      /*  4 */ { fireRate: 9, energyPerShot: 2.5, damage: 4, shots: [], saw: { reach: 43, radius: 33 } },
      /*  5 */ { fireRate: 9, energyPerShot: 3, damage: 5, shots: [], saw: { reach: 44, radius: 34, eatsShots: true } },
      /*  6 */ { fireRate: 10, energyPerShot: 3, damage: 6, shots: [], saw: { reach: 45, radius: 35, eatsShots: true } },
      /*  7 */ { fireRate: 10, energyPerShot: 3.5, damage: 7, shots: [], saw: { reach: 46, radius: 36, eatsShots: true } },
      /*  8 */ { fireRate: 11, energyPerShot: 3.5, damage: 8, shots: [], saw: { reach: 47, radius: 37, eatsShots: true } },
      /*  9 */ { fireRate: 11, energyPerShot: 4, damage: 9, shots: [], saw: { reach: 48, radius: 38, eatsShots: true } },
      /* 10 */ { fireRate: 12, energyPerShot: 4, damage: 10, shots: [], saw: { reach: 49, radius: 39, eatsShots: true } },
      /* 11 */ { fireRate: 12, energyPerShot: 4.5, damage: 12, shots: [], saw: { reach: 50, radius: 40, eatsShots: true } },
    ],
  },
  {
    // Heavy MISSILES: each one creeps out of the tube, then its rocket kicks in
    // and it zooms straight ahead. Aim where the robot WILL be! It goes boom
    // and hurts robots right next to the bang too. (src/systems/missiles.ts)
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
      /*  1 */ { fireRate: 1.4, energyPerShot: 9.5, damage: 10, shots: [s(0, 0, 1000)], missile: boom(0.3, 50, 4) },
      /*  2 */ { fireRate: 1.5, energyPerShot: 10, damage: 11, shots: [s(0, 0, 1000)], missile: boom(0.3, 52, 4) },
      /*  3 */ { fireRate: 1.6, energyPerShot: 10, damage: 12, shots: [s(0, 0, 1000)], missile: boom(0.28, 56, 5) },
      /*  4 */ { fireRate: 1.3, energyPerShot: 14, damage: 12, shots: tubes(-14, 14), missile: boom(0.28, 56, 5) },
      /*  5 */ { fireRate: 1.4, energyPerShot: 14, damage: 13, shots: tubes(-14, 14), missile: boom(0.26, 60, 6) },
      /*  6 */ { fireRate: 1.5, energyPerShot: 15, damage: 14, shots: tubes(-14, 14), missile: boom(0.26, 62, 6) },
      /*  7 */ { fireRate: 1.3, energyPerShot: 20, damage: 14, shots: tubes(-20, 0, 20), missile: boom(0.24, 64, 7) },
      /*  8 */ { fireRate: 1.4, energyPerShot: 21, damage: 16, shots: tubes(-20, 0, 20), missile: boom(0.24, 68, 7) },
      /*  9 */ { fireRate: 1.5, energyPerShot: 22, damage: 18, shots: tubes(-20, 0, 20), missile: boom(0.22, 70, 8) },
      /* 10 */ { fireRate: 1.4, energyPerShot: 28, damage: 18, shots: tubes(-30, -10, 10, 30), missile: boom(0.22, 74, 8) },
      /* 11 */ { fireRate: 1.5, energyPerShot: 30, damage: 20, shots: tubes(-30, -10, 10, 30), missile: boom(0.2, 80, 9) },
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
      /*  1 */ { fireRate: 7, energyPerShot: 1.9, damage: 2, shots: vShots(1150, [10, 1]) },
      /*  2 */ { fireRate: 8, energyPerShot: 2, damage: 2, shots: vShots(1150, [10, 1]) },
      /*  3 */ { fireRate: 9, energyPerShot: 2, damage: 2, shots: vShots(1150, [11, 1]) },
      /*  4 */ { fireRate: 8, energyPerShot: 3, damage: 3, shots: vShots(1150, [11, 1]) },
      /*  5 */ { fireRate: 9, energyPerShot: 3, damage: 3, shots: vShots(1150, [12, 1]) },
      /*  6 */ { fireRate: 6, energyPerShot: 4.5, damage: 3, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  7 */ { fireRate: 7, energyPerShot: 4.5, damage: 3, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  8 */ { fireRate: 8, energyPerShot: 5, damage: 3, shots: vShots(1150, [13, 1], [26, 1]) },
      /*  9 */ { fireRate: 9, energyPerShot: 5, damage: 3, shots: vShots(1150, [13, 1], [26, 1]) },
      /* 10 */ { fireRate: 8, energyPerShot: 6, damage: 3, shots: vShots(1150, [13, 2], [26, 1]) },
      /* 11 */ { fireRate: 8, energyPerShot: 7, damage: 3, shots: vShots(1150, [14, 2], [28, 1], [42, 1]) },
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
      /*  1 */ { fireRate: 18, energyPerShot: 0.75, damage: 1, shots: columns(1500, 1, 0) },
      /*  2 */ { fireRate: 20, energyPerShot: 0.8, damage: 1, shots: columns(1500, 1, 0) },
      /*  3 */ { fireRate: 22, energyPerShot: 0.9, damage: 1, shots: columns(1500, 1, 0) },
      /*  4 */ { fireRate: 16, energyPerShot: 1.4, damage: 1, shots: columns(1500, 2, 10) },
      /*  5 */ { fireRate: 18, energyPerShot: 1.4, damage: 1, shots: columns(1500, 2, 10) },
      /*  6 */ { fireRate: 20, energyPerShot: 1.4, damage: 1, shots: columns(1500, 2, 10) },
      /*  7 */ { fireRate: 18, energyPerShot: 1.9, damage: 1, shots: columns(1500, 3, 10) },
      /*  8 */ { fireRate: 20, energyPerShot: 1.9, damage: 1, shots: columns(1500, 3, 10) },
      /*  9 */ { fireRate: 16, energyPerShot: 2.7, damage: 2, shots: columns(1500, 3, 10) },
      /* 10 */ { fireRate: 18, energyPerShot: 2.7, damage: 2, shots: columns(1500, 3, 10) },
      /* 11 */ { fireRate: 18, energyPerShot: 3.1, damage: 2, shots: columns(1500, 4, 10) },
    ],
  },

  // --- Neon Bazaar's shop (World 5) -------------------------------------------

  {
    // Long glowing neon tubes that zap straight through a whole row of robots.
    // Slow and hungry, but each tube hits hard and goes through 3 to 6 robots.
    // Power 10 and 11 need almost all of a Thunder Toaster (54 of its 56 a second).
    id: 'nose.neon-noodle',
    slot: 'nose',
    name: 'Neon Noodle',
    blurb: 'Long neon tubes that zap through rows of robots.',
    icon: 'icon-nose-neon-noodle',
    price: 3200,
    powerPrice: 260,
    shotSprite: 'shot-player-noodle',
    mount: 'mount-nose-neon-noodle',
    unlock: { kind: 'level', level: 'neon-bazaar-3' },
    levels: [
      /*  1 */ { fireRate: 3.25, energyPerShot: 4, damage: 4, pierce: 3, shots: columns(1600, 1, 0) },
      /*  2 */ { fireRate: 3.5, energyPerShot: 4, damage: 4, pierce: 3, shots: columns(1600, 1, 0) },
      /*  3 */ { fireRate: 3.5, energyPerShot: 4, damage: 5, pierce: 3, shots: columns(1600, 1, 0) },
      /*  4 */ { fireRate: 3, energyPerShot: 6, damage: 5, pierce: 3, shots: columns(1600, 2, 24) },
      /*  5 */ { fireRate: 3.5, energyPerShot: 6, damage: 5, pierce: 4, shots: columns(1600, 2, 24) },
      /*  6 */ { fireRate: 3.5, energyPerShot: 6.5, damage: 6, pierce: 4, shots: columns(1600, 2, 24) },
      /*  7 */ { fireRate: 3.5, energyPerShot: 8.5, damage: 6, pierce: 4, shots: columns(1600, 3, 18) },
      /*  8 */ { fireRate: 4, energyPerShot: 8.5, damage: 6, pierce: 5, shots: columns(1600, 3, 18) },
      /*  9 */ { fireRate: 4, energyPerShot: 9.5, damage: 6, pierce: 5, shots: columns(1600, 3, 18) },
      /* 10 */ { fireRate: 4, energyPerShot: 12, damage: 7, pierce: 5, shots: columns(1600, 4, 18) },
      /* 11 */ { fireRate: 4.5, energyPerShot: 12, damage: 7, pierce: 6, shots: columns(1600, 4, 18) },
    ],
  },

  // --- The Null Citadel's shop (World 6) --------------------------------------

  {
    // A fan of spinning brass cogs that each go through two or three robots.
    // A wide, steady cannon: good for crowds, and power 11 still fits a
    // Thunder Toaster (52 of its 56 energy a second).
    id: 'nose.cog-cannon',
    slot: 'nose',
    name: 'Cog Cannon',
    blurb: 'Fires a fan of spinning cogs. They go right through!',
    icon: 'icon-nose-cog-cannon',
    price: 3800,
    powerPrice: 300,
    shotSprite: 'shot-player-cog',
    mount: 'mount-nose-cog-cannon',
    unlock: { kind: 'level', level: 'null-citadel-2' },
    levels: [
      /*  1 */ { fireRate: 4, energyPerShot: 3, damage: 2, pierce: 2, shots: fan(1150, -8, 8) },
      /*  2 */ { fireRate: 4.5, energyPerShot: 3, damage: 2, pierce: 2, shots: fan(1150, -8, 8) },
      /*  3 */ { fireRate: 4, energyPerShot: 4, damage: 2, pierce: 2, shots: fan(1150, -12, 0, 12) },
      /*  4 */ { fireRate: 4.5, energyPerShot: 4, damage: 3, pierce: 2, shots: fan(1150, -12, 0, 12) },
      /*  5 */ { fireRate: 4.5, energyPerShot: 5.5, damage: 3, pierce: 2, shots: fan(1150, -15, -5, 5, 15) },
      /*  6 */ { fireRate: 5, energyPerShot: 5.5, damage: 3, pierce: 2, shots: fan(1150, -15, -5, 5, 15) },
      /*  7 */ { fireRate: 4.5, energyPerShot: 7, damage: 3, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /*  8 */ { fireRate: 5, energyPerShot: 7, damage: 3, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /*  9 */ { fireRate: 5, energyPerShot: 8, damage: 4, pierce: 3, shots: fan(1150, -18, -9, 0, 9, 18) },
      /* 10 */ { fireRate: 5, energyPerShot: 9.5, damage: 4, pierce: 3, shots: fan(1150, -20, -12, -4, 4, 12, 20) },
      /* 11 */ { fireRate: 5.5, energyPerShot: 9.5, damage: 4, pierce: 3, shots: fan(1150, -21, -14, -7, 0, 7, 14, 21) },
    ],
  },

  // --- Supernova's Hangar tier (only in the shop once Supernova is unlocked) ---

  {
    // A wide fan of twinkly gold stars that each go through 2 robots. Each
    // star hits softly, but there are LOTS of them: up to 8 at power 11.
    // Power 11 needs 55 energy a second, just under a Thunder Toaster's 56.
    id: 'nose.star-shower',
    slot: 'nose',
    name: 'Star Shower',
    blurb: 'A whole fan of shooting stars. Make a wish!',
    icon: 'icon-nose-star-shower',
    price: 4200,
    powerPrice: 320,
    shotSprite: 'shot-player-star',
    mount: 'mount-nose-star-shower',
    unlock: { kind: 'supernova' },
    levels: [
      /*  1 */ { fireRate: 6, energyPerShot: 3, damage: 1, pierce: 2, shots: fan(1250, -6, 0, 6) },
      /*  2 */ { fireRate: 7, energyPerShot: 3, damage: 1, pierce: 2, shots: fan(1250, -6, 0, 6) },
      /*  3 */ { fireRate: 7, energyPerShot: 3.5, damage: 1, pierce: 2, shots: fan(1250, -8, -3, 3, 8) },
      /*  4 */ { fireRate: 8, energyPerShot: 3.5, damage: 1, pierce: 2, shots: fan(1250, -8, -3, 3, 8) },
      /*  5 */ { fireRate: 8, energyPerShot: 4, damage: 2, pierce: 2, shots: fan(1250, -10, -5, 0, 5, 10) },
      /*  6 */ { fireRate: 8, energyPerShot: 4.5, damage: 2, pierce: 2, shots: fan(1250, -10, -5, 0, 5, 10) },
      /*  7 */ { fireRate: 9, energyPerShot: 4.5, damage: 2, pierce: 2, shots: fan(1250, -12, -6, -2, 2, 6, 12) },
      /*  8 */ { fireRate: 9, energyPerShot: 5, damage: 2, pierce: 2, shots: fan(1250, -12, -6, -2, 2, 6, 12) },
      /*  9 */ { fireRate: 9, energyPerShot: 5.5, damage: 2, pierce: 2, shots: fan(1250, -14, -9, -4, 0, 4, 9, 14) },
      /* 10 */ { fireRate: 10, energyPerShot: 5.2, damage: 2, pierce: 2, shots: fan(1250, -14, -9, -4, 0, 4, 9, 14) },
      /* 11 */ { fireRate: 10, energyPerShot: 5.5, damage: 2, pierce: 2, shots: fan(1250, -16, -11, -6, -2, 2, 6, 11, 16) },
    ],
  },
];
