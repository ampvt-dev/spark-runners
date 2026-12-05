/**
 * VERDANCE GROUND TARGET LOOKS: code-drawn placeholders for the Clippings Heap,
 * the Stump Cannon and the Hedge Bunker (see the bottom of enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds Verdance's
 * colors and touches: leaves, tree rings, moss and a bumpy hedge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Touch, groundLooks } from '../../../../game/groundLooks';

const HEDGE = 0x5f8f3e;
const BARK = 0x8a6a48;
const LEAF = 0x7fbf5a;
const COLORS = { main: HEDGE, trim: BARK, junk: [0x6faa4a, 0x4e7f34, 0x66557f, 0xa8c070] };

/** Leaves scattered over the clippings. */
const leaves: Touch = (g, w, h, ink, rand) => {
  for (let i = 0; i < 7; i++) {
    const x = w * (0.25 + rand() * 0.5);
    const y = h * (0.25 + rand() * 0.5);
    g.fillStyle(LEAF).fillEllipse(x, y, w * 0.09, w * 0.05);
    g.lineStyle(ink * 0.5, 0x2f4f20).strokeEllipse(x, y, w * 0.09, w * 0.05);
  }
};

/** Tree rings on top of the stump, and a little moss. */
const stumpRings: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 0.6, 0x5a4028);
  for (const r of [0.31, 0.36]) g.strokeCircle(w / 2, h / 2, w * r);
  g.fillStyle(LEAF).fillCircle(w * 0.2, h * 0.24, w * 0.06).fillCircle(w * 0.27, h * 0.18, w * 0.045);
};

/** The bumpy edge of the hedge the bunker is clipped out of. */
const hedgeBumps: Touch = (g, w, h, ink) => {
  g.fillStyle(LEAF);
  for (let i = 0; i < 8; i++) {
    const x = w * (0.12 + i * 0.108);
    g.fillCircle(x, h * 0.1, w * 0.04).fillCircle(x, h * 0.9, w * 0.04);
  }
  g.lineStyle(ink * 0.5, 0x2f4f20).strokeRoundedRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88, w * 0.14);
};

export const VERDANCE_GROUND_LOOKS = groundLooks('verdance', { heap: 'clippings-heap', turret: 'stump-cannon', base: 'hedge-bunker' }, COLORS, {
  heap: leaves,
  turret: stumpRings,
  base: hedgeBumps,
  barrels: 1,
});
