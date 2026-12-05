/**
 * JUNK DIMENSION SHOP PARTS, drawn by code: the Vac Pup (a Wingbot) and the
 * Couch Cushion (a Shield Core's shop card picture).
 *
 * Wingbots face UP the screen (they fly beside your ship), unlike robots.
 */
import { type G, INK, darken, lighten, v } from '../../../../game/drawKit';
import { PALETTE } from '../../../palette';
import { CLOTH, GOLD, GOLD_SOFT, TAU, polar, shape } from './kit';

/** Vac Pup: a little round robot-vacuum puppy with floppy ears and a happy brush tail. */
export function drawVacPup(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.54;
  const r = w * 0.3;
  // Floppy ears
  for (const s of [-1, 1]) shape(g, [v(cx + s * r * 0.5, cy - r * 0.8), v(cx + s * r * 1.25, cy - r * 0.55), v(cx + s * r * 1.05, cy + r * 0.1)], darken(PALETTE.heroEnamel, 20), ink * 0.8);
  // The round body, in the hero's amber paint
  g.fillStyle(PALETTE.heroEnamel).fillCircle(cx, cy, r);
  g.fillStyle(lighten(PALETTE.heroEnamel, 18), 0.8).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 1.0, r * 0.6);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
  // A bumper ring and a sweeping brush at the front (the top: it flies up with you)
  g.lineStyle(ink * 0.8, PALETTE.heroPatch).strokeCircle(cx, cy, r * 0.82);
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + (k - 2.5) * 0.22; // fanned out around the front
    const from = polar(cx, cy, r, a);
    const to = polar(cx, cy, r * 1.25, a);
    g.lineStyle(ink * 0.6, GOLD).lineBetween(from.x, from.y, to.x, to.y);
  }
  // A friendly cockpit-glass face (it's on YOUR side, so no Null ring eye)
  g.fillStyle(PALETTE.canopy).fillEllipse(cx, cy - r * 0.15, r * 0.8, r * 0.5);
  g.lineStyle(ink * 0.7, INK).strokeEllipse(cx, cy - r * 0.15, r * 0.8, r * 0.5);
  g.fillStyle(0xffffff, 0.7).fillEllipse(cx - r * 0.15, cy - r * 0.22, r * 0.25, r * 0.12);
}

/** Couch Cushion shop card: a big puffy cushion with a glowing shield shimmer around it. */
export function drawCouchCushionIcon(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const s = w * 0.3;
  // A soft gold glow behind it: it's a shield
  g.fillStyle(GOLD_SOFT, 0.25).fillCircle(cx, cy, s * 1.6);
  g.lineStyle(ink * 0.8, GOLD_SOFT, 0.7).strokeCircle(cx, cy, s * 1.5);
  // The cushion: a square with puffy, bulging sides
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    pts.push(polar(cx, cy, s * (1.15 - 0.15 * Math.abs(Math.cos(a * 2))), a + Math.PI / 4));
  }
  shape(g, pts, CLOTH, ink);
  g.fillStyle(lighten(CLOTH, 15), 0.7).fillEllipse(cx - s * 0.25, cy - s * 0.3, s * 0.9, s * 0.5);
  g.lineStyle(ink * 0.6, GOLD).strokeRect(cx - s * 0.62, cy - s * 0.62, s * 1.24, s * 1.24);
  for (const [dx, dy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) g.fillStyle(darken(CLOTH, 25)).fillCircle(cx + dx * s, cy + dy * s, s * 0.07);
}
