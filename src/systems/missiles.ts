/**
 * MISSILE RULES: how a Boom Tube missile flies, and what its blast hits.
 *
 * A missile doesn't zoom off straight away. It creeps out of the tube for a
 * moment (`kickAfter` seconds), then its rocket kicks in and it speeds up to
 * full speed. So you have to aim AHEAD of a moving robot, like throwing a
 * ball to a friend who's running.
 *
 * When it hits, it goes BOOM: robots near the bang get hit by the blast too.
 *
 * No Phaser in here, so the tests can check the rules (tests/weapons.test.ts).
 */
import type { MissileStats } from '../data/types';
import { circlesOverlap, type Point } from './motion';
import type { Circle } from './saw';

/** Seconds the rocket takes to go from creeping to full speed, once it kicks in. */
export const KICK_RAMP = 0.12;

/**
 * How fast a missile is going, `age` seconds after it left the tube.
 * `topSpeed` is its full speed once the rocket has kicked in.
 */
export function missileSpeed(age: number, topSpeed: number, m: MissileStats): number {
  if (age < m.kickAfter) return m.launchSpeed; // still creeping out of the tube
  const t = Math.min(1, (age - m.kickAfter) / KICK_RAMP); // 0 → 1 while the rocket fires up
  return m.launchSpeed + (topSpeed - m.launchSpeed) * t;
}

/** How far a missile has flown after `age` seconds (adds up its speed, a tiny step at a time). */
export function missileDistance(age: number, topSpeed: number, m: MissileStats, step = 1 / 240): number {
  let flown = 0;
  for (let t = 0; t < age; t += step) flown += missileSpeed(t, topSpeed, m) * Math.min(step, age - t);
  return flown;
}

/**
 * Everything the blast reaches: a target is hit if its circle touches the
 * blast's circle. `skip` are targets the missile already hit head-on (they
 * don't get hit twice).
 */
export function blastHits<T extends Circle>(center: Point, radius: number, targets: T[], skip: readonly object[] = []): T[] {
  return targets.filter((t) => !skip.includes(t) && circlesOverlap(center.x, center.y, radius, t.x, t.y, t.radius));
}

/**
 * Is there a robot up ahead, roughly in line with `from`? A Mini Boom only
 * fires when there is, because its missile flies straight up. A robot counts
 * if it's above `from` (and on screen) and no more than `halfWidth` to the side.
 */
export function robotAhead(from: Point, targets: Point[], halfWidth: number): boolean {
  return targets.some((t) => t.y > 0 && t.y < from.y && Math.abs(t.x - from.x) <= halfWidth);
}
