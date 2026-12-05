/**
 * PART KIT: little drawing helpers for boss PARTS (armor plates, arm cannons)
 * and the things bosses throw (jaws on chains, mops, mines). Each world's
 * partLooks.ts uses these to draw its placeholders until the real art comes.
 *
 * Every picture is drawn facing DOWN the screen (toward you), with the
 * usual thick ink outline and a light top-left plane. Mines have a caution
 * yellow light, never pink (pink round discs are only robot bullets).
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { type G, INK, darken, lighten } from './drawKit';

/** Caution yellow, for mine lights and hazard trim. */
export const PART_LIGHT = 0xffd23f;
/** Plain steel. */
export const PART_STEEL = 0x8a8f96;
/** Soapy pale blue-grey, for mop strands. */
const MOP_STRAND = 0xcfe3ea;

const V = (x: number, y: number) => new Phaser.Math.Vector2(x, y);

/** A bolt head: a little ink circle with a slot across it. */
export function bolt(g: G, x: number, y: number, r: number): void {
  g.fillStyle(INK).fillCircle(x, y, r);
  g.fillStyle(PALETTE.nullGunmetalLight).fillCircle(x, y, r * 0.65);
  g.lineStyle(Math.max(1, r * 0.3), INK).lineBetween(x - r * 0.5, y - r * 0.3, x + r * 0.5, y + r * 0.3);
}

/**
 * A chunky armor plate shaped like a shield (wide top, pointed bottom), with
 * a light top edge, a bolt in each corner and an optional hazard stripe.
 */
export function shieldPlate(g: G, w: number, h: number, ink: number, color: number, stripe = false): void {
  const pts = [V(w * 0.12, h * 0.16), V(w * 0.88, h * 0.16), V(w * 0.88, h * 0.58), V(w * 0.5, h * 0.88), V(w * 0.12, h * 0.58)];
  g.fillStyle(color).fillPoints(pts, true);
  // The light top plane
  g.fillStyle(lighten(color, 18), 0.9).fillPoints([V(w * 0.16, h * 0.2), V(w * 0.84, h * 0.2), V(w * 0.7, h * 0.34), V(w * 0.2, h * 0.34)], true);
  if (stripe) {
    // Caution stripes along the bottom edges
    g.lineStyle(w * 0.06, PART_LIGHT).strokePoints([V(w * 0.18, h * 0.6), V(w * 0.5, h * 0.8), V(w * 0.82, h * 0.6)], false);
  }
  g.lineStyle(ink, INK).strokePoints(pts, true);
  const r = w * 0.05;
  for (const [x, y] of [
    [0.24, 0.26],
    [0.76, 0.26],
    [0.24, 0.52],
    [0.76, 0.52],
  ]) {
    bolt(g, w * x, h * y, r);
  }
}

/** A round part (a cannon base, a hub) with a light top-left plane and an ink outline. */
export function roundPart(g: G, cx: number, cy: number, r: number, ink: number, color: number): void {
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(lighten(color, 16), 0.85).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 1.0, r * 0.6);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
}

/** A short gun barrel pointing down from (cx, top). */
export function barrel(g: G, cx: number, top: number, len: number, width: number, ink: number, color: number): void {
  g.fillStyle(darken(color, 10)).fillRoundedRect(cx - width / 2, top, width, len, width * 0.25);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - width / 2, top, width, len, width * 0.25);
  g.fillStyle(INK).fillEllipse(cx, top + len - width * 0.2, width * 0.6, width * 0.3);
}

/** The ring a chain hooks onto, at the top of a piece that lunges. */
export function chainRing(g: G, cx: number, cy: number, r: number): void {
  g.lineStyle(r * 0.9, INK).strokeCircle(cx, cy, r);
  g.lineStyle(r * 0.45, PART_STEEL).strokeCircle(cx, cy, r);
}

/**
 * A round MINE: a body, some bumps or spikes around it, and a caution-yellow
 * light on top that the game makes blink before it pops.
 */
export function roundMine(g: G, w: number, h: number, ink: number, body: number, bumps: number, bumpColor: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.3;
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2 + 0.3;
    const bx = cx + Math.cos(a) * r * 1.05;
    const by = cy + Math.sin(a) * r * 1.05;
    g.fillStyle(bumpColor).fillCircle(bx, by, r * 0.3);
    g.lineStyle(ink * 0.8, INK).strokeCircle(bx, by, r * 0.3);
  }
  roundPart(g, cx, cy, r, ink, body);
  // The light: a yellow dome with a white shine
  g.fillStyle(INK).fillCircle(cx, cy, r * 0.42);
  g.fillStyle(PART_LIGHT).fillCircle(cx, cy, r * 0.3);
  g.fillStyle(0xffffff, 0.85).fillCircle(cx - r * 0.1, cy - r * 0.1, r * 0.1);
}

/**
 * A mop head: a ring for the chain, a steel handle stub, a colored cuff and a
 * floppy bunch of strands (wiggly lines, so it never looks like a bullet).
 * `cuff` is the cuff's color (Octo-Mop's is sea teal, Emperor Null's is violet).
 */
export function mopHead(g: G, w: number, h: number, ink: number, cuff: number): void {
  chainRing(g, w * 0.5, h * 0.08, w * 0.06);
  g.fillStyle(PART_STEEL).fillRect(w * 0.46, h * 0.12, w * 0.08, h * 0.16);
  g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.46, h * 0.12, w * 0.08, h * 0.16);
  // The strands, from the cuff down, each with a little wiggle
  const strands = 7;
  for (let i = 0; i < strands; i++) {
    const x = w * (0.26 + (i / (strands - 1)) * 0.48);
    const sway = (i % 2 === 0 ? 1 : -1) * w * 0.04;
    const pts = [V(x, h * 0.38), V(x + sway, h * 0.6), V(x - sway * 0.5, h * 0.78), V(x + sway * 0.3, h * 0.92)];
    g.lineStyle(w * 0.11, INK).strokePoints(pts, false);
    g.lineStyle(w * 0.07, MOP_STRAND).strokePoints(pts, false);
  }
  // The cuff that holds the strands
  g.fillStyle(cuff).fillRoundedRect(w * 0.2, h * 0.26, w * 0.6, h * 0.16, w * 0.04);
  g.fillStyle(darken(cuff, 15)).fillRect(w * 0.22, h * 0.36, w * 0.56, h * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.26, w * 0.6, h * 0.16, w * 0.04);
  bolt(g, w * 0.3, h * 0.33, w * 0.035);
  bolt(g, w * 0.7, h * 0.33, w * 0.035);
}
