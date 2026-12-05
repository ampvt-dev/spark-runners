/**
 * NULL CITADEL GROUND TARGET LOOKS: code-drawn placeholders for the Cog Pile,
 * the Stamp Turret and the Clockwork Pillbox (see the bottom of ../enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds the Citadel's
 * colors and touches: neat cogs, brass straps and a clock face.
 * Everything perfectly neat and lined up.
 * Only the game loads this (it draws with Phaser), through index.ts.
 */
import { type Touch, groundLooks } from '../../../../game/groundLooks';
import { BRASS, BRASS_DARK, PAPER, STEEL } from '../colors';

const COLORS = { main: BRASS, trim: STEEL, junk: [BRASS, BRASS_DARK, STEEL] };

/** Spare cogs stacked in a perfectly neat triangle: three, then two, then one. */
const neatCogs: Touch = (g, w, h, ink) => {
  const rows = [3, 2, 1];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const x = w / 2 + (i - (count - 1) / 2) * w * 0.15;
      const y = h * (0.62 - row * 0.12);
      g.fillStyle(BRASS).fillCircle(x, y, w * 0.065);
      g.lineStyle(ink * 0.6, 0x211a2b).strokeCircle(x, y, w * 0.065);
      g.fillStyle(BRASS_DARK).fillCircle(x, y, w * 0.025);
    }
  });
};

/** Two brass straps across the stamp turret's base, lined up just so. */
const straps: Touch = (g, w, h) => {
  g.fillStyle(BRASS_DARK);
  g.fillRect(w * 0.12, h * 0.28, w * 0.76, h * 0.05);
  g.fillRect(w * 0.12, h * 0.67, w * 0.76, h * 0.05);
};

/** A clock face on the pillbox's roof: twelve ticks and two hands (the ring eye goes in the middle). */
const clockFace: Touch = (g, w, h, ink) => {
  const cx = w / 2;
  const cy = h * 0.46;
  const r = w * 0.24;
  g.fillStyle(PAPER).fillCircle(cx, cy, r);
  g.lineStyle(ink * 0.8, 0x211a2b).strokeCircle(cx, cy, r);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.lineBetween(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
  }
  g.lineStyle(ink, 0x211a2b);
  g.lineBetween(cx, cy, cx, cy - r * 0.7); // the minute hand
  g.lineBetween(cx, cy, cx + r * 0.45, cy); // the hour hand
};

export const NULL_CITADEL_GROUND_LOOKS = groundLooks('null-citadel', { heap: 'cog-heap', turret: 'stamp-turret', base: 'pillbox' }, COLORS, {
  heap: neatCogs,
  turret: straps,
  base: clockFace,
  barrels: 3,
});
