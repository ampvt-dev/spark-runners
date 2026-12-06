/**
 * WHERE THE ENDLESS GATE GOES on the galaxy map (no Phaser here, so it can be tested).
 *
 * The map already has up to 8 planets, each with its name and stats under
 * it. The gate needs an empty patch of sky. We give it a few places to try,
 * in order, and it takes the first one where its box:
 *   - stays on the map (not off the sides, not on the title),
 *   - doesn't touch any planet, and
 *   - doesn't touch anything already written on the map.
 * If nowhere is free (a very odd screen), it goes in the first place anyway.
 */

/** A box: its left and top edges, and how wide and tall it is. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A round thing: its middle and how big it is (a planet). */
export interface Disc {
  x: number;
  y: number;
  r: number;
}

export interface Spot {
  x: number;
  y: number;
}

/** True when two boxes overlap (just touching edges doesn't count). */
export function boxesOverlap(a: Box, b: Box): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

/** True when a box touches a circle: is the box's nearest point to the middle inside it? */
export function boxTouchesDisc(b: Box, d: Disc): boolean {
  const nearX = Math.max(b.x, Math.min(d.x, b.x + b.w));
  const nearY = Math.max(b.y, Math.min(d.y, b.y + b.h));
  return Math.hypot(d.x - nearX, d.y - nearY) < d.r;
}

/** True when `inner` is completely inside `outer`. */
export function boxInside(inner: Box, outer: Box): boolean {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
}

/**
 * The first spot (from `tries`) where the gate fits.
 * `boxAt` says what space the gate needs at a spot, `area` is the map it must
 * stay inside, `taken` is the writing already there, `discs` are the planets.
 */
export function freeGateSpot(tries: Spot[], boxAt: (spot: Spot) => Box, area: Box, taken: Box[], discs: Disc[]): Spot {
  const fits = (spot: Spot): boolean => {
    const box = boxAt(spot);
    if (!boxInside(box, area)) return false;
    if (taken.some((t) => boxesOverlap(t, box))) return false;
    return !discs.some((d) => boxTouchesDisc(box, d));
  };
  return tries.find(fits) ?? tries[0];
}
