/**
 * FROSTLINE GROUND TARGET LOOKS: code-drawn placeholders for the Frozen Junk,
 * the Icicle Turret and the Snow Fort (see the bottom of enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds Frostline's
 * colors and touches: a coat of ice, icicles and snow blocks.
 * Only the game loads this (it draws with Phaser), through looks.ts.
 */
import { type Touch, groundLooks, shape } from '../../../game/groundLooks';
import { v } from '../../../game/drawKit';

const ICE = 0xa9cde8;
const SNOW = 0xe8f0fa;
const FROST = 0xdff4ff;
const COLORS = { main: ICE, trim: SNOW, junk: [0x8a98aa, 0x66557f, 0x7fa8c8] };

/** A see-through coat of ice over the heap, so the junk looks frozen inside. */
const iceCoat: Touch = (g, w, h) => {
  g.fillStyle(FROST, 0.45).fillEllipse(w / 2, h / 2, w * 0.7, h * 0.58);
};

/** Icicles hanging off the turret's slab. */
const icicles: Touch = (g, w, h, ink) => {
  for (let i = 0; i < 5; i++) {
    const x = w * (0.22 + i * 0.14);
    shape(g, [v(x - w * 0.035, h * 0.86), v(x + w * 0.035, h * 0.86), v(x, h * 0.95)], FROST, ink * 0.6);
  }
};

/** The seams between the snow blocks in the fort's wall. */
const snowBlocks: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 0.6, 0x7fa8c8);
  for (let i = 1; i < 7; i++) {
    const x = w * (0.06 + i * 0.125);
    g.lineBetween(x, h * 0.07, x, h * 0.17); // top wall
  }
  for (let i = 1; i < 5; i++) {
    const y = h * (0.06 + i * 0.15);
    g.lineBetween(w * 0.07, y, w * 0.19, y); // left wall
    g.lineBetween(w * 0.81, y, w * 0.93, y); // right wall
  }
};

export const FROSTLINE_GROUND_LOOKS = groundLooks('frostline', { heap: 'ice-heap', turret: 'ice-turret', base: 'snow-fort' }, COLORS, {
  heap: iceCoat,
  turret: icicles,
  base: snowBlocks,
  barrels: 1,
});
