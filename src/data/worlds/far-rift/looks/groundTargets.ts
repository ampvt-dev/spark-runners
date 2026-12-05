/**
 * FAR RIFT GROUND TARGET LOOKS: code-drawn placeholders for the Pixel Heap,
 * the Glitch Tower and the Static Bunker (see the bottom of ../enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds the Rift's
 * colors and touches: loose pixels, glitch slips and TV static.
 * Spooky-silly, never scary.
 * Only the game loads this (it draws with Phaser), through index.ts.
 */
import { type Touch, groundLooks } from '../../../../game/groundLooks';

const RIFT_BLUE = 0x5a62c8;
const VOID = 0x2a2050;
const COLORS = { main: RIFT_BLUE, trim: VOID, junk: [0x8897ff, 0x6a4fd0, 0x43c0e0, 0xb0a0ff] };
const INK_LINE = 0x211a2b;

/** Big loose square pixels, a few slipping sideways. */
const pixels: Touch = (g, w, h, ink, rand) => {
  const size = w * 0.09;
  for (let i = 0; i < 7; i++) {
    const x = w * (0.25 + rand() * 0.45);
    const y = h * (0.25 + rand() * 0.45);
    g.fillStyle(COLORS.junk[i % COLORS.junk.length]).fillRect(x, y, size, size);
    g.lineStyle(ink * 0.5, INK_LINE).strokeRect(x, y, size, size);
  }
};

/** Glitch slips: thin bands of the tower shoved sideways. */
const glitchSlips: Touch = (g, w, h, _ink, rand) => {
  g.fillStyle(0x43c0e0, 0.6);
  for (let i = 0; i < 2; i++) g.fillRect(w * (0.1 + rand() * 0.1), h * (0.3 + i * 0.35), w * 0.7, h * 0.03);
};

/** Four old TV screens on the bunker's roof, all fuzzy with static. */
const staticScreens: Touch = (g, w, h, ink, rand) => {
  for (let i = 0; i < 4; i++) {
    const x = w * (0.23 + (i % 2) * 0.28);
    const y = h * (0.21 + Math.floor(i / 2) * 0.26);
    g.fillStyle(0x3a3a48).fillRect(x, y, w * 0.25, h * 0.22);
    for (let d = 0; d < 14; d++) {
      g.fillStyle(rand() < 0.5 ? 0xd8d8e0 : 0x8a8a98).fillRect(x + rand() * w * 0.22, y + rand() * h * 0.2, w * 0.025, h * 0.012);
    }
    g.lineStyle(ink * 0.7, INK_LINE).strokeRect(x, y, w * 0.25, h * 0.22);
  }
};

export const FAR_RIFT_GROUND_LOOKS = groundLooks('far-rift', { heap: 'pixel-heap', turret: 'glitch-tower', base: 'static-bunker' }, COLORS, {
  heap: pixels,
  turret: glitchSlips,
  base: staticScreens,
  barrels: 3,
});
