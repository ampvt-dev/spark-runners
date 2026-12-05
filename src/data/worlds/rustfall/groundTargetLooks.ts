/**
 * RUSTFALL GROUND TARGET LOOKS: code-drawn placeholders for the Junk Heap,
 * the Gun Post and the Scrap Fort (see the bottom of enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds Rustfall's
 * colors and touches: rust streaks, patched-up panels and a little flag.
 * Only the game loads this (it draws with Phaser), through looks.ts.
 */
import { type Touch, groundLooks, shape } from '../../../game/groundLooks';
import { v } from '../../../game/drawKit';

const RUST = 0xa86a3c;
const SAND = 0xd9b27a;
const COLORS = { main: RUST, trim: SAND, junk: [0x8a5a3a, 0x66557f, 0xc78458, 0x9a8f80] };

/** Rust streaks running down the Gun Post's slab. */
const rustStreaks: Touch = (g, w, h, ink, rand) => {
  g.lineStyle(ink * 0.8, 0x8a4a2a, 0.7);
  for (let i = 0; i < 3; i++) {
    const x = w * (0.25 + rand() * 0.5);
    g.lineBetween(x, h * 0.16, x + w * 0.02, h * (0.3 + rand() * 0.15));
  }
};

/** Mismatched patches welded onto the Scrap Fort's walls, and a tattered orange flag. */
const patchesAndFlag: Touch = (g, w, h, ink, rand) => {
  for (const color of [0x9a8f80, 0xc78458, 0x66557f]) {
    const x = w * (0.08 + rand() * 0.7);
    g.fillStyle(color).fillRect(x, h * 0.08, w * 0.12, h * 0.08);
    g.lineStyle(ink * 0.6, 0x211a2b).strokeRect(x, h * 0.08, w * 0.12, h * 0.08);
  }
  g.lineStyle(ink, 0x211a2b).lineBetween(w * 0.74, h * 0.24, w * 0.74, h * 0.06);
  shape(g, [v(w * 0.74, h * 0.06), v(w * 0.9, h * 0.1), v(w * 0.82, h * 0.12), v(w * 0.9, h * 0.15), v(w * 0.74, h * 0.15)], 0xf2a03a, ink * 0.7);
};

export const RUSTFALL_GROUND_LOOKS = groundLooks('rustfall', { heap: 'junk-heap', turret: 'gun-post', base: 'scrap-fort' }, COLORS, {
  turret: rustStreaks,
  base: patchesAndFlag,
  barrels: 1,
});
