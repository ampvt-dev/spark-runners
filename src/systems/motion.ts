/**
 * MOTION MATH: plain functions with no Phaser in them, so they're easy to test.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Relative drag: the ship's target moves by however far the finger moved,
 * so your finger never has to cover the ship.
 *
 * The target is kept inside the bounds. That means if you push against a
 * wall and then drag back, the ship comes off the wall straight away.
 */
export function dragTarget(target: Point, dx: number, dy: number, sensitivity: number, bounds: Bounds): Point {
  return {
    x: clamp(target.x + dx * sensitivity, bounds.minX, bounds.maxX),
    y: clamp(target.y + dy * sensitivity, bounds.minY, bounds.maxY),
  };
}

/** Moves `pos` toward `target`, but never faster than `maxSpeed` units per second. */
export function stepToward(pos: Point, target: Point, maxSpeed: number, dt: number): Point {
  const dx = target.x - pos.x;
  const dy = target.y - pos.y;
  const dist = Math.hypot(dx, dy);
  const maxStep = maxSpeed * dt;
  if (dist <= maxStep || dist === 0) return { x: target.x, y: target.y };
  return { x: pos.x + (dx / dist) * maxStep, y: pos.y + (dy / dist) * maxStep };
}

/** True when two circles touch. Used for every hit in the game. */
export function circlesOverlap(ax: number, ay: number, ar: number, bx: number, by: number, br: number): boolean {
  const dx = ax - bx;
  const dy = ay - by;
  const r = ar + br;
  return dx * dx + dy * dy <= r * r;
}

/** Velocity for a shot fired at `angleDeg` (0 = straight up the screen). */
export function shotVelocity(angleDeg: number, speed: number): Point {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: Math.sin(rad) * speed, y: -Math.cos(rad) * speed };
}

/** Velocity that flies from `from` toward `to` at `speed`. */
export function aimAt(from: Point, to: Point, speed: number): Point {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  return { x: (dx / dist) * speed, y: (dy / dist) * speed };
}
