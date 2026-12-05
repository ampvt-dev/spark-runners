/**
 * PATHS: how robots move. Each path says where a robot is `t` seconds after
 * it starts, measured from where it started.
 *
 * `side` is +1 or -1. A mirrored copy of a wave uses side -1, which flips
 * every sideways movement, so the two groups move like reflections.
 */
import type { PathName } from '../data/types';
import type { Point } from './motion';

export interface PathParams {
  speed: number; // units per second
  wobble: number; // sideways size of sways and zig-zags
  side: 1 | -1;
  scroll?: 1 | -1; // which way the ground scrolls: 1 = down the screen (normal), -1 = up (an upside-down level)
}

/** Ground robots move with the ground, which scrolls at this speed. */
export const GROUND_SPEED = 70;

const SWOOP_DEPTH = 640; // how far down a swooper comes before turning back up
const HOVER_STOP = 300; // how far down a hovering robot comes before slowing to a crawl
const DIVE_STOP = 260; // how far down a diver comes before it stops to shoot
const DIVE_PAUSE = 0.9; // seconds it waits there

export function pathOffset(path: PathName, t: number, p: PathParams): Point {
  switch (path) {
    case 'straight':
      return { x: 0, y: p.speed * t };

    case 'sway': // down, swaying gently side to side
      return { x: Math.sin(t * 2) * p.wobble * p.side, y: p.speed * t };

    case 'swoop': {
      // Dives in fast, slows down, then curves away sideways and back up off the screen.
      const k = (p.speed * p.speed) / (4 * SWOOP_DEPTH);
      return { x: 26 * t * t * p.side, y: p.speed * t - k * t * t };
    }

    case 'hover': {
      // Comes down, nearly stops, and drifts slowly while it shoots.
      const travel = p.speed * t;
      const y = travel < HOVER_STOP ? travel : HOVER_STOP + (travel - HOVER_STOP) * 0.15;
      return { x: Math.sin(t * 0.8) * p.wobble * p.side, y };
    }

    case 'zigzag': {
      // Sharp side-to-side zig-zags while moving down.
      const period = 2.4;
      const phase = (t / period) % 1;
      const tri = phase < 0.5 ? phase * 4 - 1 : 3 - phase * 4; // -1 … 1 … -1
      return { x: tri * p.wobble * p.side, y: p.speed * t * 0.6 };
    }

    case 'cross':
      // Flies in from the side and crosses the screen at a slant.
      return { x: p.speed * t * p.side, y: p.speed * t * 0.35 };

    case 'dive': {
      // Rushes in, stops dead to shoot, then rushes on down even faster.
      const tStop = DIVE_STOP / p.speed;
      if (t < tStop) return { x: 0, y: p.speed * t };
      if (t < tStop + DIVE_PAUSE) return { x: 0, y: DIVE_STOP };
      return { x: 0, y: DIVE_STOP + p.speed * 1.3 * (t - tStop - DIVE_PAUSE) };
    }

    case 'ground':
      // Drives along with the ground.
      return { x: 0, y: (GROUND_SPEED + p.speed) * t };

    case 'pulse': {
      // Swims in spurts, like a jellyfish: a push down, a pause, another push.
      // (Its speed goes from 0 up to twice `speed` and back, so on average it's `speed`.)
      const k = (Math.PI * 2) / PULSE_SECS;
      const y = p.speed * (t - Math.sin(t * k) / k);
      return { x: Math.sin(t * 0.9) * p.wobble * p.side, y };
    }

    case 'rise':
      // Sneaks UP the screen from behind the player. Start it below the screen
      // (give its wave a big `y`, like 1110), and it wiggles a little as it climbs.
      return { x: Math.sin(t * 1.5) * p.wobble * p.side, y: -p.speed * t };

    case 'tick': {
      // Clockwork: every tick it hops down one step (and shuffles left, then right,
      // like a pendulum), then stands perfectly still until the next tick.
      // On average it still moves at `speed`. (Null Citadel)
      const n = Math.floor(t / TICK_SECS); // ticks done so far
      const part = (t - n * TICK_SECS) / TICK_SECS; // how far into this tick, 0 to 1
      const hop = part < TICK_HOP ? smooth(part / TICK_HOP) : 1;
      const step = p.speed * TICK_SECS;
      const x = tickX(n, p) + (tickX(n + 1, p) - tickX(n, p)) * hop;
      return { x, y: step * (n + hop) };
    }
    case 'parked':
      // Sits perfectly still ON the ground, so it scrolls past exactly as fast
      // as the ground does (ground targets: heaps, turrets and little bases).
      // In an upside-down level the ground scrolls UP, so it goes up too.
      return { x: 0, y: GROUND_SPEED * t * (p.scroll ?? 1) };

    case 'fork': {
      // Comes straight down like a box on a conveyor belt. At the fork it turns
      // off to its side (side 1 goes right, -1 left) and slides away at a slant,
      // still at the same speed. A mirrored pair splits like a belt in two.
      const travel = p.speed * t;
      if (travel < FORK_AT) return { x: 0, y: travel };
      const after = travel - FORK_AT;
      return { x: after * 0.8 * p.side, y: FORK_AT + after * 0.6 };
    }

    case 'glitch': {
      // Drifts down, and every so often SKIPS sideways in one jump, like a
      // glitchy video: middle, right, middle, left, middle...
      const hop = Math.floor(t / GLITCH_SECS) % 4;
      const spots = [0, 1, 0, -1];
      return { x: spots[hop] * p.wobble * p.side, y: p.speed * t };
    }
  }
}

/** Seconds from one clockwork hop to the next (the 'tick' path). */
export const TICK_SECS = 0.8;
/** The share of each tick spent hopping; it stands still for the rest. */
export const TICK_HOP = 0.3;

/** Where a 'tick' robot stands sideways after `n` hops: the middle first, then left, right, left... */
function tickX(n: number, p: PathParams): number {
  if (n === 0) return 0;
  const swing = n % 2 === 1 ? -1 : 1;
  return swing * p.wobble * 0.5 * p.side;
}

/** Eases from 0 to 1 gently at both ends, so a hop starts and stops smoothly. */
function smooth(k: number): number {
  return k * k * (3 - 2 * k);
}

/** Seconds from one jellyfish spurt to the next (the 'pulse' path). */
export const PULSE_SECS = 1.6;

/** How far a 'fork' robot comes straight down before it turns off to its side. */
export const FORK_AT = 380;

/** Seconds between a glitchy robot's sideways skips (the 'glitch' path). */
export const GLITCH_SECS = 1.2;
