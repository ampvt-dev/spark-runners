/**
 * NULL CITADEL BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   Emperor Null's mop arms (weak points that shoot out on chains),
 *   his megaphone (phase 4's weak point),
 *   and the Cuckoo Clock's bird, which springs out at you.
 *
 * Only the game loads this (through index.ts): drawing needs Phaser.
 */
import { type Drawer, type G, type Point, INK, darken, lighten, v } from '../../../../game/drawKit';
import { PART_LIGHT, bolt, mopHead } from '../../../../game/partKit';
import { BRASS, BRASS_DARK, VIOLET, VIOLET_DEEP } from '../colors';

const WOOD = 0x9a6a44; // the cuckoo bird's carved wood

/** Emperor Null's mop head, with a royal violet cuff. */
function drawNullMop(g: G, w: number, h: number, ink: number): void {
  mopHead(g, w, h, ink, VIOLET);
}

/** A megaphone pointing down at you: a brass horn with violet stripes, and a handle on top. */
function drawMegaphone(g: G, w: number, h: number, ink: number): void {
  // The handle and mouthpiece
  g.fillStyle(VIOLET_DEEP).fillRoundedRect(w * 0.42, h * 0.06, w * 0.16, h * 0.2, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.42, h * 0.06, w * 0.16, h * 0.2, w * 0.04);
  // The horn, widening toward you
  const horn = [v(w * 0.38, h * 0.24), v(w * 0.62, h * 0.24), v(w * 0.88, h * 0.78), v(w * 0.12, h * 0.78)];
  g.fillStyle(BRASS).fillPoints(horn, true);
  g.fillStyle(lighten(BRASS, 15), 0.8).fillPoints([v(w * 0.4, h * 0.26), v(w * 0.5, h * 0.26), v(w * 0.36, h * 0.76), v(w * 0.18, h * 0.76)], true);
  // Two violet stripes around it
  g.fillStyle(VIOLET).fillPoints([v(w * 0.32, h * 0.38), v(w * 0.68, h * 0.38), v(w * 0.72, h * 0.46), v(w * 0.28, h * 0.46)], true);
  g.fillStyle(VIOLET).fillPoints([v(w * 0.24, h * 0.56), v(w * 0.76, h * 0.56), v(w * 0.8, h * 0.63), v(w * 0.2, h * 0.63)], true);
  g.lineStyle(ink, INK).strokePoints(horn, true);
  // The big round opening at the front
  g.fillStyle(BRASS_DARK).fillEllipse(w * 0.5, h * 0.8, w * 0.8, h * 0.16);
  g.fillStyle(darken(BRASS_DARK, 25)).fillEllipse(w * 0.5, h * 0.81, w * 0.6, h * 0.1);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.8, w * 0.8, h * 0.16);
}

/** The cuckoo bird: a wooden robot bird on a coiled spring, beak pointing at you. */
function drawCuckooBird(g: G, w: number, h: number, ink: number): void {
  // The spring it bounces out on
  // (a zig-zag: left, right, left, right...)
  const coil: Point[] = [];
  for (let i = 0; i <= 8; i++) {
    const x = i % 2 === 0 ? 0.42 : 0.58;
    coil.push(v(w * x, h * (0.04 + i * 0.03)));
  }
  g.lineStyle(w * 0.06, INK).strokePoints(coil, false);
  g.lineStyle(w * 0.03, PART_LIGHT).strokePoints(coil, false);
  // Wings out to the sides
  for (const side of [-1, 1]) {
    const wing = [v(w * (0.5 + side * 0.16), h * 0.4), v(w * (0.5 + side * 0.44), h * 0.48), v(w * (0.5 + side * 0.2), h * 0.62)];
    g.fillStyle(darken(WOOD, 12)).fillPoints(wing, true);
    g.lineStyle(ink, INK).strokePoints(wing, true);
  }
  // Its body and head
  g.fillStyle(WOOD).fillEllipse(w * 0.5, h * 0.52, w * 0.4, h * 0.36);
  g.fillStyle(lighten(WOOD, 15), 0.8).fillEllipse(w * 0.44, h * 0.46, w * 0.2, h * 0.12);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.52, w * 0.4, h * 0.36);
  // Two bolt eyes and a brass beak, open: "CUCKOO!"
  bolt(g, w * 0.42, h * 0.54, w * 0.04);
  bolt(g, w * 0.58, h * 0.54, w * 0.04);
  const beak = [v(w * 0.42, h * 0.64), v(w * 0.58, h * 0.64), v(w * 0.5, h * 0.9)];
  g.fillStyle(BRASS).fillPoints(beak, true);
  g.lineStyle(ink, INK).strokePoints(beak, true);
  g.lineStyle(ink * 0.6, INK).lineBetween(w * 0.5, h * 0.66, w * 0.5, h * 0.84);
}

export const NULL_CITADEL_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-null-citadel-mop': drawNullMop,
  'bosspart-null-citadel-megaphone': drawMegaphone,
  'bosspart-null-citadel-cuckoo': drawCuckooBird,
};
