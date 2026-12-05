/**
 * CORAL DEEP PROPS: the little things that drift past along the edges of each
 * level (corals, shells, shipwreck bits, vents), drawn by code on a square canvas.
 *
 * Reminder: corals are orange, purple, teal and yellow. NEVER pink blobs,
 * because pink round discs mean a robot's bullet. The pearl is creamy white
 * and sits inside a big clam, so it can't be mistaken for a bullet either.
 */
import { type Drawer, type G, type Point, HAZARD_BLACK, HAZARD_YELLOW, INK, darken, lighten, seeded, shift, turnedRect, v } from '../../../../game/drawKit';
import {
  CORAL_ORANGE,
  CORAL_PURPLE,
  CORAL_TEAL,
  CORAL_YELLOW,
  FOAM,
  GLOW,
  GOLD,
  GUN,
  KELP,
  KELP_LIGHT,
  LIT,
  SAND,
  TAU,
  WOOD,
  bubble,
  lump,
  mix,
  polar,
  shape,
  star,
} from './kit';

const SHADOW = 0x06182a; // the soft shadow every prop drops on the sea floor
const CREAM = 0xf6e6c4; // sea shell and pearl white
const RUST = 0xa0582a; // the old anchor
const ROCK = 0x3a3a4a; // dark vent rock

/** A soft shadow, a little lower down than the shape that drops it. */
function shadow(g: G, pts: Point[], drop: number): void {
  g.fillStyle(SHADOW, 0.35).fillPoints(shift(pts, drop), true);
}

/** A long wavy leaf (kelp) starting at (cx, cy) and pointing in direction `a`. */
function leaf(cx: number, cy: number, a: number, length: number, width: number, wiggle: number): Point[] {
  const left: Point[] = [];
  const right: Point[] = [];
  const across = a + Math.PI / 2; // sideways from the leaf
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const middle = polar(cx, cy, length * t, a);
    const sway = Math.sin(t * Math.PI * 2 + wiggle * TAU) * width * 0.8;
    const half = width * Math.sin(t * Math.PI) + width * 0.15;
    left.push(polar(middle.x, middle.y, sway + half, across));
    right.push(polar(middle.x, middle.y, sway - half, across));
  }
  return [...left, ...right.reverse()];
}

/** A curved stroke (part of a circle), drawn as one line. */
function arc(g: G, cx: number, cy: number, r: number, from: number, to: number): void {
  g.beginPath();
  g.arc(cx, cy, r, from, to);
  g.strokePath();
}

export const CORAL_DEEP_PROPS: Record<string, Drawer> = {
  /** Brain coral: a lumpy orange dome with wiggly grooves, like a maze. */
  'brain-coral': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    const R = w * 0.3;
    const body = lump(rand, cx, cy, R, 0.9, 13);
    shadow(g, body, 14);
    shape(g, body, CORAL_ORANGE, ink);
    g.fillStyle(CORAL_YELLOW, 0.45).fillEllipse(cx - R * 0.3, cy - R * 0.35, R * 0.9, R * 0.5); // sunlit top
    // The grooves: five wiggly rows across the dome
    g.lineStyle(ink * 0.7, darken(CORAL_ORANGE, 22));
    for (let row = -2; row <= 2; row++) {
      const y = cy + row * R * 0.3;
      const half = Math.sqrt(R * R - (y - cy) * (y - cy)) * 0.72;
      const pts: Point[] = [];
      for (let i = 0; i <= 16; i++) {
        const x = -half + (half * 2 * i) / 16;
        pts.push(v(cx + x, y + Math.sin((x / R) * 9 + row) * R * 0.07));
      }
      g.strokePoints(pts, false);
    }
  },

  /** Sea fan: a flat, lacy purple fan of branches growing from one stalk. */
  'fan-coral': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const bx = w / 2;
    const by = h * 0.8;
    const fan: Point[] = [v(bx, by)];
    for (let i = 0; i <= 12; i++) fan.push(polar(bx, by, w * (0.36 + rand() * 0.05), Math.PI * (1.1 + (i * 0.8) / 12)));
    shadow(g, fan, 12);
    shape(g, fan, darken(CORAL_PURPLE, 25), ink, 0.75);
    // The branches: each one splits in two near the top
    g.lineStyle(ink * 0.8, CORAL_PURPLE);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.18 + (i * 0.64) / 6);
      const split = polar(bx, by, w * 0.18, a);
      g.lineBetween(bx, by, split.x, split.y);
      for (const turn of [-0.12, 0.12]) {
        const tip = polar(bx, by, w * 0.34, a + turn);
        g.lineBetween(split.x, split.y, tip.x, tip.y);
      }
    }
    // Thin lacy threads across the branches
    g.lineStyle(ink * 0.35, lighten(CORAL_PURPLE, 25), 0.8);
    for (const r of [0.12, 0.2, 0.28]) arc(g, bx, by, w * r, Math.PI * 1.16, Math.PI * 1.84);
    g.fillStyle(darken(CORAL_PURPLE, 30)).fillCircle(bx, by, w * 0.04); // where it holds on to the rock
  },

  /** Tube coral: a cluster of teal tubes seen from the top, glowing a little inside. */
  'tube-coral': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const tubes = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * TAU + rand() * 0.5;
      const d = i === 0 ? 0 : w * (0.14 + rand() * 0.08);
      return { x: w / 2 + Math.cos(a) * d, y: h / 2 + Math.sin(a) * d, r: w * (0.07 + rand() * 0.04) };
    });
    g.fillStyle(SHADOW, 0.35).fillCircle(w / 2, h / 2 + 14, w * 0.34);
    for (const t of tubes) {
      g.fillStyle(darken(CORAL_TEAL, 25)).fillCircle(t.x, t.y + t.r * 0.4, t.r); // the tube's side
      g.fillStyle(CORAL_TEAL).fillCircle(t.x, t.y, t.r);
      g.lineStyle(ink * 0.7, INK).strokeCircle(t.x, t.y, t.r);
      g.fillStyle(0x0a3a40).fillCircle(t.x, t.y, t.r * 0.55); // the open top
      g.fillStyle(GLOW, 0.7).fillCircle(t.x, t.y, t.r * 0.28);
    }
  },

  /** A spiral sea shell, polished SO shiny it sparkles (Null's helpers polished it twice). */
  shell: (g, w, h, ink) => {
    const cx = w * 0.48;
    const cy = h * 0.52;
    g.fillStyle(SHADOW, 0.35).fillEllipse(cx + 6, cy + 16, w * 0.6, h * 0.5);
    // The pointy end of the shell
    shape(g, [polar(cx, cy, w * 0.12, 0.2), polar(cx, cy, w * 0.38, 0.75), polar(cx, cy, w * 0.12, 1.4)], CREAM, ink);
    // The spiral: rounds that get smaller as they curl in
    for (let i = 0; i < 7; i++) {
      const p = polar(cx, cy, w * 0.13 * Math.pow(0.72, i), -2.4 + i * 1.0);
      const r = w * 0.2 * Math.pow(0.76, i);
      g.fillStyle(i % 2 ? CREAM : mix(CREAM, CORAL_ORANGE, 0.35)).fillCircle(p.x, p.y, r);
      g.lineStyle(ink * 0.7, INK).strokeCircle(p.x, p.y, r);
    }
    // Sparkles, from all that polishing
    for (const [x, y, r] of [[0.26, 0.26, 0.06], [0.74, 0.34, 0.045], [0.66, 0.78, 0.05]]) {
      shape(g, star(w * x, h * y, 4, w * r * 0.3, w * r), 0xffffff, ink * 0.4);
    }
  },

  /** A cheerful starfish resting on the sand. Scenery only: never hurt. */
  starfish: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const turn = rand() * TAU;
    const body = star(w / 2, h / 2, 5, w * 0.13, w * 0.34, turn);
    shadow(g, body, 12);
    shape(g, body, mix(CORAL_YELLOW, CORAL_ORANGE, 0.45), ink);
    // Little bumps down each arm
    for (let k = 0; k < 5; k++) {
      const a = turn + (k * TAU) / 5;
      for (const d of [0.1, 0.17, 0.24]) {
        const p = polar(w / 2, h / 2, w * d, a);
        g.fillStyle(CORAL_YELLOW).fillCircle(p.x, p.y, w * 0.018);
      }
    }
    g.fillStyle(CORAL_ORANGE).fillCircle(w / 2, h / 2, w * 0.05);
  },

  /** A clump of kelp from above: wavy green leaves with round floats near the bottom. */
  kelp: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + rand() * 0.4;
      const length = w * (0.3 + rand() * 0.12);
      const blade = leaf(cx, cy, a, length, w * 0.05, rand());
      shadow(g, blade, 10);
      shape(g, blade, i % 2 ? KELP : mix(KELP, KELP_LIGHT, 0.4), ink * 0.7);
      const float = polar(cx, cy, length * 0.28, a);
      g.fillStyle(0xc8b04a).fillCircle(float.x, float.y, w * 0.035);
      g.lineStyle(ink * 0.5, INK).strokeCircle(float.x, float.y, w * 0.035);
    }
    g.fillStyle(darken(KELP, 25)).fillCircle(cx, cy, w * 0.06); // the roots that hold it down
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.06);
  },

  /** Pebbles sorted by size into perfectly straight rows. A helper robot did it. */
  pebbles: (g, w, h, ink) => {
    const colors = [0x8a8a96, 0xa89a80, 0x6a7a88];
    for (let row = 0; row < 3; row++) {
      const y = h * (0.3 + row * 0.2);
      for (let k = 0; k < 6; k++) {
        const size = w * (0.075 - k * 0.009); // biggest on the left, smallest on the right
        const x = w * (0.18 + k * 0.13);
        g.fillStyle(SHADOW, 0.3).fillEllipse(x + 3, y + 6, size * 2, size * 1.5);
        g.fillStyle(colors[(row + k) % 3]).fillEllipse(x, y, size * 2, size * 1.5);
        g.lineStyle(ink * 0.5, INK).strokeEllipse(x, y, size * 2, size * 1.5);
      }
    }
  },

  /** The broken front half of an old wooden sailing ship, lying in the sand. */
  wreck: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    // The broken end: a jagged edge along the bottom
    const broken: Point[] = [];
    for (let k = 1; k <= 6; k++) broken.push(v(w * (0.72 - (k * 0.44) / 7), h * (0.82 + (k % 2 ? 0.06 : -0.02) + rand() * 0.03)));
    const hull = [v(w * 0.5, h * 0.08), v(w * 0.7, h * 0.25), v(w * 0.76, h * 0.55), v(w * 0.72, h * 0.82), ...broken, v(w * 0.28, h * 0.82), v(w * 0.24, h * 0.55), v(w * 0.3, h * 0.25)];
    shadow(g, hull, 14);
    shape(g, hull, WOOD, ink);
    // The deck planks
    g.fillStyle(lighten(WOOD, 10)).fillPoints(hull.map((p) => v(w * 0.5 + (p.x - w * 0.5) * 0.82, h * 0.5 + (p.y - h * 0.5) * 0.86)), true);
    g.lineStyle(ink * 0.5, darken(WOOD, 20));
    for (let k = 0; k < 5; k++) g.lineBetween(w * (0.36 + k * 0.07), h * 0.32, w * (0.36 + k * 0.07), h * 0.78);
    // The snapped-off mast
    g.fillStyle(darken(WOOD, 15)).fillCircle(w * 0.5, h * 0.45, w * 0.06);
    g.lineStyle(ink * 0.7, INK).strokeCircle(w * 0.5, h * 0.45, w * 0.06);
    g.lineStyle(ink * 0.4, darken(WOOD, 30)).strokeCircle(w * 0.5, h * 0.45, w * 0.03);
    // Seaweed draped over the side, and sand drifting over the broken end
    g.lineStyle(ink * 0.8, KELP_LIGHT, 0.9);
    g.strokePoints([v(w * 0.7, h * 0.3), v(w * 0.66, h * 0.36), v(w * 0.7, h * 0.42), v(w * 0.65, h * 0.48)], false);
    g.fillStyle(SAND, 0.85).fillEllipse(w * 0.5, h * 0.9, w * 0.56, h * 0.12);
  },

  /** An old barrel on its side, with metal hoops, half buried in sand. */
  barrel: (g, w, h, ink) => {
    const x = w * 0.2;
    const y = h * 0.34;
    const bw = w * 0.6;
    const bh = h * 0.32;
    g.fillStyle(SHADOW, 0.35).fillRoundedRect(x + 6, y + 14, bw, bh, bh * 0.4);
    g.fillStyle(WOOD).fillRoundedRect(x, y, bw, bh, bh * 0.4);
    g.lineStyle(ink * 0.5, darken(WOOD, 20));
    for (let k = 1; k < 4; k++) g.lineBetween(x + bw * 0.05, y + (bh * k) / 4, x + bw * 0.95, y + (bh * k) / 4);
    g.fillStyle(darken(GUN, 10));
    for (const along of [0.2, 0.78]) g.fillRect(x + bw * along, y, bw * 0.06, bh);
    g.lineStyle(ink, INK).strokeRoundedRect(x, y, bw, bh, bh * 0.4);
    // The round end, and sand piled up over one side
    g.fillStyle(lighten(WOOD, 12)).fillEllipse(x + bw * 0.04, y + bh / 2, bw * 0.16, bh * 0.92);
    g.lineStyle(ink * 0.7, INK).strokeEllipse(x + bw * 0.04, y + bh / 2, bw * 0.16, bh * 0.92);
    g.fillStyle(SAND).fillEllipse(w * 0.68, h * 0.68, w * 0.46, h * 0.2);
  },

  /** A closed wooden treasure chest with gold trim and a padlock. */
  chest: (g, w, h, ink) => {
    const x = w * 0.22;
    const y = h * 0.3;
    const cw = w * 0.56;
    const ch = h * 0.4;
    g.fillStyle(SHADOW, 0.35).fillRect(x + 6, y + 14, cw, ch);
    g.fillStyle(WOOD).fillRect(x, y, cw, ch);
    g.fillStyle(lighten(WOOD, 12)).fillRect(x, y, cw, ch * 0.4); // the lid
    g.lineStyle(ink * 0.5, darken(WOOD, 20)).lineBetween(x, y + ch * 0.7, x + cw, y + ch * 0.7);
    g.fillStyle(GOLD);
    for (const along of [0.08, 0.84]) g.fillRect(x + cw * along, y, cw * 0.08, ch); // gold bands
    g.fillRect(x, y + ch * 0.38, cw, ch * 0.06);
    g.lineStyle(ink, INK).strokeRect(x, y, cw, ch);
    // The padlock
    g.lineStyle(ink * 0.8, darken(GOLD, 20));
    arc(g, w / 2, y + ch * 0.46, w * 0.04, Math.PI, TAU);
    g.fillStyle(GOLD).fillRect(w / 2 - w * 0.05, y + ch * 0.46, w * 0.1, h * 0.08);
    g.lineStyle(ink * 0.6, INK).strokeRect(w / 2 - w * 0.05, y + ch * 0.46, w * 0.1, h * 0.08);
    g.fillStyle(INK).fillCircle(w / 2, y + ch * 0.46 + h * 0.035, w * 0.012);
  },

  /** A big rusty anchor with a coil of rope. */
  anchor: (g, w, h, ink) => {
    const cx = w / 2;
    // The rope coil, under the anchor
    g.lineStyle(ink * 1.2, 0xc8b088);
    for (const r of [0.1, 0.14, 0.18]) g.strokeCircle(w * 0.7, h * 0.26, w * r);
    // Shank (the long bar) and stock (the crossbar near the top), ink first, then rust on top
    for (const [width, color] of [[w * 0.08 + ink * 2, INK], [w * 0.08, RUST]] as const) {
      g.lineStyle(width, color);
      g.lineBetween(cx, h * 0.2, cx, h * 0.8);
      g.lineBetween(cx - w * 0.16, h * 0.28, cx + w * 0.16, h * 0.28);
      arc(g, cx, h * 0.56, w * 0.24, Math.PI * 0.15, Math.PI * 0.85); // the curved arms
    }
    // Pointy flukes on the ends of the arms
    for (const a of [Math.PI * 0.15, Math.PI * 0.85]) {
      const tip = polar(cx, h * 0.56, w * 0.24, a);
      shape(g, [v(tip.x - w * 0.06, tip.y + h * 0.02), v(tip.x, tip.y - h * 0.1), v(tip.x + w * 0.06, tip.y + h * 0.02)], RUST, ink * 0.7);
    }
    // The ring at the top
    g.lineStyle(w * 0.035 + ink, INK).strokeCircle(cx, h * 0.14, w * 0.06);
    g.lineStyle(w * 0.035, RUST).strokeCircle(cx, h * 0.14, w * 0.06);
  },

  /** A rocky chimney on the sea floor, bubbling, with a warm teal glow inside. */
  vent: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h * 0.55;
    const rock = lump(rand, cx, cy, w * 0.3, 0.9, 12);
    shadow(g, rock, 12);
    shape(g, rock, ROCK, ink);
    shape(g, lump(rand, cx, cy, w * 0.18, 0.9, 10), darken(ROCK, 20), ink * 0.6);
    g.fillStyle(GLOW, 0.3).fillCircle(cx, cy, w * 0.14);
    g.fillStyle(GLOW, 0.7).fillCircle(cx, cy, w * 0.08);
    g.fillStyle(FOAM).fillCircle(cx, cy, w * 0.035);
    // Bubbles floating up and away
    for (const [x, y, r] of [[0.56, 0.38, 0.05], [0.46, 0.26, 0.04], [0.58, 0.15, 0.035], [0.4, 0.08, 0.025]]) bubble(g, w * x, h * y, w * r, 0.8);
  },

  /** A piece of Null's big dredge pipe with bolted rings, lying on the floor. */
  pipe: (g, w, h, ink) => {
    const a = -0.35;
    const body = turnedRect(w / 2, h / 2, w * 0.8, h * 0.2, a);
    shadow(g, body, 12);
    shape(g, body, GUN, ink);
    const top = polar(w / 2, h / 2, h * 0.05, a - Math.PI / 2); // the lit top side of the pipe
    g.fillStyle(LIT, 0.8).fillPoints(turnedRect(top.x, top.y, w * 0.76, h * 0.05, a), true);
    // Bolted rings along the pipe
    for (const along of [-0.3, 0, 0.3]) {
      const rx = w / 2 + Math.cos(a) * w * along;
      const ry = h / 2 + Math.sin(a) * w * along;
      shape(g, turnedRect(rx, ry, w * 0.06, h * 0.26, a), darken(GUN, 12), ink * 0.7);
      for (const s of [-1, 1]) {
        const bolt = polar(rx, ry, h * 0.09 * s, a + Math.PI / 2);
        g.fillStyle(lighten(GUN, 30)).fillCircle(bolt.x, bolt.y, w * 0.012);
      }
    }
    // Yellow-and-black stripes on one end, so it reads as Null's machine
    shape(g, turnedRect(w / 2 + Math.cos(a) * w * 0.37, h / 2 + Math.sin(a) * w * 0.37, w * 0.05, h * 0.2, a), HAZARD_YELLOW, ink * 0.6);
    shape(g, turnedRect(w / 2 + Math.cos(a) * w * 0.33, h / 2 + Math.sin(a) * w * 0.33, w * 0.03, h * 0.2, a), HAZARD_BLACK, 0);
  },

  /** A round warning buoy anchored to the floor, red beacon in the middle (the game makes it blink). */
  'warning-buoy': (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(SHADOW, 0.35).fillCircle(cx + 4, cy + 12, w * 0.26);
    // The chain going off to its anchor
    g.lineStyle(ink * 0.8, 0x8a8a96);
    for (let k = 0; k < 4; k++) g.strokeEllipse(cx + w * (0.26 + k * 0.05), cy + h * (0.2 + k * 0.05), w * 0.05, h * 0.03);
    // Yellow-and-black ring around the float
    for (let k = 0; k < 12; k++) {
      g.lineStyle(ink * 1.6, k % 2 ? HAZARD_BLACK : HAZARD_YELLOW);
      arc(g, cx, cy, w * 0.21, (k / 12) * TAU, ((k + 1) / 12) * TAU);
    }
    g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.25);
    // The red beacon in its cage
    g.fillStyle(0xff3a3a).fillCircle(cx, cy, w * 0.1);
    g.fillStyle(0xffb0b0).fillCircle(cx - w * 0.03, cy - w * 0.03, w * 0.03);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.1);
    g.lineBetween(cx - w * 0.1, cy, cx + w * 0.1, cy).lineBetween(cx, cy - w * 0.1, cx, cy + w * 0.1);
  },

  /** A giant open clam holding one big glowing pearl. */
  pearl: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h * 0.54;
    g.fillStyle(0x2a1a3a).fillEllipse(cx, cy - h * 0.02, w * 0.6, h * 0.2); // the dark inside of the open clam
    // Back half of the clam (open, behind), then the front half
    for (const [y, color] of [[cy - h * 0.12, mix(CORAL_PURPLE, CREAM, 0.55)], [cy + h * 0.08, mix(CORAL_PURPLE, CREAM, 0.35)]] as const) {
      const half: Point[] = [];
      for (let i = 0; i <= 10; i++) half.push(polar(cx, y, w * 0.34, Math.PI + (i / 10) * Math.PI));
      const flipped = y > cy ? half.map((p) => v(p.x, y + (y - p.y) * 0.8)) : half;
      shadow(g, flipped, 10);
      shape(g, flipped, color, ink);
      // Ridges fanning out across the shell
      g.lineStyle(ink * 0.4, darken(color, 18));
      for (let k = 1; k < 6; k++) {
        const edge = flipped[k * 2];
        g.lineBetween(cx, y, edge.x, edge.y);
      }
    }
    // The pearl, with a soft glow and a shine
    g.fillStyle(0xfff6d8, 0.35).fillCircle(cx, cy, w * 0.16);
    g.fillStyle(CREAM).fillCircle(cx, cy, w * 0.1);
    g.lineStyle(ink * 0.7, INK).strokeCircle(cx, cy, w * 0.1);
    g.fillStyle(0xffffff).fillCircle(cx - w * 0.035, cy - w * 0.035, w * 0.03);
  },
};
