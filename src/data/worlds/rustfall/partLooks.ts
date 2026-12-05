/**
 * RUSTFALL BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   the armor plates bolted onto Scrapjaw's jaws (weak points),
 *   his chomper (the little jaw he fires on a chain),
 *   and the lumps of junk he drops when he's falling apart.
 *
 * Only the game loads this (through looks.ts): drawing needs Phaser.
 */
import Phaser from 'phaser';
import { type Drawer, type G, INK, darken } from '../../../game/drawKit';
import { PART_STEEL, bolt, chainRing, roundMine, shieldPlate } from '../../../game/partKit';

/** Scrapjaw's jaw orange (it matches his big scoop jaws). */
const JAW_ORANGE = 0xf2a23a;
const RUST = 0xb0603a;

/** A steel plate bolted over one of Scrapjaw's jaws, with a rust patch and caution stripes. */
function drawJawPlate(g: G, w: number, h: number, ink: number): void {
  shieldPlate(g, w, h, ink, PART_STEEL, true);
  g.fillStyle(RUST, 0.7).fillCircle(w * 0.62, h * 0.42, w * 0.08);
  g.fillStyle(RUST, 0.5).fillCircle(w * 0.36, h * 0.62, w * 0.05);
}

/** The chomper: two orange scoop jaws snapped shut, with teeth, and a ring on top for the chain. */
function drawChomper(g: G, w: number, h: number, ink: number): void {
  const V = (x: number, y: number) => new Phaser.Math.Vector2(w * x, h * y);
  chainRing(g, w * 0.5, h * 0.16, w * 0.07);
  for (const side of [-1, 1]) {
    const jaw = [V(0.5, 0.26), V(0.5 + side * 0.34, 0.34), V(0.5 + side * 0.4, 0.62), V(0.5 + side * 0.12, 0.88), V(0.5, 0.86)];
    g.fillStyle(JAW_ORANGE).fillPoints(jaw, true);
    g.fillStyle(darken(JAW_ORANGE, 18)).fillPoints([V(0.5 + side * 0.36, 0.56), V(0.5 + side * 0.12, 0.84), V(0.5, 0.82), V(0.5, 0.7)], true);
    g.lineStyle(ink, INK).strokePoints(jaw, true);
    bolt(g, w * (0.5 + side * 0.24), h * 0.42, w * 0.035);
  }
  // Teeth along the middle where the jaws meet
  g.fillStyle(0xf3e3c3);
  for (let i = 0; i < 4; i++) {
    const y = h * (0.36 + i * 0.12);
    g.fillTriangle(w * 0.47, y, w * 0.53, y, w * 0.5, y + h * 0.07);
  }
  g.lineStyle(ink * 0.6, INK).lineBetween(w * 0.5, h * 0.28, w * 0.5, h * 0.86);
}

/** A lump of junk: a round mine made of scrap, with a caution light. */
function drawJunk(g: G, w: number, h: number, ink: number): void {
  roundMine(g, w, h, ink, 0x7a6a5a, 6, RUST);
  // A bent pipe sticking out
  g.lineStyle(w * 0.08, INK).lineBetween(w * 0.62, h * 0.66, w * 0.82, h * 0.8);
  g.lineStyle(w * 0.05, PART_STEEL).lineBetween(w * 0.62, h * 0.66, w * 0.82, h * 0.8);
}

export const RUSTFALL_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-rustfall-scrapjaw-plate': drawJawPlate,
  'bosspart-rustfall-scrapjaw-chomper': drawChomper,
  'bosspart-rustfall-junk': drawJunk,
};
