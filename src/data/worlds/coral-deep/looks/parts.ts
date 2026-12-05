/**
 * CORAL DEEP BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   the mop head Octo-Mop flings out on a chain,
 *   the Tide Dredger's claw scoops (weak points),
 *   and the barnacle mines it dumps (they blink, then pop).
 *
 * Only the game loads this (through index.ts): drawing needs Phaser.
 */
import { type Drawer, type G, INK, darken, v } from '../../../../game/drawKit';
import { PART_STEEL, bolt, mopHead, roundMine } from '../../../../game/partKit';

const SEA_TEAL = 0x3fa7a0;
const SCOOP_YELLOW = 0xf2c14e;
const BARNACLE = 0xe8dcc4;

/** Octo-Mop's mop head, with a sea-teal cuff. */
function drawMop(g: G, w: number, h: number, ink: number): void {
  mopHead(g, w, h, ink, SEA_TEAL);
}

/** A claw scoop: a yellow digging bucket facing down, with a hinge and blunt teeth. */
function drawClawScoop(g: G, w: number, h: number, ink: number): void {
  const bucket = [v(w * 0.16, h * 0.3), v(w * 0.84, h * 0.3), v(w * 0.8, h * 0.72), v(w * 0.2, h * 0.72)];
  // Blunt teeth along the bottom edge
  for (let i = 0; i < 4; i++) {
    const x = w * (0.26 + i * 0.16);
    g.fillStyle(PART_STEEL).fillRoundedRect(x - w * 0.05, h * 0.68, w * 0.1, h * 0.16, w * 0.03);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(x - w * 0.05, h * 0.68, w * 0.1, h * 0.16, w * 0.03);
  }
  g.fillStyle(SCOOP_YELLOW).fillPoints(bucket, true);
  g.fillStyle(darken(SCOOP_YELLOW, 18)).fillPoints([v(w * 0.2, h * 0.56), v(w * 0.8, h * 0.56), v(w * 0.8, h * 0.72), v(w * 0.2, h * 0.72)], true);
  g.lineStyle(ink, INK).strokePoints(bucket, true);
  // The hinge on top
  g.fillStyle(SEA_TEAL).fillRoundedRect(w * 0.34, h * 0.12, w * 0.32, h * 0.2, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.34, h * 0.12, w * 0.32, h * 0.2, w * 0.05);
  bolt(g, w * 0.5, h * 0.22, w * 0.05);
}

/** A barnacle mine: a teal ball covered in little shell bumps, with a caution light. */
function drawBarnacleMine(g: G, w: number, h: number, ink: number): void {
  roundMine(g, w, h, ink, SEA_TEAL, 7, BARNACLE);
}

export const CORAL_DEEP_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-coral-deep-mop': drawMop,
  'bosspart-coral-deep-claw': drawClawScoop,
  'bosspart-coral-deep-barnacle': drawBarnacleMine,
};
