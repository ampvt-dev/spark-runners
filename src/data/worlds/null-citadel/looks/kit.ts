/**
 * NULL CITADEL DRAWING KIT: the colors and little helpers that the Citadel's
 * code-drawn pictures share (grounds, props, robots, bosses and items).
 *
 * The big rule for this world: everything is neat and lined up, and the
 * middle is a dark violet carpet. NEVER pink round blobs, because pink
 * round discs mean a robot's bullet.
 */
import { PALETTE } from '../../../palette';
import { type G, type Point, INK, v } from '../../../../game/drawKit';

export { BELT, BRASS, BRASS_DARK, CARPET, FLOOR, FLOOR_DARK, PAPER, STEEL, VIOLET, VIOLET_DEEP } from '../colors';

export const GOLD = 0xf2c230; // trim and Null's crown
export const GUN = PALETTE.nullGunmetal; // Null's robots
export const LIT = PALETTE.nullGunmetalLight; // the light top plane robots get
export const TAU = Math.PI * 2;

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

/** Null's ring eye: a dark socket with a glowing violet ring. Every robot has one. */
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

/** A box with a light top edge and an ink outline (cabinets, crates, panels). */
export function litBox(g: G, x: number, y: number, w: number, h: number, color: number, ink: number, round = 0): void {
  g.fillStyle(color).fillRoundedRect(x, y, w, h, round);
  g.fillStyle(0xffffff, 0.22).fillRoundedRect(x + w * 0.06, y + h * 0.06, w * 0.88, h * 0.2, round * 0.5);
  g.lineStyle(ink, INK).strokeRoundedRect(x, y, w, h, round);
}

/**
 * The outline of a cog: `teeth` chunky teeth around a circle.
 * rIn is the radius at the bottom of the teeth, rOut at their tips.
 */
export function cogPoints(cx: number, cy: number, rIn: number, rOut: number, teeth: number, turn = 0): Point[] {
  const pts: Point[] = [];
  const step = TAU / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = turn + i * step;
    pts.push(polar(cx, cy, rIn, a - step * 0.5));
    pts.push(polar(cx, cy, rIn, a - step * 0.22));
    pts.push(polar(cx, cy, rOut, a - step * 0.16));
    pts.push(polar(cx, cy, rOut, a + step * 0.16));
    pts.push(polar(cx, cy, rIn, a + step * 0.22));
  }
  return pts;
}

/** A whole brass cog: teeth, a shine, spokes or a hole, and a bolt in the middle. */
export function cog(g: G, cx: number, cy: number, r: number, teeth: number, ink: number, color: number, turn = 0, spokes = 0): void {
  shape(g, cogPoints(cx, cy, r * 0.82, r, teeth, turn), color, ink);
  g.fillStyle(0xffffff, 0.2).fillCircle(cx - r * 0.2, cy - r * 0.25, r * 0.45);
  if (spokes > 0) {
    // Holes between the spokes, so you can see through the wheel
    g.fillStyle(INK, 0.55);
    for (let i = 0; i < spokes; i++) {
      const a = turn + (i + 0.5) * (TAU / spokes);
      const p = polar(cx, cy, r * 0.5, a);
      g.fillCircle(p.x, p.y, r * 0.17);
    }
  }
  g.lineStyle(ink * 0.7, INK).strokeCircle(cx, cy, r * 0.7);
  g.fillStyle(INK).fillCircle(cx, cy, r * 0.18);
  g.fillStyle(0xd8d8e8).fillCircle(cx, cy, r * 0.1);
}

/** A curved stroke (part of a circle), drawn as one line. */
export function arc(g: G, cx: number, cy: number, r: number, from: number, to: number): void {
  g.beginPath();
  g.arc(cx, cy, r, from, to);
  g.strokePath();
}

/** A thick robot limb: a dark ink line with a colored line on top. */
export function limb(g: G, pts: Point[], width: number, ink: number, color: number = GUN): void {
  g.lineStyle(width + ink * 2, INK).strokePoints(pts, false);
  g.lineStyle(width, color).strokePoints(pts, false);
}

/** Emperor Null's crown: a gold band with three points, a little too big for him. Centered on (cx, cy). */
export function crown(g: G, cx: number, cy: number, w: number, ink: number, tilt = 0): void {
  const h = w * 0.55;
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  const at = (x: number, y: number) => v(cx + x * c - y * s, cy + x * s + y * c);
  const pts = [at(-w / 2, h / 2), at(-w / 2, -h * 0.2), at(-w * 0.3, h * 0.05), at(0, -h / 2), at(w * 0.3, h * 0.05), at(w / 2, -h * 0.2), at(w / 2, h / 2)];
  shape(g, pts, GOLD, ink);
  // A violet jewel in the middle (a diamond shape, never round pink)
  shape(g, [at(0, -h * 0.02), at(w * 0.08, h * 0.16), at(0, h * 0.34), at(-w * 0.08, h * 0.16)], 0x9a7ae0, ink * 0.5);
}
