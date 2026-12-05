/**
 * FROSTLINE BOSS PARTS, drawn by code until the designer's pictures arrive:
 * the Cryo Sentinel's shoulder cannons (weak points).
 *
 * Only the game loads this (through looks.ts): drawing needs Phaser.
 */
import { type Drawer, type G, INK, v } from '../../../game/drawKit';
import { PART_STEEL, barrel, bolt, roundPart } from '../../../game/partKit';

const ICE = 0x9fd4f5; // pale blue ice
const FROST = 0xdff4ff; // frosty white-blue tips
const GLOW = 0x7fe8ff; // cold cyan glow

/** A shoulder cannon: a round icy mount, a steel barrel pointing down, a cyan glow in the muzzle. */
function drawCryoCannon(g: G, w: number, h: number, ink: number): void {
  // Ice crystals poking up behind the mount
  for (const [x, top] of [
    [0.3, 0.06],
    [0.5, 0.02],
    [0.7, 0.06],
  ]) {
    const pts = [v(w * (x - 0.07), h * 0.32), v(w * x, h * top), v(w * (x + 0.07), h * 0.32)];
    g.fillStyle(FROST).fillPoints(pts, true);
    g.lineStyle(ink * 0.8, INK).strokePoints(pts, true);
  }
  barrel(g, w * 0.5, h * 0.42, h * 0.48, w * 0.26, ink, PART_STEEL);
  roundPart(g, w * 0.5, h * 0.38, w * 0.28, ink, ICE);
  bolt(g, w * 0.5, h * 0.38, w * 0.07);
  // The cold glow in the muzzle
  g.fillStyle(GLOW, 0.9).fillEllipse(w * 0.5, h * 0.87, w * 0.16, h * 0.07);
}

export const FROSTLINE_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-frostline-cryo-cannon': drawCryoCannon,
};
