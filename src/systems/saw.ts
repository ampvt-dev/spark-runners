/**
 * SAW RULES: how a spinning saw blade chews robots.
 *
 * The Wrench Saw (a Nose Cannon) and the Saw Bot (a Wingbot) don't shoot.
 * They spin a blade, and every robot touching the blade gets bitten,
 * a few times a second. These are the plain rules, with no Phaser in them,
 * so the tests can check them (tests/weapons.test.ts).
 */
import { circlesOverlap, type Point } from './motion';

/** A circle: a middle and a radius. Blades and robots are both circles. */
export interface Circle extends Point {
  radius: number;
}

/**
 * Where the Wrench Saw's blade spins: straight ahead of the nose.
 * `muzzle` is the tip of the ship's nose; `reach` is how far in front of it
 * the middle of the blade is (up the screen, so y gets smaller).
 */
export function bladeCenter(muzzle: Point, reach: number): Point {
  return { x: muzzle.x, y: muzzle.y - reach };
}

/**
 * A saw spinning in a level, ready to bite: the Wrench Saw's blade or a Saw Bot.
 * The level scene finds what it's touching and calls tryBite().
 */
export interface Blade extends Circle {
  damage: number; // per bite, to every robot touching it
  eatsShots: boolean; // also chews up robot bullets
  /** Takes a bite if the blade is ready (and, for the Wrench Saw, if there's energy). True if it bit. */
  tryBite(): boolean;
}

/** True if a robot (or a bullet) is touching the blade. */
export function bladeTouches(blade: Circle, target: Circle): boolean {
  return circlesOverlap(blade.x, blade.y, blade.radius, target.x, target.y, target.radius);
}

/** Everything in `targets` that is touching the blade right now. */
export function underBlade<T extends Circle>(blade: Circle, targets: T[]): T[] {
  return targets.filter((t) => bladeTouches(blade, t));
}

/**
 * THE BITE TIMER: makes a blade bite `perSec` times a second.
 *
 *   timer.tick(dt)                     every frame
 *   if (timer.ready && touching) {     something to chew?
 *     timer.bite()                     chomp! The next bite comes 1/perSec later.
 *   }
 *
 * A blade with nothing to chew can't "save up" bites for later: as soon as a
 * robot touches it, it bites once, then keeps to its speed.
 */
export class BiteTimer {
  private wait = 0;

  constructor(public perSec: number) {}

  /** Counts down. Call once every frame with the seconds since the last frame. */
  tick(dt: number): void {
    // Never more than one frame overdue, so a resting blade doesn't bank bites
    this.wait = Math.max(this.wait - dt, -dt);
  }

  /** True when the blade may bite again. */
  get ready(): boolean {
    return this.wait <= 0;
  }

  /** Takes a bite. */
  bite(): void {
    this.wait += 1 / this.perSec;
  }
}
