/**
 * JUNK DIMENSION PROPS: lost things floating past along the edges, drawn by
 * code on a square canvas. Everything Emperor Null tidied away ends up here:
 * odd socks, single shoes, a teapot with no lid, a rubber duck, a bolt that
 * fits nothing, toy blocks and a squashed cushion.
 *
 * Reminders: no ring eyes (only robots have those), and never a pink round
 * blob (pink round discs mean a robot's bullet).
 */
import { type Drawer, type G, type Point, INK, darken, lighten, shift, v } from '../../../../game/drawKit';
import { CLOTH, GOLD, GOLD_SOFT, LEATHER, ORANGE, RED, SKY, TEAL, box, polar, shape, stripes } from './kit';

const SHADOW = 0x0a0618; // the soft shadow every prop drops into the void

/** A soft shadow, a little lower down than the shape that drops it. */
function shadow(g: G, pts: Point[], drop: number): void {
  g.fillStyle(SHADOW, 0.4).fillPoints(shift(pts, drop), true);
}

/** Turns a shape (drawn around its middle) by `angle` radians. */
function turn(pts: Point[], cx: number, cy: number, angle: number): Point[] {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return pts.map((p) => v(cx + (p.x - cx) * c - (p.y - cy) * s, cy + (p.x - cx) * s + (p.y - cy) * c));
}

export const JUNK_DIMENSION_PROPS: Record<string, Drawer> = {
  /** An odd sock: striped teal and orange, with a hole in the toe. */
  sock: (g, w, h, ink) => {
    const cx = w / 2;
    // An L shape: the leg going up, the foot going right
    const outline = [v(cx - w * 0.16, h * 0.14), v(cx + w * 0.06, h * 0.14), v(cx + w * 0.06, h * 0.56), v(cx + w * 0.3, h * 0.6), v(cx + w * 0.3, h * 0.8), v(cx - w * 0.1, h * 0.82), v(cx - w * 0.16, h * 0.66)];
    shadow(g, outline, 12);
    shape(g, outline, lighten(TEAL, 10), 0);
    stripes(g, cx - w * 0.16, h * 0.18, w * 0.22, h * 0.34, [ORANGE, GOLD], 4);
    g.lineStyle(ink, INK).strokePoints(outline, true);
    // The cuff at the top, and a hole at the toe
    g.fillStyle(lighten(TEAL, 30)).fillRect(cx - w * 0.16, h * 0.14, w * 0.22, h * 0.05);
    g.lineStyle(ink * 0.7, INK).strokeRect(cx - w * 0.16, h * 0.14, w * 0.22, h * 0.05);
    g.fillStyle(INK).fillEllipse(cx + w * 0.24, h * 0.7, w * 0.06, h * 0.05);
  },

  /** A single old shoe, laces undone. Where did the other one go? */
  shoe: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    const sole = [v(cx - w * 0.1, h * 0.16), v(cx + w * 0.1, h * 0.16), v(cx + w * 0.16, h * 0.5), v(cx + w * 0.14, h * 0.82), v(cx, h * 0.88), v(cx - w * 0.14, h * 0.82), v(cx - w * 0.16, h * 0.5)];
    shadow(g, sole, 12);
    shape(g, sole, LEATHER, ink);
    g.fillStyle(lighten(LEATHER, 15), 0.8).fillEllipse(cx - w * 0.03, cy - h * 0.1, w * 0.14, h * 0.3); // shine on the leather
    g.fillStyle(darken(LEATHER, 25)).fillEllipse(cx, h * 0.3, w * 0.14, h * 0.14); // the opening
    g.lineStyle(ink * 0.7, INK).strokeEllipse(cx, h * 0.3, w * 0.14, h * 0.14);
    // Floppy laces
    g.lineStyle(ink * 0.8, 0xf0e6d0);
    g.strokePoints([v(cx - w * 0.06, h * 0.42), v(cx + w * 0.06, h * 0.46), v(cx - w * 0.06, h * 0.52), v(cx + w * 0.06, h * 0.56)], false);
    g.strokePoints([v(cx + w * 0.06, h * 0.56), v(cx + w * 0.2, h * 0.62), v(cx + w * 0.26, h * 0.74)], false);
  },

  /** A teapot with no lid, seen from above: round body, spout and handle. */
  teapot: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    const r = w * 0.2;
    shape(g, [v(cx + r * 0.8, cy - r * 0.2), v(cx + r * 1.8, cy - r * 0.5), v(cx + r * 1.9, cy - r * 0.2), v(cx + r * 0.8, cy + r * 0.3)], TEAL, ink); // spout
    g.lineStyle(ink * 3, INK).strokeEllipse(cx - r * 1.1, cy, r * 0.9, r * 1.1); // handle (ink)
    g.lineStyle(ink * 1.6, TEAL).strokeEllipse(cx - r * 1.1, cy, r * 0.9, r * 1.1); // handle
    g.fillStyle(0x0a0618, 0.4).fillCircle(cx + 10, cy + 12, r);
    g.fillStyle(TEAL).fillCircle(cx, cy, r);
    g.fillStyle(lighten(TEAL, 18)).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 0.9, r * 0.55);
    g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
    // The open top: you can see it's empty (no tea, no lid)
    g.fillStyle(darken(TEAL, 35)).fillCircle(cx, cy, r * 0.5);
    g.lineStyle(ink * 0.7, INK).strokeCircle(cx, cy, r * 0.5);
    g.lineStyle(ink * 0.6, GOLD).strokeCircle(cx, cy, r * 0.78); // a gold band
  },

  /** A rubber duck toy, bright yellow with an orange beak. Floating along, happy as ever. */
  duck: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x0a0618, 0.4).fillEllipse(cx + 10, cy + 22, w * 0.42, h * 0.32);
    // The body (an oval) and the head (in front, near the bottom)
    g.fillStyle(GOLD).fillEllipse(cx, cy - h * 0.04, w * 0.42, h * 0.34);
    g.lineStyle(ink, INK).strokeEllipse(cx, cy - h * 0.04, w * 0.42, h * 0.34);
    shape(g, [v(cx - w * 0.17, cy - h * 0.12), v(cx - w * 0.3, cy - h * 0.2), v(cx - w * 0.2, cy - h * 0.02)], darken(GOLD, 10), ink * 0.8); // a tail flick
    g.fillStyle(GOLD).fillCircle(cx + w * 0.12, cy + h * 0.14, w * 0.13);
    g.lineStyle(ink, INK).strokeCircle(cx + w * 0.12, cy + h * 0.14, w * 0.13);
    shape(g, [v(cx + w * 0.2, cy + h * 0.2), v(cx + w * 0.32, cy + h * 0.24), v(cx + w * 0.22, cy + h * 0.28)], ORANGE, ink * 0.8); // beak
    g.fillStyle(INK).fillCircle(cx + w * 0.15, cy + h * 0.1, w * 0.02); // a little dot eye (a toy's, not a robot's ring)
    g.fillStyle(0xffffff, 0.6).fillEllipse(cx - w * 0.06, cy - h * 0.12, w * 0.14, h * 0.07);
  },

  /** A big bolt that fits nothing at all. Null tried every nut in the galaxy. */
  bolt: (g, w, h, ink) => {
    const cx = w / 2;
    const steel = 0x9a9ab0;
    const body = turn([v(cx - w * 0.06, h * 0.3), v(cx + w * 0.06, h * 0.3), v(cx + w * 0.06, h * 0.82), v(cx - w * 0.06, h * 0.82)], cx, h / 2, 0.5);
    shadow(g, body, 12);
    shape(g, body, steel, ink);
    // Thread lines across the shaft
    g.lineStyle(ink * 0.6, darken(steel, 25));
    for (let k = 0; k < 6; k++) {
      const y = h * (0.42 + k * 0.07);
      g.strokePoints(turn([v(cx - w * 0.06, y), v(cx + w * 0.06, y + h * 0.02)], cx, h / 2, 0.5), false);
    }
    // The six-sided head
    const head = turn(Array.from({ length: 6 }, (_, i) => polar(cx, h * 0.24, w * 0.13, (i * Math.PI) / 3)), cx, h / 2, 0.5);
    shape(g, head, lighten(steel, 10), ink);
  },

  /** Three toy blocks in a little heap, each with a letter-ish mark. */
  blocks: (g, w, h, ink) => {
    const s = w * 0.2;
    const spots: [number, number, number][] = [
      [w * 0.36, h * 0.58, RED],
      [w * 0.62, h * 0.6, SKY],
      [w * 0.5, h * 0.36, GOLD],
    ];
    for (const [x, y] of spots) g.fillStyle(0x0a0618, 0.4).fillRect(x - s / 2 + 10, y - s / 2 + 12, s, s);
    for (const [x, y, color] of spots) {
      box(g, x - s / 2, y - s / 2, s, s, s * 0.12, color, ink);
      g.lineStyle(ink * 0.6, lighten(color, 25)).strokeRect(x - s * 0.36, y - s * 0.36, s * 0.72, s * 0.72);
      // A chunky letter shape: an "A"-ish triangle
      g.lineStyle(ink * 0.8, INK).strokePoints([v(x - s * 0.18, y + s * 0.2), v(x, y - s * 0.22), v(x + s * 0.18, y + s * 0.2)], false);
    }
  },

  /** A squashed couch cushion with button dimples. Lost down the back of the sofa, forever. */
  cushion: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    const s = w * 0.3;
    // Puffy edges: a square with bulging sides
    const pts: Point[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = s * (1.15 - 0.15 * Math.abs(Math.cos(a * 2)));
      pts.push(polar(cx, cy, r, a + Math.PI / 4));
    }
    shadow(g, pts, 12);
    shape(g, pts, CLOTH, ink);
    g.fillStyle(lighten(CLOTH, 15), 0.7).fillEllipse(cx - s * 0.25, cy - s * 0.3, s * 0.9, s * 0.5);
    g.lineStyle(ink * 0.6, GOLD_SOFT).strokeRect(cx - s * 0.62, cy - s * 0.62, s * 1.24, s * 1.24); // piping
    for (const [dx, dy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) {
      g.fillStyle(darken(CLOTH, 25)).fillCircle(cx + dx * s, cy + dy * s, s * 0.07); // button dimples
    }
  },
};
