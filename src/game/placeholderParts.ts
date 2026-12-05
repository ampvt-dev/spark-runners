/**
 * PLACEHOLDER PARTS: code-drawn pictures for the shop parts added in the
 * depth pass (the Thistle Blaster and the Bubble Popper: their guns on the
 * ship and their shots). The game uses these until the designer's real
 * pictures arrive. The new hulls are drawn by drawHullLook in placeholders.ts
 * (their shapes are in HULL_SHAPES there), and the new shop icons by its
 * drawPartIcon.
 *
 * These join every world's looks in src/data/worlds/looks.ts.
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { type Drawer, type G, INK, darken, lighten } from './drawKit';

/** Thistle green, and a darker green for shading. */
const THISTLE = 0x7fcf4a;
const THISTLE_DARK = 0x3f8a2c;
/** Bubble cyan. */
const BUBBLE = 0x7fe8ff;

/** A thorn, point UP: a slim green spike with a pale tip (the game turns it to face the way it flies). */
function drawThornShot(g: G, w: number, h: number, ink: number): void {
  const pts = [
    new Phaser.Math.Vector2(w / 2, h * 0.04), // the sharp tip
    new Phaser.Math.Vector2(w * 0.86, h * 0.8),
    new Phaser.Math.Vector2(w / 2, h * 0.96),
    new Phaser.Math.Vector2(w * 0.14, h * 0.8),
  ];
  g.fillStyle(THISTLE, 1).fillPoints(pts, true);
  g.lineStyle(Math.max(1, ink / 2), INK, 1).strokePoints(pts, true);
  g.fillStyle(lighten(THISTLE, 30), 1).fillTriangle(w / 2, h * 0.08, w * 0.62, h * 0.4, w * 0.38, h * 0.4);
}

/** A bubble missile: a see-through cyan bubble with a shiny spot. */
function drawBubbleShot(g: G, w: number, h: number, ink: number): void {
  const r = Math.min(w, h) * 0.42;
  g.fillStyle(BUBBLE, 0.35).fillCircle(w / 2, h / 2, r);
  g.lineStyle(Math.max(1, ink / 2), INK, 1).strokeCircle(w / 2, h / 2, r);
  g.lineStyle(Math.max(1, ink / 2), BUBBLE, 1).strokeCircle(w / 2, h / 2, r * 0.82);
  g.fillStyle(0xffffff, 1).fillCircle(w / 2 - r * 0.38, h / 2 - r * 0.38, r * 0.22);
}

/** The Thistle Blaster on the ship's nose: a leafy base with two thorny barrels leaning IN, so their shots cross. */
function drawThistleMount(g: G, w: number, h: number, ink: number): void {
  for (const side of [-1, 1]) {
    // Each barrel starts out to one side and leans toward the middle
    const baseX = w / 2 + side * w * 0.22;
    const tipX = w / 2 + side * w * 0.1;
    g.lineStyle(w * 0.13, INK, 1).lineBetween(baseX, h * 0.66, tipX, h * 0.12);
    g.lineStyle(w * 0.08, THISTLE_DARK, 1).lineBetween(baseX, h * 0.66, tipX, h * 0.12);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(tipX, h * 0.12, w * 0.045);
  }
  // The leafy base, like the spiky bottom of a thistle flower
  g.fillStyle(THISTLE, 1).fillEllipse(w / 2, h * 0.72, w * 0.56, h * 0.24);
  g.lineStyle(ink, INK, 1).strokeEllipse(w / 2, h * 0.72, w * 0.56, h * 0.24);
  g.fillStyle(darken(THISTLE, 20), 1).fillTriangle(w * 0.36, h * 0.66, w * 0.44, h * 0.56, w * 0.46, h * 0.7);
  g.fillStyle(darken(THISTLE, 20), 1).fillTriangle(w * 0.64, h * 0.66, w * 0.56, h * 0.56, w * 0.54, h * 0.7);
}

/** The Bubble Popper on the ship's nose: a short round blower pointing UP, with a bubble at its mouth. */
function drawBubbleMount(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(PALETTE.nullGunmetalLight, 1).fillRoundedRect(w * 0.36, h * 0.3, w * 0.28, h * 0.5, w * 0.08);
  g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.36, h * 0.3, w * 0.28, h * 0.5, w * 0.08);
  // A cyan band round the blower
  g.fillStyle(BUBBLE, 1).fillRect(w * 0.36 + ink, h * 0.46, w * 0.28 - ink * 2, h * 0.07);
  // The bubble, just coming out of the top
  g.fillStyle(BUBBLE, 0.4).fillCircle(w / 2, h * 0.2, w * 0.16);
  g.lineStyle(Math.max(1, ink / 2), INK, 1).strokeCircle(w / 2, h * 0.2, w * 0.16);
  g.fillStyle(0xffffff, 1).fillCircle(w * 0.45, h * 0.15, w * 0.04);
}

export const PART_LOOKS: Record<string, Drawer> = {
  'shot-player-thorn': drawThornShot,
  'shot-player-bubble': drawBubbleShot,
  'mount-nose-thistle-blaster': drawThistleMount,
  'mount-nose-bubble-popper': drawBubbleMount,
};
