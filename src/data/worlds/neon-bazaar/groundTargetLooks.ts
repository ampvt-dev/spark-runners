/**
 * NEON BAZAAR GROUND TARGET LOOKS: code-drawn placeholders for the Crate Stack,
 * the Sign Turret and the Robo Stall (see the bottom of enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds the Bazaar's
 * colors and touches: neon tubes and a striped awning.
 * Neon is always tubes and lines, never round lamps.
 * Only the game loads this (it draws with Phaser), through looks.ts.
 */
import { type Touch, groundLooks } from '../../../game/groundLooks';
import { NEON_CYAN, NEON_VIOLET, ROOF } from './colors';

const COLORS = { main: NEON_VIOLET, trim: ROOF, junk: [0x9a7a50, 0x7a5a3a, 0x66557f, 0x9a7a50] };

/** A neon price tag: a zig-zag cyan tube across the crates. */
const priceTube: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 1.4, NEON_CYAN);
  g.beginPath().moveTo(w * 0.3, h * 0.6).lineTo(w * 0.4, h * 0.5).lineTo(w * 0.5, h * 0.6).lineTo(w * 0.6, h * 0.5).lineTo(w * 0.7, h * 0.6);
  g.strokePath();
};

/** The sign: an arrow drawn in cyan neon tube on the turret's box. */
const neonArrow: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 1.2, NEON_CYAN);
  g.lineBetween(w * 0.18, h * 0.2, w * 0.82, h * 0.2);
  g.lineBetween(w * 0.82, h * 0.2, w * 0.72, h * 0.14);
  g.lineBetween(w * 0.82, h * 0.2, w * 0.72, h * 0.26);
};

/** A striped cyan-and-violet awning over the stall's counter. */
const awning: Touch = (g, w, h, ink) => {
  const stripes = 6;
  const width = (w * 0.6) / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle(i % 2 === 0 ? NEON_CYAN : NEON_VIOLET).fillRect(w * 0.2 + i * width, h * 0.18, width, h * 0.22);
  }
  g.lineStyle(ink * 0.8, 0x211a2b).strokeRect(w * 0.2, h * 0.18, w * 0.6, h * 0.22);
};

export const NEON_BAZAAR_GROUND_LOOKS = groundLooks('neon-bazaar', { heap: 'crate-stack', turret: 'sign-turret', base: 'robo-stall' }, COLORS, {
  heap: priceTube,
  turret: neonArrow,
  base: awning,
  barrels: 2,
});
