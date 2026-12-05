/**
 * VERDANCE DRAWING KIT: the jungle's colors, plus little helpers that the
 * Verdance drawings share (shapes with ink outlines, ring eyes, leaves...).
 *
 * Like every file in draw/, this uses Phaser, so only the game loads it
 * (through ../looks.ts), never the tests' data checks.
 */
import { PALETTE } from '../../../palette';
import { type G, type Point, INK, v } from '../../../../game/drawKit';

// --- Verdance colors ---------------------------------------------------------------

export const LEAF = 0x6cbf4a; // bright leaf green (the edges)
export const LEAF_LIGHT = 0xa8e070; // sunlit leaf tops
export const LEAF_DARK = 0x2f6a34; // shady leaves
export const MOSS = 0x5a8a3a;
export const RIVER = 0x1c3a3c; // the dark green-teal lane in the middle
export const BARK = 0x7a5232;
export const BARK_DARK = 0x4e3220;
export const GLOW_TEAL = 0x7affd8; // glowing mushrooms
export const GLOW_LIME = 0xd8ff7a;
export const WATER = 0xcff4f0; // waterfall foam
export const STEEL = 0x8a98a0;
export const GUN = PALETTE.nullGunmetal;
export const LIT = PALETTE.nullGunmetalLight;
export const TAU = Math.PI * 2;

// --- Little helpers -----------------------------------------------------------------

/** Blends two colors: t = 0 gives a, t = 1 gives b. */
export function mix(a: number, b: number, t: number): number {
  const ch = (s: number) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

/** A point `r` away from (cx, cy) in direction `a`. */
export const polar = (cx: number, cy: number, r: number, a: number) => v(cx + Math.cos(a) * r, cy + Math.sin(a) * r);

/** Fills a shape and gives it an ink outline. */
export function shape(g: G, pts: Point[], color: number, ink: number, alpha = 1): void {
  g.fillStyle(color, alpha).fillPoints(pts, true);
  if (ink > 0) g.lineStyle(ink, INK).strokePoints(pts, true);
}

/** Null's ring eye: a dark socket with a glowing purple ring. Every robot has one. */
export function ringEye(g: G, cx: number, cy: number, r: number): void {
  g.fillStyle(INK).fillCircle(cx, cy, r);
  g.lineStyle(r * 0.38, PALETTE.nullRingEye).strokeCircle(cx, cy, r * 0.66);
}

/** A round gunmetal part with the light top-left plane that robots get. */
export function litCircle(g: G, cx: number, cy: number, r: number, ink: number, color: number = GUN): void {
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(LIT, 0.8).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 1.0, r * 0.62);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
}

/** A star of `n` spikes (for sparks and ferns). */
export function star(cx: number, cy: number, n: number, rIn: number, rOut: number, turn = 0): Point[] {
  return Array.from({ length: n * 2 }, (_, i) => polar(cx, cy, i % 2 ? rIn : rOut, turn + (i * Math.PI) / n));
}

/** A lumpy round outline, the same every time for the same random numbers. */
export function lump(rand: () => number, cx: number, cy: number, r: number, squash = 0.85, n = 11): Point[] {
  return Array.from({ length: n }, (_, i) => polar(cx, cy, r * (0.85 + rand() * 0.3), (i / n) * TAU)).map((p) => v(p.x, cy + (p.y - cy) * squash));
}

/**
 * A leaf shape: pointy at both ends, `len` long and `wid` wide, from (x, y)
 * toward direction `a`. Returns its outline.
 */
export function leafShape(x: number, y: number, len: number, wid: number, a: number): Point[] {
  const pts: Point[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const side = Math.sin(t * Math.PI) * wid * 0.5;
    pts.push(along(x, y, a, t * len, side));
  }
  for (let i = steps - 1; i > 0; i--) {
    const t = i / steps;
    const side = Math.sin(t * Math.PI) * wid * 0.5;
    pts.push(along(x, y, a, t * len, -side));
  }
  return pts;
}

/** A point `d` along direction `a` from (x, y), then `s` out to the side. */
export function along(x: number, y: number, a: number, d: number, s: number): Point {
  return v(x + Math.cos(a) * d - Math.sin(a) * s, y + Math.sin(a) * d + Math.cos(a) * s);
}

/** Draws a leaf with an outline and a lighter middle vein. */
export function leaf(g: G, x: number, y: number, len: number, wid: number, a: number, color: number, ink: number): void {
  shape(g, leafShape(x, y, len, wid, a), color, ink);
  const tip = along(x, y, a, len * 0.9, 0);
  g.lineStyle(Math.max(1, ink * 0.5), LEAF_LIGHT, 0.9).lineBetween(x, y, tip.x, tip.y);
}

/** An x near the left or right edge (within `reach` of it, as a share of the width). */
export const nearEdge = (w: number, rand: () => number, reach: number) => (rand() < 0.5 ? rand() * w * reach : w - rand() * w * reach);

/** Bright edges fading in steps to a darker, calmer lane in the middle (so pink bullets stand out). */
export function laneGround(g: G, w: number, h: number, edge: number, lane: number, from = 0.06, to = 0.3, steps = 8): void {
  g.fillStyle(edge).fillRect(0, 0, w, h);
  for (let i = 1; i <= steps; i++) {
    const inset = w * (from + ((to - from) * i) / steps);
    g.fillStyle(mix(edge, lane, i / steps)).fillRect(inset, 0, w - inset * 2, h);
  }
}

/** A band hugging one edge whose inner side wiggles: `reach(y)` is how far in it comes. */
export function edgeBand(g: G, w: number, h: number, side: number, reach: (y: number) => number, color: number, alpha = 1): Point[] {
  const X = (x: number) => (side === 0 ? x : w - x);
  const inner: Point[] = [];
  for (let y = 0; y <= h + 0.1; y += h / 96) inner.push(v(X(reach(y)), y));
  g.fillStyle(color, alpha).fillPoints([v(X(0), 0), ...inner, v(X(0), h)], true);
  return inner;
}

/**
 * A leafy cube seen from above at a slight angle: a top face and a darker
 * front face. The running gag of Verdance! Returns the top face's middle.
 */
export function leafyCube(g: G, cx: number, cy: number, size: number, ink: number, top = LEAF, side = LEAF_DARK): Point {
  const s = size / 2;
  const depth = size * 0.28;
  const topFace = [v(cx - s, cy - s), v(cx + s, cy - s), v(cx + s, cy + s - depth), v(cx - s, cy + s - depth)];
  const frontFace = [v(cx - s, cy + s - depth), v(cx + s, cy + s - depth), v(cx + s, cy + s), v(cx - s, cy + s)];
  shape(g, frontFace, side, ink);
  shape(g, topFace, top, ink);
  // Little leaf ticks, so it reads as a trimmed hedge and not a box
  g.lineStyle(Math.max(1, ink * 0.5), mix(top, 0xffffff, 0.3), 0.8);
  for (let i = 0; i < 6; i++) {
    const x = cx - s * 0.7 + (i % 3) * s * 0.7;
    const y = cy - s * 0.6 + Math.floor(i / 3) * s * 0.6;
    g.lineBetween(x - size * 0.05, y, x + size * 0.03, y - size * 0.05);
  }
  return v(cx, cy - depth / 2);
}
