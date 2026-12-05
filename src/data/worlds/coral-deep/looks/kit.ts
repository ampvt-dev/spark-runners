/**
 * CORAL DEEP DRAWING KIT: the colors and little helpers that Coral Deep's
 * code-drawn pictures share (grounds, props, robots and bosses).
 *
 * The big rule for this world: reefs are orange, purple, teal and yellow.
 * NEVER pink round blobs, because pink round discs mean a robot's bullet.
 */
import { PALETTE } from '../../../palette';
import { type G, type Point, INK, v } from '../../../../game/drawKit';

// --- Coral Deep colors ---------------------------------------------------------------
export const SEA = 0x0d2a4a; // deep blue water: the calm middle lane
export const SEA_LIGHT = 0x2a7a8e; // shallow water over the reefs, at the edges
export const SAND = 0xd8c8a0;
export const SAND_SHADE = 0xa8987a;
export const CORAL_ORANGE = 0xff8a3a;
export const CORAL_YELLOW = 0xffd24a;
export const CORAL_PURPLE = 0x9a6ae0;
export const CORAL_TEAL = 0x3fd8c0;
export const KELP = 0x2f7a3a;
export const KELP_LIGHT = 0x7ac850;
export const FOAM = 0xe8fff8; // bubbles and shiny bits
export const GLOW = 0x5ffff0; // warm-vent teal glow
export const WOOD = 0x8a5a32; // old shipwreck planks
export const GOLD = 0xf2c230;
export const GUN = PALETTE.nullGunmetal; // Null's robots
export const LIT = PALETTE.nullGunmetalLight; // the light top plane robots get
export const TAU = Math.PI * 2;

// --- Little helpers ------------------------------------------------------------------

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

/** A star of `n` points (starfish, sparkles, spines). */
export function star(cx: number, cy: number, n: number, rIn: number, rOut: number, turn = 0): Point[] {
  return Array.from({ length: n * 2 }, (_, i) => polar(cx, cy, i % 2 ? rIn : rOut, turn + (i * Math.PI) / n));
}

/** A lumpy round outline, the same every time for the same random numbers. */
export function lump(rand: () => number, cx: number, cy: number, r: number, squash = 0.85, n = 11): Point[] {
  return Array.from({ length: n }, (_, i) => polar(cx, cy, r * (0.85 + rand() * 0.3), (i / n) * TAU)).map((p) => v(p.x, cy + (p.y - cy) * squash));
}

/** A see-through bubble: a thin white ring with a shiny spot. */
export function bubble(g: G, x: number, y: number, r: number, alpha = 0.6): void {
  g.fillStyle(FOAM, alpha * 0.2).fillCircle(x, y, r);
  g.lineStyle(Math.max(1, r * 0.18), FOAM, alpha).strokeCircle(x, y, r);
  g.fillStyle(0xffffff, alpha).fillCircle(x - r * 0.35, y - r * 0.35, r * 0.25);
}

/** Lighter edges fading in steps to a darker, calmer lane in the middle (so pink bullets stand out). */
export function laneGround(g: G, w: number, h: number, edge: number, lane: number, from = 0.06, to = 0.3, steps = 8): void {
  g.fillStyle(edge).fillRect(0, 0, w, h);
  for (let i = 1; i <= steps; i++) {
    const inset = w * (from + ((to - from) * i) / steps);
    g.fillStyle(mix(edge, lane, i / steps)).fillRect(inset, 0, w - inset * 2, h);
  }
}

/** An x near the left or right edge (within `reach` of it, as a share of the width). */
export const nearEdge = (w: number, rand: () => number, reach: number) => (rand() < 0.5 ? rand() * w * reach : w - rand() * w * reach);

/** A band hugging one edge (side 0 = left, 1 = right) whose inner side wiggles: `reach(y)` is how far in it comes. */
export function edgeBand(g: G, w: number, h: number, side: number, reach: (y: number) => number, color: number, alpha = 1): Point[] {
  const X = (x: number) => (side === 0 ? x : w - x);
  const inner: Point[] = [];
  for (let y = 0; y <= h + 0.1; y += h / 96) inner.push(v(X(reach(y)), y));
  g.fillStyle(color, alpha).fillPoints([v(X(0), 0), ...inner, v(X(0), h)], true);
  return inner;
}
