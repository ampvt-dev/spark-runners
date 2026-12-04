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
