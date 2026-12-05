/**
 * PAINT MASK MATH: finds the parts of a ship picture that get painted.
 *
 * The hull pictures are drawn in one enamel color (amber #F6A436) plus one
 * flat shadow tone. This turns a picture into a PAINT MASK:
 *   - enamel in the light   → white
 *   - enamel in the shadow  → grey (as much darker as the shadow is)
 *   - everything else       → see-through (ink, canopy, patches, engines...)
 * The ship model tints the mask the paint color and lays it over the hull
 * (src/game/paintLayer.ts), so only the enamel changes color, and the
 * shadow stays a shadow.
 *
 * How we tell enamel from other colors, using the color wheel:
 *   hue        = which color it is (its angle on the wheel, 0–360°)
 *   saturation = how strong the color is (0 = grey, 1 = full color)
 *   value      = how bright it is (0 = black, 1 = bright)
 * A dot is enamel if its hue is close to the enamel's, and it's nearly as
 * strong. So coral patches (another hue) and pale cream panels (too weak)
 * are left alone. Dots right on an edge get a see-through blend, so edges
 * stay smooth.
 *
 * No Phaser in here, so tests/paintMask.test.ts can check it.
 */

/** The designer's paint guides mark the paint areas in this magenta. */
export const GUIDE_MAGENTA = 0xff00ff;

/** Hue closer than this (degrees) counts fully; farther than HUE_NONE doesn't count at all. */
const HUE_FULL = 10;
const HUE_NONE = 20;
/** Saturation, as a share of the enamel's own: below SAT_NONE doesn't count, above SAT_FULL counts fully. */
const SAT_NONE = 0.7;
const SAT_FULL = 0.85;
/** Very dark dots are ink, not paint. */
const VALUE_NONE = 0.2;
const VALUE_FULL = 0.35;

export interface Hsv {
  h: number; // 0–360
  s: number; // 0–1
  v: number; // 0–1
}

/** Red, green, blue (0–255 each) → hue, saturation, value. */
export function toHsv(r: number, g: number, b: number): Hsv {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = 60 * (((g - b) / d + 6) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  return { h, s: max === 0 ? 0 : d / max, v: max / 255 };
}

/** 0 at `zeroAt`, 1 at `fullAt`, and a straight line in between (works in either direction). */
function ramp(x: number, zeroAt: number, fullAt: number): number {
  return Math.min(1, Math.max(0, (x - zeroAt) / (fullAt - zeroAt)));
}

/** How far apart two hues are around the color wheel (0–180°). */
function hueGap(a: number, b: number): number {
  const gap = Math.abs(a - b) % 360;
  return gap > 180 ? 360 - gap : gap;
}

/**
 * Turns RGBA pixels (4 numbers per dot, like a canvas gives) into a paint mask,
 * in place. `enamel` is the color that gets painted, as 0xRRGGBB.
 */
export function makePaintMask(pixels: Uint8ClampedArray, enamel: number): void {
  const key = toHsv((enamel >> 16) & 255, (enamel >> 8) & 255, enamel & 255);
  for (let i = 0; i < pixels.length; i += 4) {
    const alpha = pixels[i + 3];
    if (alpha === 0) continue;
    const dot = toHsv(pixels[i], pixels[i + 1], pixels[i + 2]);
    const howMuch =
      ramp(hueGap(dot.h, key.h), HUE_NONE, HUE_FULL) *
      ramp(dot.s, key.s * SAT_NONE, key.s * SAT_FULL) *
      ramp(dot.v, VALUE_NONE, VALUE_FULL);
    // Lit enamel → white; the shadow tone → grey, as much darker as it was
    const grey = Math.round(255 * Math.min(1, dot.v / key.v));
    pixels[i] = pixels[i + 1] = pixels[i + 2] = grey;
    pixels[i + 3] = Math.round(alpha * howMuch);
  }
}
