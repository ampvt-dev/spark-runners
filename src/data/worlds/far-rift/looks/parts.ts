/**
 * FAR RIFT BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   Static Prime's volume knobs (weak points: turn it down!),
 *   and the blobs of static it drops (they blink, then pop).
 *
 * Only the game loads this (through index.ts): drawing needs Phaser.
 */
import { type Drawer, type G, INK, seeded } from '../../../../game/drawKit';
import { PART_LIGHT, PART_STEEL, roundMine, roundPart } from '../../../../game/partKit';

const KNOB_DARK = 0x3b3550; // an old TV's dark plastic knob
const STATIC_GREY = 0x9d9ab0; // TV-static grey

/** A volume knob: ridges round the rim, tick marks round the outside, and a bright pointer turned all the way UP. */
function drawVolumeKnob(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  // Tick marks round the outside, from quiet to LOUD
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
    g.lineStyle(w * 0.035, PART_STEEL).lineBetween(cx + Math.cos(a) * w * 0.4, cy + Math.sin(a) * h * 0.4, cx + Math.cos(a) * w * 0.46, cy + Math.sin(a) * h * 0.46);
  }
  // Ridges round the rim (short lines, so it looks grippy)
  roundPart(g, cx, cy, w * 0.34, ink, KNOB_DARK);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.lineStyle(w * 0.025, INK).lineBetween(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28, cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * h * 0.33);
  }
  // The pointer, turned all the way up (it's VERY loud)
  const a = Math.PI * 0.25;
  g.lineStyle(w * 0.08, INK).lineBetween(cx, cy, cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26);
  g.lineStyle(w * 0.045, PART_LIGHT).lineBetween(cx, cy, cx + Math.cos(a) * w * 0.25, cy + Math.sin(a) * h * 0.25);
}

/** A static blob: a grey blob with crackly static stripes, and a caution light. */
function drawStaticBlob(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  roundMine(g, w, h, ink, STATIC_GREY, 5, STATIC_GREY);
  // Little white static dashes scattered over it (dashes, never dots)
  const rand = seeded(key);
  for (let i = 0; i < 8; i++) {
    const x = w * (0.32 + rand() * 0.36);
    const y = h * (0.3 + rand() * 0.4);
    if (Math.hypot(x - w * 0.5, y - h * 0.5) < w * 0.15) continue; // keep the light clear
    g.lineStyle(w * 0.025, 0xffffff, 0.8).lineBetween(x, y, x + w * 0.06, y);
  }
}

export const FAR_RIFT_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-far-rift-knob': drawVolumeKnob,
  'bosspart-far-rift-static': drawStaticBlob,
};
