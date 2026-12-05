/**
 * JUNK DIMENSION DRAWING KIT: the colors and little helpers that the Junk
 * Dimension's code-drawn pictures share (grounds, props, robots, shop parts).
 *
 * The look: a purple-and-gold void full of floating lost things. The middle
 * lane stays dark and calm, so the pink robot bullets stand out. Nothing in
 * the scenery is ever a pink round blob (pink round discs mean bullets).
 */
import { PALETTE } from '../../../palette';
import { type G, type Point, INK, v } from '../../../../game/drawKit';

// --- Junk Dimension colors -----------------------------------------------------------
export const VOID = 0x170f2c; // the dark, calm middle lane
export const VOID_EDGE = 0x3b2860; // the lighter purple toward the edges
export const SWIRL = 0x6a4aa8; // purple swirls in the void
export const GOLD = 0xf2c230; // gold sparkles and swirls
export const GOLD_SOFT = 0xffd277;
export const TEAL = 0x3fb8a8;
export const ORANGE = 0xf08a3a;
export const SKY = 0x6aa8e8; // toy-block blue
export const RED = 0xd8553a; // toy-block red (an orange-red, never pink)
export const LEATHER = 0x8a5a32; // old boots and shoes
export const WOOD = 0x9a6a3e; // the giant drawer
export const WOOD_DARK = 0x5a3a22;
export const CLOTH = 0x8a6ac8; // cushions and socks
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

/** A rounded box with an ink outline. */
export function box(g: G, x: number, y: number, w: number, h: number, r: number, color: number, ink: number): void {
  g.fillStyle(color).fillRoundedRect(x, y, w, h, r);
  g.lineStyle(ink, INK).strokeRoundedRect(x, y, w, h, r);
}

/** Null's ring eye: a dark socket with a glowing purple ring. Every robot has one. */
export function ringEye(g: G, cx: number, cy: number, r: number): void {
  g.fillStyle(INK).fillCircle(cx, cy, r);
  g.lineStyle(r * 0.38, PALETTE.nullRingEye).strokeCircle(cx, cy, r * 0.66);
}

/** A star of `n` points (sparkles). */
export function star(cx: number, cy: number, n: number, rIn: number, rOut: number, turn = 0): Point[] {
  return Array.from({ length: n * 2 }, (_, i) => polar(cx, cy, i % 2 ? rIn : rOut, turn + (i * Math.PI) / n));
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

/** Stripes across a sock (or anything): bands of color between two heights. */
export function stripes(g: G, x: number, y: number, w: number, h: number, colors: number[], count: number): void {
  const band = h / count;
  for (let i = 0; i < count; i++) g.fillStyle(colors[i % colors.length]).fillRect(x, y + i * band, w, band * 0.5);
}
