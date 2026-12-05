/**
 * JUNK DIMENSION GROUND TARGET LOOKS: code-drawn placeholders for the Lost
 * Things Heap, the Toy Box Turret and the Cushion Fort (see the bottom of ../enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds the Junk
 * Dimension's colors and touches: buttons, a wind-up key and couch cushions.
 * Only the game loads this (it draws with Phaser), through index.ts.
 */
import { type Touch, groundLooks } from '../../../../game/groundLooks';

const PURPLE = 0x7a5ab0;
const GOLD = 0xd9b24a;
const TEAL = 0x4fb0a0;
const COLORS = { main: PURPLE, trim: GOLD, junk: [0xb1a565, PURPLE, TEAL, 0xe0d0a0] };
const INK_LINE = 0x211a2b;

/** Lost buttons on the heap, each with its four little holes. */
const buttons: Touch = (g, w, h, ink, rand) => {
  for (let i = 0; i < 3; i++) {
    const x = w * (0.3 + rand() * 0.4);
    const y = h * (0.3 + rand() * 0.4);
    const r = w * 0.06;
    g.fillStyle(i % 2 === 0 ? TEAL : GOLD).fillCircle(x, y, r);
    g.lineStyle(ink * 0.6, INK_LINE).strokeCircle(x, y, r);
    g.fillStyle(INK_LINE);
    for (const [dx, dy] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      g.fillCircle(x + dx * r * 0.3, y + dy * r * 0.3, r * 0.13);
    }
  }
};

/** The wind-up key sticking out of the toy box's side. */
const windupKey: Touch = (g, w, h, ink) => {
  g.lineStyle(ink, INK_LINE).lineBetween(w * 0.88, h / 2, w * 0.97, h / 2);
  g.lineStyle(ink * 1.2, GOLD);
  g.strokeEllipse(w * 0.95, h * 0.42, w * 0.06, h * 0.1);
  g.strokeEllipse(w * 0.95, h * 0.58, w * 0.06, h * 0.1);
};

/** Couch cushions leaning together to make the fort's roof. */
const cushions: Touch = (g, w, h, ink) => {
  const colors = [TEAL, GOLD, PURPLE, TEAL];
  colors.forEach((color, i) => {
    const x = w * (0.2 + (i % 2) * 0.31);
    const y = h * (0.18 + Math.floor(i / 2) * 0.29);
    g.fillStyle(color).fillRoundedRect(x, y, w * 0.28, h * 0.26, w * 0.06);
    g.lineStyle(ink * 0.7, INK_LINE).strokeRoundedRect(x, y, w * 0.28, h * 0.26, w * 0.06);
    g.fillStyle(INK_LINE).fillCircle(x + w * 0.14, y + h * 0.13, w * 0.012); // the cushion's button stitch
  });
};

export const JUNK_DIMENSION_GROUND_LOOKS = groundLooks('junk-dimension', { heap: 'toy-heap', turret: 'toybox-turret', base: 'cushion-fort' }, COLORS, {
  heap: buttons,
  turret: windupKey,
  base: cushions,
  barrels: 1,
});
