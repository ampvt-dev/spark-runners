/**
 * CORAL DEEP GROUND TARGET LOOKS: code-drawn placeholders for the Wreck Heap,
 * the Rock Turret and the Sea Dome (see the bottom of ../enemies.ts).
 * The kit in src/game/groundLooks.ts draws the shapes; this adds Coral Deep's
 * colors and touches: bubbles, seaweed and a shiny glass dome.
 * All robot-made: no sea creature is ever a target.
 * Only the game loads this (it draws with Phaser), through index.ts.
 */
import { type Touch, groundLooks } from '../../../../game/groundLooks';

const SEA_STEEL = 0x4a8fa0;
const ROCK = 0x8c8a80;
const WEED = 0x3f8f5a;
const COLORS = { main: SEA_STEEL, trim: ROCK, junk: [0x6d6a60, 0x66557f, 0xb08a4a, 0x49b4a7] };

/** A few bubbles rising off the wreck. */
const bubbles: Touch = (g, w, h, ink, rand) => {
  g.lineStyle(ink * 0.6, 0xe6fbff, 0.8);
  for (let i = 0; i < 3; i++) g.strokeCircle(w * (0.3 + rand() * 0.4), h * (0.15 + rand() * 0.2), w * (0.03 + rand() * 0.02));
};

/** Seaweed waving off the rock's sides. */
const seaweed: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 1.2, WEED);
  for (const side of [-1, 1]) {
    const x = w / 2 + side * w * 0.38;
    g.beginPath().moveTo(x, h * 0.7);
    g.lineTo(x + side * w * 0.04, h * 0.55).lineTo(x - side * w * 0.01, h * 0.42).lineTo(x + side * w * 0.04, h * 0.3);
    g.strokePath();
  }
};

/** The dome's glass: a shine, and the metal ribs that hold it together. */
const glassDome: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 0.6, 0x2a4a5a);
  for (const x of [0.35, 0.5, 0.65]) g.lineBetween(w * x, h * 0.18, w * x, h * 0.74);
  g.fillStyle(0xffffff, 0.35).fillEllipse(w * 0.38, h * 0.3, w * 0.22, h * 0.12);
};

export const CORAL_DEEP_GROUND_LOOKS = groundLooks('coral-deep', { heap: 'wreck-heap', turret: 'reef-turret', base: 'reef-dome' }, COLORS, {
  heap: bubbles,
  turret: seaweed,
  base: glassDome,
  barrels: 2,
});
