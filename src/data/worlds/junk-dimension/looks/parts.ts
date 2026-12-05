/**
 * JUNK DIMENSION BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   Sir Lintsalot's spinning side brushes (weak points),
 *   and the lint balls that fall out of his burst dust bag (they blink, then pop).
 *
 * Only the game loads this (through index.ts): drawing needs Phaser.
 */
import { PALETTE } from '../../../palette';
import { type Drawer, type G, INK } from '../../../../game/drawKit';
import { PART_LIGHT, bolt, roundMine, roundPart } from '../../../../game/partKit';

const BRISTLE = 0xe8dcc4; // dusty cream bristles
const LINT = 0xcfc6e0; // fluffy grey-lilac lint

/** A side brush: a little hub with tufts of bristles sticking out all round, like a robot vacuum's. */
function drawSideBrush(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const tufts = 6;
  for (let i = 0; i < tufts; i++) {
    const a = (i / tufts) * Math.PI * 2 + 0.2;
    const x1 = cx + Math.cos(a) * w * 0.12;
    const y1 = cy + Math.sin(a) * h * 0.12;
    const x2 = cx + Math.cos(a) * w * 0.44;
    const y2 = cy + Math.sin(a) * h * 0.44;
    g.lineStyle(w * 0.12, INK).lineBetween(x1, y1, x2, y2);
    g.lineStyle(w * 0.07, BRISTLE).lineBetween(x1, y1, x2, y2);
  }
  roundPart(g, cx, cy, w * 0.17, ink, PALETTE.nullGunmetalLight);
  g.lineStyle(w * 0.04, PART_LIGHT).strokeCircle(cx, cy, w * 0.11);
  bolt(g, cx, cy, w * 0.05);
}

/** A lint ball: a fluffy grey-lilac ball with fluff bumps all round, and a caution light. */
function drawLintBall(g: G, w: number, h: number, ink: number): void {
  roundMine(g, w, h, ink, LINT, 9, LINT);
}

export const JUNK_DIMENSION_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-junk-dimension-brush': drawSideBrush,
  'bosspart-junk-dimension-lint': drawLintBall,
};
