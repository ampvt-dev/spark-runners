/**
 * VERDANCE PROPS: the little things that drift past on the ground (leaves,
 * mushrooms, cube trees, crates...). Each one is drawn on a square canvas.
 *
 * Props are scenery, not robots: no ring eyes and no Null purple here, so
 * you never mistake a bush for something to shoot. Nothing round and pink
 * either (pink round discs are only robot shots).
 */
import { type Drawer, INK, darken, seeded, shift, v } from '../../../../game/drawKit';
import {
  BARK,
  BARK_DARK,
  GLOW_LIME,
  GLOW_TEAL,
  LEAF,
  LEAF_DARK,
  LEAF_LIGHT,
  MOSS,
  STEEL,
  TAU,
  WATER,
  leaf,
  leafyCube,
  litCircle,
  lump,
  polar,
  shape,
  star,
} from './kit';

const SHADOW = 0x0a1a10;

/** A glowing mushroom cap seen from above, with lighter spots. */
function glowCap(g: Parameters<Drawer>[0], x: number, y: number, r: number, glow: number, ink: number): void {
  g.fillStyle(glow, 0.18).fillCircle(x, y, r * 1.8);
  g.fillStyle(glow).fillCircle(x, y, r);
  g.fillStyle(0xffffff, 0.55).fillEllipse(x - r * 0.3, y - r * 0.35, r * 0.8, r * 0.45);
  g.fillStyle(0xffffff, 0.7).fillCircle(x + r * 0.35, y + r * 0.2, r * 0.14).fillCircle(x - r * 0.2, y + r * 0.4, r * 0.1);
  g.lineStyle(ink * 0.7, INK).strokeCircle(x, y, r);
}

export const VERDANCE_PROPS: Record<string, Drawer> = {
  'giant-leaf': (g, w, h, ink) => {
    // One huge glossy leaf lying flat, its tip pointing down-right
    const a = 0.7;
    const len = w * 0.86;
    const from = v(w * 0.18, h * 0.12);
    leaf(g, from.x + 10, from.y + 14, len, len * 0.5, a, SHADOW, 0); // shadow
    leaf(g, from.x, from.y, len, len * 0.5, a, LEAF, ink);
    // Side veins
    g.lineStyle(ink * 0.4, LEAF_LIGHT, 0.8);
    for (let k = 1; k < 6; k++) {
      const p = polar(from.x, from.y, len * k * 0.15, a);
      for (const s of [-1, 1]) {
        const q = polar(p.x, p.y, len * 0.16, a + s * 0.9);
        g.lineBetween(p.x, p.y, q.x, q.y);
      }
    }
    // A shiny patch
    g.fillStyle(0xffffff, 0.25).fillEllipse(w * 0.42, h * 0.38, w * 0.2, h * 0.07);
  },

  mushrooms: (g, w, h, ink) => {
    // A mossy patch with a little cluster of glowing caps
    g.fillStyle(MOSS).fillEllipse(w / 2, h * 0.58, w * 0.72, h * 0.46);
    g.lineStyle(ink * 0.6, INK, 0.7).strokeEllipse(w / 2, h * 0.58, w * 0.72, h * 0.46);
    const caps: [number, number, number, number][] = [
      [0.36, 0.5, 0.15, GLOW_TEAL],
      [0.6, 0.44, 0.12, GLOW_LIME],
      [0.56, 0.66, 0.1, GLOW_TEAL],
      [0.34, 0.7, 0.07, GLOW_LIME],
    ];
    for (const [x, y, r, glow] of caps) glowCap(g, w * x, h * y, w * r, glow, ink);
  },

  'cube-tree': (g, w, h, ink) => {
    // THE RUNNING GAG: a jungle tree trimmed into a perfect cube
    g.fillStyle(SHADOW, 0.35).fillRect(w * 0.24, h * 0.3, w * 0.6, h * 0.6);
    g.fillStyle(BARK).fillRect(w * 0.45, h * 0.62, w * 0.1, h * 0.3); // a bit of trunk below
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.45, h * 0.62, w * 0.1, h * 0.3);
    leafyCube(g, w / 2, h * 0.46, w * 0.6, ink);
    // A few clipped twigs on the ground
    g.lineStyle(ink * 0.6, BARK_DARK);
    g.lineBetween(w * 0.12, h * 0.86, w * 0.24, h * 0.82).lineBetween(w * 0.74, h * 0.9, w * 0.86, h * 0.86);
  },

  fern: (g, w, h, ink) => {
    // A big fern spreading out like a green star: 7 fronds from the middle
    const cx = w / 2;
    const cy = h / 2;
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU + 0.2;
      leaf(g, cx + 6, cy + 8, w * 0.42, w * 0.12, a, SHADOW, 0);
      leaf(g, cx, cy, w * 0.42, w * 0.12, a, k % 2 ? LEAF : MOSS, ink * 0.6);
      // Little leaflets along the frond
      g.lineStyle(ink * 0.5, LEAF_LIGHT, 0.9);
      for (let j = 1; j < 5; j++) {
        const p = polar(cx, cy, w * 0.08 * j, a);
        const q = polar(p.x, p.y, w * 0.05, a + 0.8);
        const r = polar(p.x, p.y, w * 0.05, a - 0.8);
        g.lineBetween(p.x, p.y, q.x, q.y).lineBetween(p.x, p.y, r.x, r.y);
      }
    }
    g.fillStyle(LEAF_DARK).fillCircle(cx, cy, w * 0.05);
  },

  log: (g, w, h, ink) => {
    // A mossy fallen log lying across, with a little mushroom on it
    const top = h * 0.4;
    const bottom = h * 0.62;
    g.fillStyle(SHADOW, 0.35).fillRoundedRect(w * 0.12, top + 12, w * 0.8, bottom - top, 20);
    g.fillStyle(BARK).fillRoundedRect(w * 0.1, top, w * 0.8, bottom - top, 20);
    g.lineStyle(ink * 0.5, BARK_DARK);
    for (let k = 0; k < 4; k++) g.lineBetween(w * (0.2 + k * 0.17), top + 6, w * (0.26 + k * 0.17), bottom - 6);
    g.fillStyle(MOSS).fillEllipse(w * 0.4, top + 6, w * 0.4, h * 0.08);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, top, w * 0.8, bottom - top, 20);
    // The cut end, with growth rings
    g.fillStyle(0xc89a62).fillEllipse(w * 0.88, h * 0.51, w * 0.12, bottom - top);
    g.lineStyle(ink * 0.4, BARK_DARK).strokeEllipse(w * 0.88, h * 0.51, w * 0.06, (bottom - top) * 0.5);
    g.lineStyle(ink * 0.7, INK).strokeEllipse(w * 0.88, h * 0.51, w * 0.12, bottom - top);
    glowCap(g, w * 0.62, top + 4, w * 0.06, GLOW_LIME, ink);
  },

  rock: (g, w, h, ink, _color, key) => {
    // A wet mossy boulder with water swirling past
    const rand = seeded(key);
    for (let r = 1; r <= 3; r++) g.lineStyle(ink * 0.6, WATER, 0.6 - r * 0.15).strokeEllipse(w / 2, h * 0.55, w * (0.5 + r * 0.13), h * (0.36 + r * 0.1));
    const rock = lump(rand, w / 2, h / 2, w * 0.28);
    g.fillStyle(SHADOW, 0.35).fillPoints(shift(rock, 12), true);
    shape(g, rock, 0x5a6a62, ink);
    shape(g, lump(rand, w * 0.45, h * 0.44, w * 0.18, 0.7, 9), MOSS, ink * 0.5);
    g.fillStyle(0xffffff, 0.3).fillEllipse(w * 0.56, h * 0.56, w * 0.12, h * 0.05); // wet shine
  },

  lily: (g, w, h, ink) => {
    // Three round lily pads, each with a thin notch (turned different ways), and one WHITE flower
    const pads: [number, number, number, number][] = [
      // x, y, size, which way its notch points
      [0.36, 0.4, 0.2, 0.9],
      [0.66, 0.52, 0.16, 2.7],
      [0.4, 0.72, 0.13, 4.6],
    ];
    for (const [x, y, r, notch] of pads) {
      const cx = w * x;
      const cy = h * y;
      g.fillStyle(LEAF).slice(cx, cy, w * r, notch + 0.1, notch + TAU - 0.1, false).fillPath();
      g.lineStyle(ink * 0.7, INK).slice(cx, cy, w * r, notch + 0.1, notch + TAU - 0.1, false).strokePath();
      const vein = polar(cx, cy, w * r * 0.7, notch + Math.PI);
      g.lineStyle(ink * 0.4, LEAF_LIGHT, 0.8).lineBetween(cx, cy, vein.x, vein.y);
    }
    // The flower: white petals, a yellow middle
    const fx = w * 0.36;
    const fy = h * 0.4;
    shape(g, star(fx, fy, 6, w * 0.04, w * 0.1), 0xffffff, ink * 0.6);
    g.fillStyle(0xf2d23a).fillCircle(fx, fy, w * 0.035);
  },

  pool: (g, w, h, ink) => {
    // A round plunge pool where a waterfall lands: dark water, white foam rings
    g.fillStyle(0x5a6a62).fillEllipse(w / 2, h / 2, w * 0.86, h * 0.72);
    g.lineStyle(ink, INK).strokeEllipse(w / 2, h / 2, w * 0.86, h * 0.72);
    g.fillStyle(0x10302e).fillEllipse(w / 2, h / 2, w * 0.7, h * 0.56);
    for (let r = 0; r < 3; r++) g.lineStyle(ink * 0.8, WATER, 0.7 - r * 0.2).strokeEllipse(w / 2, h * 0.45, w * (0.2 + r * 0.14), h * (0.14 + r * 0.1));
    g.fillStyle(WATER, 0.85).fillEllipse(w / 2, h * 0.44, w * 0.16, h * 0.1);
  },

  'cube-bush': (g, w, h, ink) => {
    // A small bush trimmed into a cube, on a square of neatly mowed lawn
    g.fillStyle(0x5e9a48).fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
    g.fillStyle(0x4e8a3e);
    for (let k = 0; k < 4; k += 2) g.fillRect(w * 0.12, h * (0.12 + k * 0.19), w * 0.76, h * 0.19);
    g.lineStyle(ink * 0.6, INK, 0.7).strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
    g.fillStyle(SHADOW, 0.35).fillRect(w * 0.32, h * 0.34, w * 0.44, h * 0.44);
    leafyCube(g, w / 2, h / 2, w * 0.42, ink);
  },

  clippings: (g, w, h, ink, _color, key) => {
    // A neat cube-shaped pile of leaf clippings (even the rubbish is tidy!)
    const rand = seeded(key);
    leafyCube(g, w / 2, h * 0.5, w * 0.5, ink, MOSS, darken(MOSS, 20));
    for (let k = 0; k < 7; k++) {
      const x = w * (0.18 + rand() * 0.64);
      const y = h * (0.15 + rand() * 0.7);
      leaf(g, x, y, w * 0.08, w * 0.04, rand() * TAU, LEAF_LIGHT, ink * 0.4);
    }
  },

  sign: (g, w, h, ink) => {
    // A garden sign on a post, showing a picture of a cube (no words)
    g.fillStyle(SHADOW, 0.35).fillRect(w * 0.26, h * 0.3, w * 0.52, h * 0.36);
    g.fillStyle(BARK).fillRect(w * 0.47, h * 0.5, w * 0.06, h * 0.38);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.47, h * 0.5, w * 0.06, h * 0.38);
    g.fillStyle(0xf4ecd8).fillRoundedRect(w * 0.22, h * 0.22, w * 0.56, h * 0.36, 8);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.22, h * 0.22, w * 0.56, h * 0.36, 8);
    leafyCube(g, w / 2, h * 0.4, w * 0.2, ink * 0.6);
  },

  crate: (g, w, h, ink) => {
    // A metal crate, open at the top, full of leafy cubes
    g.fillStyle(SHADOW, 0.4).fillRect(w * 0.2, h * 0.22, w * 0.68, h * 0.68);
    g.fillStyle(STEEL).fillRect(w * 0.14, h * 0.14, w * 0.68, h * 0.68);
    g.lineStyle(ink, INK).strokeRect(w * 0.14, h * 0.14, w * 0.68, h * 0.68);
    g.fillStyle(0x2a3a30).fillRect(w * 0.2, h * 0.2, w * 0.56, h * 0.56);
    for (const [x, y] of [[0.34, 0.34], [0.6, 0.34], [0.34, 0.6], [0.6, 0.6]]) leafyCube(g, w * x, h * y, w * 0.22, ink * 0.6);
    // Bolts in the corners
    g.fillStyle(0xd0d8dc);
    for (const [x, y] of [[0.17, 0.17], [0.79, 0.17], [0.17, 0.79], [0.79, 0.79]]) g.fillCircle(w * x, h * y, w * 0.015);
  },

  saw: (g, w, h, ink) => {
    // A big round saw blade on a stand (just decoration, it never moves)
    g.fillStyle(0x3a4a3a).fillRect(w * 0.2, h * 0.7, w * 0.6, h * 0.14);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.2, h * 0.7, w * 0.6, h * 0.14);
    g.fillStyle(SHADOW, 0.35).fillCircle(w * 0.53, h * 0.47, w * 0.34);
    shape(g, star(w / 2, h * 0.44, 14, w * 0.29, w * 0.34), 0xc8d0d4, ink);
    g.lineStyle(ink * 0.4, 0x8a98a0).strokeCircle(w / 2, h * 0.44, w * 0.22);
    litCircle(g, w / 2, h * 0.44, w * 0.08, ink, 0x6a7a70);
  },

  warning: (g, w, h, ink) => {
    // A red warning beacon on a striped post (the game makes it blink)
    g.fillStyle(0xf2c230).fillRect(w * 0.44, h * 0.42, w * 0.12, h * 0.46);
    g.fillStyle(0x1b1527);
    for (let k = 0; k < 4; k++) g.fillRect(w * 0.44, h * (0.46 + k * 0.11), w * 0.12, h * 0.05);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.44, h * 0.42, w * 0.12, h * 0.46);
    g.fillStyle(0xff3a3a, 0.3).fillCircle(w / 2, h * 0.32, w * 0.26);
    g.fillStyle(0xff3a3a).fillRoundedRect(w * 0.36, h * 0.2, w * 0.28, h * 0.22, 10);
    g.fillStyle(0xffffff, 0.6).fillRect(w * 0.4, h * 0.23, w * 0.08, h * 0.06);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.36, h * 0.2, w * 0.28, h * 0.22, 10);
  },

  glowcap: (g, w, h, ink) => {
    // One BIG glowing mushroom with a spotted cap, seen from above
    g.fillStyle(GLOW_TEAL, 0.1).fillCircle(w / 2, h / 2, w * 0.48);
    glowCap(g, w / 2, h / 2, w * 0.3, GLOW_TEAL, ink);
    g.fillStyle(0xffffff, 0.75);
    for (let k = 0; k < 6; k++) {
      const p = polar(w / 2, h / 2, w * 0.18, (k / 6) * TAU + 0.4);
      g.fillCircle(p.x, p.y, w * 0.035);
    }
    g.lineStyle(ink * 0.5, 0x2a8a7a).strokeCircle(w / 2, h / 2, w * 0.08);
  },
};
