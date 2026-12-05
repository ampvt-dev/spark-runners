/**
 * DRAW KIT: little helpers shared by the code-drawn placeholder pictures.
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';

export type G = Phaser.GameObjects.Graphics;
/** Every placeholder drawing has this shape: draw a w × h picture for `key`. */
export type Drawer = (g: G, w: number, h: number, ink: number, color: number, key: string) => void;

/** The dark outline color used on everything. */
export const INK = PALETTE.outline;

/** A random-number generator that gives the same numbers for the same key, so placeholders don't change on reload. */
export function seeded(key: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export const lighten = (color: number, amount: number) => Phaser.Display.Color.IntegerToColor(color).clone().lighten(amount).color;
export const darken = (color: number, amount: number) => Phaser.Display.Color.IntegerToColor(color).clone().darken(amount).color;

/** A point, written short. */
export const v = (x: number, y: number) => new Phaser.Math.Vector2(x, y);

/**
 * For pictures that repeat top to bottom: draws something, and if it pokes off
 * the top or bottom (it reaches `r` from `y`), draws it again on the other side.
 * That way the seam between two tiles can't be seen.
 */
export function wrapY(h: number, y: number, r: number, draw: (y: number) => void): void {
  draw(y);
  if (y - r < 0) draw(y + h);
  if (y + r > h) draw(y - h);
}

/** A point, as Phaser stores it. */
export type Point = Phaser.Math.Vector2;

/** Warning-stripe colors. */
export const HAZARD_YELLOW = 0xf2c230;
export const HAZARD_BLACK = 0x1b1527;

// ---------------------------------------------------------------------------
// Ground and prop helpers, shared by every world's looks
// ---------------------------------------------------------------------------

/** A wiggle that repeats exactly once per tile: `waves` whole wiggles from top to bottom. */
export function wave(h: number, y: number, size: number, waves: number, phase: number): number {
  return size * Math.sin((y / h) * Math.PI * 2 * waves + phase);
}

/** Moves a list of points down by dy. */
export const shift = (pts: Point[], dy: number) => pts.map((p) => v(p.x, p.y + dy));

/** The four corners of a rectangle turned by `angle`, around its middle. */
export function turnedRect(cx: number, cy: number, w: number, h: number, angle: number): Point[] {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [w / 2, h / 2],
    [-w / 2, h / 2],
  ].map(([x, y]) => v(cx + x * c - y * s, cy + x * s + y * c));
}

/** Soft blotches of lighter and darker color, so a ground doesn't look flat. */
export function mottle(g: G, w: number, h: number, color: number, rand: () => number, count: number, size: number): void {
  for (let i = 0; i < count; i++) {
    const r = size * (0.5 + rand());
    const x = rand() * w;
    const y = rand() * h;
    const shade = rand() < 0.5 ? lighten(color, 6) : darken(color, 6);
    wrapY(h, y, r, (yy) => g.fillStyle(shade, 0.5).fillCircle(x, yy, r));
  }
}

/** A jagged crack that starts at (x, y) and wanders downward. */
export function crack(g: G, h: number, x: number, y: number, length: number, rand: () => number, color: number, width: number): void {
  const pts = [v(x, y)];
  let cx = x;
  let cy = y;
  while (cy < y + length) {
    cx += (rand() - 0.5) * 30;
    cy += 14 + rand() * 20;
    pts.push(v(cx, cy));
  }
  const middle = y + length / 2;
  wrapY(h, middle, length / 2 + 24, (yy) => g.lineStyle(width, color, 0.9).strokePoints(shift(pts, yy - middle), false));
}

/** A wavy strip running the whole height of the tile: `mid(y)` is its middle, `half(y)` half its width. */
export function strip(g: G, h: number, mid: (y: number) => number, half: (y: number) => number, color: number, alpha = 1): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let y = 0; y <= h + 0.1; y += h / 64) {
    left.push(v(mid(y) - half(y), y));
    right.push(v(mid(y) + half(y), y));
  }
  g.fillStyle(color, alpha).fillPoints([...left, ...right.reverse()], true);
}

/** Yellow-and-black warning stripes inside a box. */
export function hazard(g: G, x: number, y: number, w: number, h: number): void {
  g.fillStyle(HAZARD_YELLOW).fillRect(x, y, w, h);
  const clampY = (yy: number) => Phaser.Math.Clamp(yy, y, y + h);
  const step = 32;
  const slant = w * 0.7;
  g.fillStyle(HAZARD_BLACK);
  for (let y0 = y; y0 < y + h + slant; y0 += step) {
    g.fillPoints([v(x, clampY(y0)), v(x + w, clampY(y0 - slant)), v(x + w, clampY(y0 - slant + step / 2)), v(x, clampY(y0 + step / 2))], true);
  }
}
