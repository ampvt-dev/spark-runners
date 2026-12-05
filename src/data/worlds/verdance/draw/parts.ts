/**
 * VERDANCE BOSS PARTS, drawn by code until the designer's pictures arrive:
 * the Logger Walker's saw arms (weak points that shoot out on chains).
 *
 * Only the game loads this (through ../looks.ts): drawing needs Phaser.
 */
import { PALETTE } from '../../../palette';
import { type Drawer, type G, INK, v } from '../../../../game/drawKit';
import { PART_LIGHT, PART_STEEL, bolt, roundPart } from '../../../../game/partKit';

const LEAF = 0x5fae4e; // the Logger Walker's green paint

/** A saw arm: a green arm bracket, and a round steel saw blade with teeth (for trimming trees). */
function drawSawArm(g: G, w: number, h: number, ink: number): void {
  // The arm bracket coming down from the boss
  g.fillStyle(LEAF).fillRoundedRect(w * 0.38, h * 0.04, w * 0.24, h * 0.42, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.38, h * 0.04, w * 0.24, h * 0.42, w * 0.05);
  // The teeth around the blade
  const cx = w * 0.5;
  const cy = h * 0.6;
  const r = w * 0.32;
  const teeth = 14;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const b = a + (Math.PI * 2) / teeth / 2;
    const pts = [v(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92), v(cx + Math.cos(b) * r * 1.18, cy + Math.sin(b) * r * 1.18), v(cx + Math.cos(b + 0.2) * r * 0.92, cy + Math.sin(b + 0.2) * r * 0.92)];
    g.fillStyle(PART_STEEL).fillPoints(pts, true);
    g.lineStyle(ink * 0.6, INK).strokePoints(pts, true);
  }
  roundPart(g, cx, cy, r, ink, PALETTE.nullGunmetalLight);
  // A caution ring and the hub
  g.lineStyle(w * 0.04, PART_LIGHT).strokeCircle(cx, cy, r * 0.62);
  g.fillStyle(LEAF).fillCircle(cx, cy, r * 0.32);
  g.lineStyle(ink * 0.8, INK).strokeCircle(cx, cy, r * 0.32);
  bolt(g, cx, cy, r * 0.14);
}

export const VERDANCE_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-verdance-saw-arm': drawSawArm,
};
