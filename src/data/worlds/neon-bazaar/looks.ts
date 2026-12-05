/**
 * NEON BAZAAR LOOKS: code-drawn placeholder art for the night-market city,
 * so every Neon Bazaar level looks like its own place before the designer's
 * art arrives.
 *
 *   Rooftop Run      → rooftops down both edges, a dark street far below
 *   Market Lanes     → striped stall awnings, paving, puddles shining with neon
 *   Midnight Madness → a big tiled plaza with giant screens and rain ripples
 *   Billboard Sky    → tower tops far below, car lights in a tiny street
 *
 * Plus every shop-robot, the four flying letters, both bosses, and the art
 * for the three new shop items.
 *
 * THE NEON RULE: pink round dots are ONLY robot bullets. So all neon here is
 * drawn as LINES (tubes, arrows, letters, outlines) in cyan, violet and a
 * little amber, and the middle of every ground is a dark street.
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge:
 * rooftops and stalls are laid out in blocks that add up to exactly one tile,
 * and wrapY() draws edge things twice. Robots face DOWN, toward the player.
 *
 * This is the one file in the world's folder that draws with Phaser, so only
 * the game loads it (through src/data/worlds/looks.ts), never the tests.
 */
import { PALETTE } from '../../palette';
import { type Drawer, type G, type Point, INK, darken, hazard, lighten, seeded, turnedRect, v, wrapY } from '../../../game/drawKit';
import { NEON_AMBER, NEON_CYAN, NEON_VIOLET, NIGHT, ROOF, STREET } from './colors';
import { NEON_BAZAAR_GROUND_LOOKS } from './groundTargetLooks';
import { NEON_BAZAAR_PART_LOOKS } from './partLooks';

// More Neon Bazaar colors
const SIDEWALK = 0x231e36; // the market's paving
const WET = 0x8fb4ff; // the pale blue of wet shine and rain ripples
const SIGN_BOX = 0x15111f; // the dark boxes neon tubes are mounted on
const STEEL = 0x9a94b8;
const WOOD = 0x8a5a32;
const CARDBOARD = 0xb08a5a;
const CLOTH = 0xece4f4; // the white stripes on awnings
const GUN = PALETTE.nullGunmetal;
const LIT = PALETTE.nullGunmetalLight;
const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// Little helpers
// ---------------------------------------------------------------------------

/** Blends two colors: t = 0 gives a, t = 1 gives b. */
function mix(a: number, b: number, t: number): number {
  const ch = (s: number) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

/** A point `r` away from (cx, cy) in direction `a`. */
const polar = (cx: number, cy: number, r: number, a: number) => v(cx + Math.cos(a) * r, cy + Math.sin(a) * r);

/** Fills a shape and gives it an ink outline. */
function shape(g: G, pts: Point[], color: number, ink: number, alpha = 1): void {
  g.fillStyle(color, alpha).fillPoints(pts, true);
  if (ink > 0) g.lineStyle(ink, INK).strokePoints(pts, true);
}

/** Null's ring eye: a dark socket with a glowing purple ring. */
function ringEye(g: G, cx: number, cy: number, r: number): void {
  g.fillStyle(INK).fillCircle(cx, cy, r);
  g.lineStyle(r * 0.38, PALETTE.nullRingEye).strokeCircle(cx, cy, r * 0.66);
}

/** A round gunmetal part with the light top-left plane that robots get. */
function litCircle(g: G, cx: number, cy: number, r: number, ink: number, color: number = GUN): void {
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(LIT, 0.8).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 1.0, r * 0.62);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
}

/** A rounded gunmetal box with a light band along its top (robot bodies). */
function litBox(g: G, x: number, y: number, bw: number, bh: number, r: number, ink: number, color: number = GUN): void {
  g.fillStyle(color).fillRoundedRect(x, y, bw, bh, r);
  g.fillStyle(LIT, 0.8).fillRect(x + r * 0.6, y + bh * 0.04, bw - r * 1.2, bh * 0.08);
  g.lineStyle(ink, INK).strokeRoundedRect(x, y, bw, bh, r);
}

/**
 * A neon tube along some points: a soft wide glow, the colored tube, then a
 * bright core. Neon in this world is ALWAYS drawn with this (lines, never dots).
 */
function neonLine(g: G, pts: Point[], color: number, width: number, closed = false): void {
  g.lineStyle(width * 3, color, 0.16).strokePoints(pts, closed);
  g.lineStyle(width, color, 1).strokePoints(pts, closed);
  g.lineStyle(Math.max(1, width * 0.35), mix(color, 0xffffff, 0.6), 1).strokePoints(pts, closed);
}

/** A random sign color: mostly cyan and violet, sometimes amber. */
function pickNeon(rand: () => number): number {
  const r = rand();
  if (r < 0.45) return NEON_CYAN;
  if (r < 0.9) return NEON_VIOLET;
  return NEON_AMBER;
}

/** Splits a tile's height into `n` blocks that add up to exactly h, so the tile wraps without a seam. */
function blocks(h: number, n: number, rand: () => number): { y: number; height: number }[] {
  const sizes = Array.from({ length: n }, () => 0.6 + rand());
  const total = sizes.reduce((sum, s) => sum + s, 0);
  let y = 0;
  return sizes.map((s) => {
    const height = (s / total) * h;
    const block = { y, height };
    y += height;
    return block;
  });
}

/** An x near the left or right edge (within `reach` of it). */
const nearEdge = (w: number, rand: () => number, reach: number) => (rand() < 0.5 ? rand() * w * reach : w - rand() * w * reach);

/** The four corners of a box, for neon outlines. */
const corners = (x: number, y: number, bw: number, bh: number) => [v(x, y), v(x + bw, y), v(x + bw, y + bh), v(x, y + bh)];

/**
 * The little pictures on signs and crates, as lines: an arrow, a lightning
 * bolt, a star, a nut, a soda cup and a fish. `s` is about half its size.
 */
function glyphPaths(kind: number, cx: number, cy: number, s: number): { pts: Point[]; closed: boolean }[] {
  const P = (x: number, y: number) => v(cx + x * s, cy + y * s);
  switch (kind % 6) {
    case 0: // arrow
      return [
        { pts: [P(-1, 0), P(0.9, 0)], closed: false },
        { pts: [P(0.3, -0.55), P(0.95, 0), P(0.3, 0.55)], closed: false },
      ];
    case 1: // lightning bolt
      return [{ pts: [P(-0.2, -1), P(0.35, -0.15), P(-0.2, 0.1), P(0.3, 1)], closed: false }];
    case 2: // star
      return [{ pts: Array.from({ length: 10 }, (_, i) => polar(cx, cy, s * (i % 2 ? 0.42 : 1), -Math.PI / 2 + (i * Math.PI) / 5)), closed: true }];
    case 3: // nut
      return [{ pts: Array.from({ length: 6 }, (_, i) => polar(cx, cy, s * 0.9, (i / 6) * TAU)), closed: true }];
    case 4: // soda cup with a straw
      return [
        { pts: [P(-0.6, -0.6), P(-0.4, 0.9), P(0.4, 0.9), P(0.6, -0.6)], closed: true },
        { pts: [P(0.1, -0.6), P(0.35, -1.1)], closed: false },
      ];
    default: // fish
      return [{ pts: [P(-1, 0), P(-0.3, -0.5), P(0.5, -0.2), P(1, -0.55), P(1, 0.55), P(0.5, 0.2), P(-0.3, 0.5)], closed: true }];
  }
}

/** A glowing neon picture (for signs). */
function glyph(g: G, kind: number, cx: number, cy: number, s: number, color: number, width: number): void {
  for (const path of glyphPaths(kind, cx, cy, s)) neonLine(g, path.pts, color, width, path.closed);
}

/** A striped awning. Its stripes run toward the `front`, which has a zig-zag fringe. */
function awning(g: G, x: number, y: number, aw: number, ah: number, color: number, ink: number, front: 'left' | 'right' | 'down'): void {
  const along = front === 'down' ? aw : ah;
  const n = Math.max(3, Math.round(along / 28));
  const step = along / n;
  const fringe = Math.min(12, step * 0.6);
  for (let k = 0; k < n; k++) {
    g.fillStyle(k % 2 ? CLOTH : color);
    if (front === 'down') g.fillRect(x + k * step, y, step, ah);
    else g.fillRect(x, y + k * step, aw, step);
  }
  g.lineStyle(ink * 0.6, INK, 0.9).strokeRect(x, y, aw, ah);
  for (let k = 0; k < n; k++) {
    g.fillStyle(k % 2 ? CLOTH : color);
    const a = k * step;
    const b = a + step;
    const m = a + step / 2;
    if (front === 'down') g.fillTriangle(x + a, y + ah, x + b, y + ah, x + m, y + ah + fringe);
    else if (front === 'right') g.fillTriangle(x + aw, y + a, x + aw, y + b, x + aw + fringe, y + m);
    else g.fillTriangle(x, y + a, x, y + b, x - fringe, y + m);
  }
}

/** A rain puddle, with neon reflections as wobbly LINES. */
function puddle(g: G, x: number, y: number, r: number, colors: number[]): void {
  g.fillStyle(0x0b0a18, 0.9).fillEllipse(x, y, r * 2, r * 1.1);
  g.lineStyle(2, WET, 0.35).strokeEllipse(x, y, r * 2, r * 1.1);
  colors.forEach((c, i) => {
    const yy = y - r * 0.25 + i * r * 0.22;
    g.lineStyle(Math.max(2, r * 0.06), c, 0.7).strokePoints([v(x - r * 0.6, yy), v(x - r * 0.2, yy - r * 0.05), v(x + r * 0.2, yy + r * 0.04), v(x + r * 0.6, yy - r * 0.02)], false);
  });
}

/** A screen: a glow on the ground, a dark panel with scan lines, and a neon frame. */
function screen(g: G, x: number, y: number, sw: number, sh: number, color: number, ink: number, rand: () => number): void {
  g.fillStyle(color, 0.1).fillRect(x - 14, y - 14, sw + 28, sh + 28);
  g.fillStyle(0x100c20).fillRect(x, y, sw, sh);
  for (let yy = y + 6; yy < y + sh - 4; yy += 8) g.lineStyle(2, color, 0.2 + rand() * 0.4).lineBetween(x + 6, yy, x + sw - 6, yy);
  neonLine(g, corners(x, y, sw, sh), color, 3, true);
  g.lineStyle(ink * 0.5, INK).strokeRect(x - 3, y - 3, sw + 6, sh + 6);
}

// ---------------------------------------------------------------------------
// Grounds (the far layer, 768 × 1152, repeats top to bottom)
// ---------------------------------------------------------------------------

/** The dark street down the middle: dim dashes and faint wet shine. Calm, so bullets stand out. */
function street(g: G, w: number, h: number, rand: () => number, from: number, to: number): void {
  g.fillStyle(STREET).fillRect(w * from, 0, w * (to - from), h);
  // Dim dashes down the middle (12 fit the tile exactly)
  for (let k = 0; k < 12; k++) g.fillStyle(0x2a2640).fillRect(w / 2 - 3, k * (h / 12) + 10, 6, h / 24);
  // Faint neon reflections on the wet road: long thin streaks
  for (let i = 0; i < 10; i++) {
    const x = w * (from + 0.04 + rand() * (to - from - 0.08));
    const y = rand() * h;
    const len = 80 + rand() * 120;
    const color = rand() < 0.5 ? NEON_CYAN : NEON_VIOLET;
    wrapY(h, y, len / 2, (yy) => g.lineStyle(3, color, 0.07).lineBetween(x, yy - len / 2, x, yy + len / 2));
  }
}

/** Rooftop Run: flat rooftops down both edges with neon trim, the dark street far below. */
function drawRooftopGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(NIGHT).fillRect(0, 0, w, h);
  street(g, w, h, rand, 0.3, 0.7);
  for (const side of [0, 1]) g.fillStyle(SIDEWALK).fillRect(side === 0 ? w * 0.27 : w * 0.7, 0, w * 0.03, h);

  // Rooftops along both edges, with dark alleys between them
  for (const side of [0, 1]) {
    for (const b of blocks(h, 7, rand)) {
      const reach = w * (0.17 + rand() * 0.1);
      const x0 = side === 0 ? 0 : w - reach;
      const y0 = b.y + 8;
      const bh = b.height - 16;
      const roof = mix(ROOF, rand() < 0.5 ? NIGHT : 0x5a5078, rand() * 0.5);
      g.fillStyle(0x07060d, 0.5).fillRect(side === 0 ? reach : x0 - 14, y0 + 8, 14, bh); // shadow on the sidewalk
      g.fillStyle(roof).fillRect(x0, y0, reach, bh);
      g.lineStyle(6, lighten(roof, 14)).strokeRect(x0 + 5, y0 + 5, reach - 10, bh - 10); // the low wall around the roof
      g.lineStyle(2, INK, 0.7).strokeRect(x0, y0, reach, bh);
      // Skylights and vent boxes
      for (let k = 0; k < 3; k++) {
        const bw = 26 + rand() * 30;
        const bx = x0 + 16 + rand() * Math.max(1, reach - bw - 32);
        const by = y0 + 16 + rand() * Math.max(1, bh - bw - 32);
        g.fillStyle(rand() < 0.5 ? darken(roof, 14) : 0x2a3550).fillRect(bx, by, bw, bw * 0.7);
        g.lineStyle(2, INK, 0.6).strokeRect(bx, by, bw, bw * 0.7);
      }
      // A neon line along the street side of most roofs
      const edgeX = side === 0 ? x0 + reach - 10 : x0 + 10;
      if (rand() < 0.75) neonLine(g, [v(edgeX, y0 + 14), v(edgeX, y0 + bh - 14)], pickNeon(rand), 4);
    }
  }
}

/** Market Lanes: paving, rows of striped stall awnings, crates, and puddles shining with neon. */
function drawLanesGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(SIDEWALK).fillRect(0, 0, w, h);
  // Paving squares (16 rows fit the tile exactly)
  const s = h / 16;
  g.lineStyle(2, darken(SIDEWALK, 8), 0.8);
  for (let k = 0; k <= 16; k++) g.lineBetween(0, k * s, w, k * s);
  for (let x = 0; x <= w; x += s) g.lineBetween(x, 0, x, h);
  street(g, w, h, rand, 0.34, 0.66);
  g.lineStyle(3, 0x3a3456).lineBetween(w * 0.34, 0, w * 0.34, h).lineBetween(w * 0.66, 0, w * 0.66, h); // the curbs

  // Stalls down both sides, with crates in the gaps
  for (const side of [0, 1]) {
    for (const b of blocks(h, 6, rand)) {
      const aw = w * (0.18 + rand() * 0.06);
      const x0 = side === 0 ? w * 0.03 : w * 0.97 - aw;
      const color = rand() < 0.5 ? NEON_VIOLET : 0x3fa8b8;
      awning(g, x0, b.y + 30, aw, b.height - 60, color, ink, side === 0 ? 'right' : 'left');
      const cs = 22 + rand() * 10;
      const cx = side === 0 ? w * 0.04 : w * 0.96 - cs;
      g.fillStyle(WOOD).fillRect(cx, b.y + 4, cs, cs);
      g.lineStyle(2, INK, 0.8).strokeRect(cx, b.y + 4, cs, cs);
    }
  }
  // Puddles near the curbs (sizes picked first, so both copies of a wrapped puddle match)
  for (let i = 0; i < 8; i++) {
    const x = rand() < 0.5 ? w * (0.3 + rand() * 0.06) : w * (0.64 + rand() * 0.06);
    const y = rand() * h;
    const r = 30 + rand() * 20;
    const colors = [pickNeon(rand), pickNeon(rand)];
    wrapY(h, y, r, (yy) => puddle(g, x, yy, r, colors));
  }
}

/** Midnight Madness: a big tiled plaza, giant screens at the edges, rain ripples, a dark wet street. */
function drawPlazaGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const tile = 0x241e3c;
  g.fillStyle(tile).fillRect(0, 0, w, h);
  // A big diamond tile pattern: it repeats every h / 12, which fits the tile height exactly
  const s = h / 12;
  g.lineStyle(3, lighten(tile, 8), 0.9);
  for (let c = -h; c < w + h; c += s) {
    g.lineBetween(c, 0, c + h, h);
    g.lineBetween(c, 0, c - h, h);
  }
  street(g, w, h, rand, 0.32, 0.68);

  // Giant screens on the plaza edges
  for (const side of [0, 1]) {
    for (const b of blocks(h, 4, rand)) {
      const sw = w * 0.17;
      const sh = b.height * 0.55;
      const x0 = side === 0 ? w * 0.04 : w * 0.96 - sw;
      screen(g, x0, b.y + (b.height - sh) / 2, sw, sh, pickNeon(rand), ink, rand);
    }
  }
  // Rain ripples: thin pale rings, very faint over the street
  for (let i = 0; i < 36; i++) {
    const x = rand() < 0.8 ? nearEdge(w, rand, 0.3) : w * (0.3 + rand() * 0.4);
    const y = rand() * h;
    const r = 6 + rand() * 14;
    const alpha = x > w * 0.3 && x < w * 0.7 ? 0.06 : 0.14;
    wrapY(h, y, r, (yy) => g.lineStyle(2, WET, alpha).strokeCircle(x, yy, r));
  }
}

/** Billboard Sky: tower tops far below along both edges, car lights in a tiny street, a violet glow. */
function drawTowersGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(0x0d0a1c).fillRect(0, 0, w, h);
  // A violet glow rising from the city far below
  for (let i = 1; i <= 6; i++) g.fillStyle(NEON_VIOLET, 0.025).fillRect(w * (0.5 - i * 0.06), 0, w * i * 0.12, h);
  // The street, tiny and far below: thin streaks of hover-car lights
  g.fillStyle(0x07060f).fillRect(w * 0.46, 0, w * 0.08, h);
  for (let i = 0; i < 26; i++) {
    const x = w * (0.465 + rand() * 0.07);
    const y = rand() * h;
    const len = 10 + rand() * 18;
    const color = rand() < 0.5 ? NEON_AMBER : NEON_CYAN;
    wrapY(h, y, len, (yy) => g.lineStyle(2, color, 0.6).lineBetween(x, yy, x, yy + len));
  }

  // Tower tops along both edges
  for (const side of [0, 1]) {
    for (const b of blocks(h, 5, rand)) {
      const tw = w * (0.18 + rand() * 0.1); // narrow enough that the middle stays dark
      const x0 = side === 0 ? w * 0.02 + rand() * 20 : w * 0.98 - tw - rand() * 20;
      const y0 = b.y + 14;
      const th = b.height - 28;
      const steel = mix(0x2a2542, 0x45405e, rand());
      g.fillStyle(0x05040a, 0.6).fillRect(x0 + 10, y0 + 12, tw, th);
      g.fillStyle(steel).fillRect(x0, y0, tw, th);
      g.lineStyle(ink * 0.5, INK, 0.8).strokeRect(x0, y0, tw, th);
      // Lit windows along the tower's edges (little squares, not dots)
      for (let yy = y0 + 10; yy < y0 + th - 14; yy += 18) {
        g.fillStyle(rand() < 0.4 ? NEON_AMBER : 0x2a2a44, 0.6).fillRect(x0 + 6, yy, 8, 10);
        g.fillStyle(rand() < 0.4 ? NEON_CYAN : 0x2a2a44, 0.6).fillRect(x0 + tw - 14, yy, 8, 10);
      }
      // On top: a helipad, warning stripes or the back of a billboard
      const pick = rand();
      const cx = x0 + tw / 2;
      const cy = y0 + th / 2;
      if (pick < 0.35) {
        const pad = Math.min(tw, th) * 0.45;
        g.lineStyle(4, 0xd8d4e8, 0.7).strokeRect(cx - pad / 2, cy - pad / 2, pad, pad);
        g.lineBetween(cx - pad * 0.22, cy - pad * 0.3, cx - pad * 0.22, cy + pad * 0.3);
        g.lineBetween(cx + pad * 0.22, cy - pad * 0.3, cx + pad * 0.22, cy + pad * 0.3);
        g.lineBetween(cx - pad * 0.22, cy, cx + pad * 0.22, cy);
      } else if (pick < 0.65) {
        hazard(g, x0 + 18, y0 + th * 0.4, tw - 36, 22);
      } else {
        g.fillStyle(darken(steel, 12)).fillRect(x0 + 20, y0 + 20, tw - 40, th * 0.25);
        g.lineStyle(2, INK, 0.6).strokeRect(x0 + 20, y0 + 20, tw - 40, th * 0.25);
      }
      // A violet glow line on the street side
      const ex = side === 0 ? x0 + tw : x0;
      neonLine(g, [v(ex, y0 + 8), v(ex, y0 + th - 8)], NEON_VIOLET, 3);
    }
  }
}

// ---------------------------------------------------------------------------
// Middle layers (see-through in the middle, hugging both edges)
// ---------------------------------------------------------------------------

/** Rooftop Run: building edges with a zig-zag neon tube and sign boxes hanging over the street. */
function drawRooftopMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const wall = w * 0.1;
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const left = (a: number, b: number) => Math.min(X(a), X(b)); // the left edge of a box from a to b
    g.fillStyle(0x05040a, 0.35).fillRect(left(0, wall + 26), 0, wall + 26, h); // shadow on the street below
    g.fillStyle(0x2a2440).fillRect(left(0, wall), 0, wall, h);
    g.fillStyle(0x3a3354).fillRect(left(0, wall - 12), 0, wall - 12, h); // the top of the wall
    g.lineStyle(2, 0x1c1830, 0.9);
    for (let k = 0; k < 24; k++) g.lineBetween(X(0), k * (h / 24), X(wall - 12), k * (h / 24));
    g.lineStyle(ink * 0.6, INK, 0.9).lineBetween(X(wall), 0, X(wall), h);

    // A zig-zag neon tube along the inside edge (16 zigs fit the tile exactly)
    const zig: Point[] = [];
    for (let k = 0; k <= 32; k++) zig.push(v(X(wall - 4 + (k % 2) * 12), k * (h / 32)));
    neonLine(g, zig, side === 0 ? NEON_VIOLET : NEON_CYAN, 4);

    // Sign boxes hanging out over the street (5 fit the tile exactly)
    for (let k = 0; k < 5; k++) {
      const y = (k + 0.5) * (h / 5) + (rand() - 0.5) * 40;
      const bw = w * 0.1;
      const bh = h * 0.06;
      const bx = left(wall + 10, wall + 10 + bw);
      g.lineStyle(4, 0x6a6488).lineBetween(X(wall - 2), y, X(wall + 12), y); // the bracket
      g.fillStyle(SIGN_BOX).fillRect(bx, y - bh / 2, bw, bh);
      g.lineStyle(ink * 0.5, INK).strokeRect(bx, y - bh / 2, bw, bh);
      glyph(g, k + side * 2, bx + bw / 2, y, bh * 0.32, pickNeon(rand), 3);
    }
  }
}

/** Billboard Sky: skyscraper tops along both edges, with ladders, antenna masts and billboard frames. */
function drawTowersMid(g: G, w: number, h: number, ink: number, color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    for (const b of blocks(h, 4, rand)) {
      const reach = w * (0.08 + rand() * 0.07);
      const y0 = b.y + 10;
      const bh = b.height - 20;
      const left = side === 0 ? 0 : w - reach;
      g.fillStyle(0x05040a, 0.35).fillRect(side === 0 ? reach : left - 20, y0 + 12, 20, bh);
      g.fillStyle(darken(color, 10)).fillRect(left, y0, reach, bh);
      g.fillStyle(lighten(color, 8)).fillRect(left + 6, y0 + 6, reach - 12, bh - 12);
      g.lineStyle(ink * 0.6, INK).strokeRect(left, y0, reach, bh);

      // A ladder up the tower
      const lx = X(reach * 0.4);
      g.lineStyle(3, STEEL).lineBetween(lx - 8, y0 + 10, lx - 8, y0 + bh - 10).lineBetween(lx + 8, y0 + 10, lx + 8, y0 + bh - 10);
      for (let yy = y0 + 18; yy < y0 + bh - 10; yy += 16) g.lineBetween(lx - 8, yy, lx + 8, yy);

      // An antenna mast poking out over the drop, with a glowing tip line
      const my = y0 + bh * (0.2 + rand() * 0.2);
      const tip = X(reach + 30 + rand() * 30);
      g.lineStyle(4, STEEL).lineBetween(X(reach - 4), my, tip, my);
      g.lineStyle(2, STEEL).lineBetween(X(reach + 6), my - 10, X(reach + 6), my + 10).lineBetween(X(reach + 16), my - 7, X(reach + 16), my + 7);
      neonLine(g, [v(tip, my - 6), v(tip, my + 6)], NEON_CYAN, 3);

      // A billboard frame sticking out over the drop
      const fw = w * 0.07;
      const fh = bh * 0.22;
      const fy = y0 + bh * (0.55 + rand() * 0.2);
      const fx = side === 0 ? reach : w - reach - fw;
      g.lineStyle(3, 0x6a6488).strokeRect(fx, fy, fw, fh);
      g.lineBetween(fx, fy, fx + fw, fy + fh).lineBetween(fx + fw, fy, fx, fy + fh);
    }
  }
}

// ---------------------------------------------------------------------------
// Props (seen from above, scattered along the edges)
// ---------------------------------------------------------------------------

/** The dark box a neon sign is mounted on, with two bolts. */
function signBox(g: G, x: number, y: number, bw: number, bh: number, ink: number): void {
  g.fillStyle(0x05040a, 0.4).fillRect(x + 12, y + 14, bw, bh);
  g.fillStyle(SIGN_BOX).fillRoundedRect(x, y, bw, bh, Math.min(bw, bh) * 0.1);
  g.lineStyle(ink, INK).strokeRoundedRect(x, y, bw, bh, Math.min(bw, bh) * 0.1);
  g.fillStyle(STEEL).fillRect(x + bw * 0.06, y + bh * 0.08, bw * 0.05, bw * 0.05).fillRect(x + bw * 0.89, y + bh * 0.08, bw * 0.05, bw * 0.05);
}

const props: Record<string, Drawer> = {
  'ac-unit': (g, w, h, ink) => {
    // A big air-conditioner box with a fan grille, dripping a little
    g.fillStyle(0x05040a, 0.4).fillRect(w * 0.24, h * 0.26, w * 0.6, h * 0.56);
    g.fillStyle(0x8a90a8).fillRect(w * 0.18, h * 0.2, w * 0.6, h * 0.56);
    g.fillStyle(0xa8aec4).fillRect(w * 0.18, h * 0.2, w * 0.6, h * 0.08);
    g.lineStyle(ink, INK).strokeRect(w * 0.18, h * 0.2, w * 0.6, h * 0.56);
    const cx = w * 0.48;
    const cy = h * 0.5;
    g.fillStyle(0x2a2e3e).fillCircle(cx, cy, w * 0.2);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * TAU;
      shape(g, [v(cx, cy), polar(cx, cy, w * 0.17, a), polar(cx, cy, w * 0.17, a + 0.6)], 0x5a6078, ink * 0.3);
    }
    g.lineStyle(ink * 0.4, 0x6a7088);
    for (const r of [0.08, 0.14]) g.strokeCircle(cx, cy, w * r);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.2);
    g.lineStyle(3, WET, 0.6).lineBetween(w * 0.7, h * 0.76, w * 0.7, h * 0.86);
  },
  'water-tank': (g, w, h, ink) => {
    // A round wooden water tank on stilts, from above, with a ladder
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x05040a, 0.4).fillCircle(cx + 14, cy + 16, w * 0.3);
    g.lineStyle(ink * 1.2, 0x5a4a3a);
    for (const [x, y] of [[0.22, 0.22], [0.78, 0.22], [0.22, 0.78], [0.78, 0.78]]) g.lineBetween(cx, cy, w * x, h * y);
    g.fillStyle(WOOD).fillCircle(cx, cy, w * 0.28);
    g.lineStyle(ink * 0.5, 0x5a3a20);
    for (const r of [0.12, 0.2]) g.strokeCircle(cx, cy, w * r);
    g.lineStyle(ink * 0.7, STEEL).strokeCircle(cx, cy, w * 0.25); // a metal hoop
    g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.28);
    g.fillStyle(0x6a5a4a).fillRect(cx - w * 0.05, cy - w * 0.05, w * 0.1, w * 0.1); // the hatch
    g.lineStyle(ink * 0.5, INK).strokeRect(cx - w * 0.05, cy - w * 0.05, w * 0.1, w * 0.1);
    g.lineStyle(ink * 0.5, 0xb0a8c8).lineBetween(w * 0.76, h * 0.42, w * 0.94, h * 0.42).lineBetween(w * 0.76, h * 0.54, w * 0.94, h * 0.54);
    for (let k = 0; k < 4; k++) g.lineBetween(w * (0.79 + k * 0.045), h * 0.42, w * (0.79 + k * 0.045), h * 0.54);
  },
  antenna: (g, w, h, ink) => {
    // A TV antenna from above: a leaning mast with crossbars, its shadow, and a cyan tip line
    const base = v(w * 0.3, h * 0.85);
    const top = v(w * 0.66, h * 0.15);
    g.lineStyle(ink * 1.2, 0x05040a, 0.4).lineBetween(base.x + 14, base.y + 10, top.x + 14, top.y + 10);
    g.lineStyle(ink * 1.1, STEEL).lineBetween(base.x, base.y, top.x, top.y);
    const len = Math.hypot(top.x - base.x, top.y - base.y);
    const px = -(top.y - base.y) / len; // sideways, across the mast
    const py = (top.x - base.x) / len;
    for (let k = 0; k < 4; k++) {
      const t = 0.35 + k * 0.15;
      const cx = base.x + (top.x - base.x) * t;
      const cy = base.y + (top.y - base.y) * t;
      const half = w * (0.2 - k * 0.035);
      g.lineStyle(ink * 0.7, STEEL).lineBetween(cx - px * half, cy - py * half, cx + px * half, cy + py * half);
    }
    neonLine(g, [v(top.x - w * 0.03, top.y + h * 0.06), v(top.x + w * 0.02, top.y - h * 0.04)], NEON_CYAN, ink * 0.6);
    litCircle(g, base.x, base.y, w * 0.05, ink * 0.6, 0x5a5470);
  },
  'sign-arrow': (g, w, h, ink) => {
    // A bent neon tube arrow on a dark box (the game makes it glow and flicker)
    signBox(g, w * 0.12, h * 0.3, w * 0.76, h * 0.4, ink);
    glyph(g, 0, w / 2, h / 2, w * 0.28, NEON_CYAN, ink * 0.9);
  },
  'sign-soda': (g, w, h, ink) => {
    // A soda bottle outline in violet tube (the game makes it glow and flicker)
    signBox(g, w * 0.26, h * 0.1, w * 0.48, h * 0.8, ink);
    const P = (x: number, y: number) => v(w * x, h * y);
    neonLine(g, [P(0.46, 0.18), P(0.54, 0.18), P(0.54, 0.32), P(0.63, 0.42), P(0.63, 0.8), P(0.37, 0.8), P(0.37, 0.42), P(0.46, 0.32)], NEON_VIOLET, ink * 0.8, true);
    neonLine(g, [P(0.4, 0.58), P(0.47, 0.54), P(0.53, 0.6), P(0.6, 0.56)], NEON_CYAN, ink * 0.6);
  },
  stall: (g, w, h, ink, _color, key) => {
    // A market stall from above: a striped awning over a counter of robot-part "fruit"
    const rand = seeded(key);
    g.fillStyle(0x05040a, 0.4).fillRect(w * 0.2, h * 0.22, w * 0.66, h * 0.62);
    g.fillStyle(WOOD).fillRect(w * 0.14, h * 0.6, w * 0.66, h * 0.18);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.14, h * 0.6, w * 0.66, h * 0.18);
    const goods = [0x8be06a, NEON_AMBER, 0x6ad8e0];
    for (let k = 0; k < 6; k++) {
      const hex = Array.from({ length: 6 }, (_, i) => polar(w * (0.2 + k * 0.1), h * (0.69 + (rand() - 0.5) * 0.04), w * 0.035, (i / 6) * TAU));
      shape(g, hex, goods[k % 3], ink * 0.4);
    }
    awning(g, w * 0.14, h * 0.14, w * 0.66, h * 0.4, NEON_VIOLET, ink, 'down');
  },
  umbrella: (g, w, h, ink) => {
    // A big square stall umbrella from above, cyan and dark blue panels, wet and shiny
    const c = v(w / 2, h / 2);
    const r = w * 0.36;
    const box = [v(c.x - r, c.y - r), v(c.x + r, c.y - r), v(c.x + r, c.y + r), v(c.x - r, c.y + r)];
    g.fillStyle(0x05040a, 0.4).fillPoints(box.map((p) => v(p.x + 14, p.y + 16)), true);
    box.forEach((p, i) => shape(g, [c, p, box[(i + 1) % 4]], i % 2 ? 0x1c2a5a : 0x3fb8c8, ink * 0.7));
    g.lineStyle(3, 0xffffff, 0.35).lineBetween(c.x - r * 0.7, c.y - r * 0.5, c.x - r * 0.2, c.y - r * 0.8);
    g.fillStyle(0xd8d4e8).fillRect(c.x - w * 0.02, c.y - w * 0.02, w * 0.04, w * 0.04); // the tip
  },
  crates: (g, w, h, ink, _color, key) => {
    // A stack of crates stamped with simple pictures (an arrow, a bolt, a fish)
    const rand = seeded(key);
    const stack: [number, number, number, number][] = [[0.16, 0.18, 0.36, 0], [0.52, 0.24, 0.3, 1], [0.3, 0.56, 0.32, 5]];
    for (const [x, y, s, stamp] of stack) {
      const bx = w * x;
      const by = h * y;
      const bs = w * s;
      g.fillStyle(0x05040a, 0.4).fillRect(bx + 10, by + 12, bs, bs);
      g.fillStyle(mix(WOOD, CARDBOARD, rand())).fillRect(bx, by, bs, bs);
      g.lineStyle(ink * 0.4, 0x5a3a20).lineBetween(bx, by + bs / 3, bx + bs, by + bs / 3).lineBetween(bx, by + (bs * 2) / 3, bx + bs, by + (bs * 2) / 3);
      g.lineStyle(ink * 0.7, INK).strokeRect(bx, by, bs, bs);
      for (const path of glyphPaths(stamp, bx + bs / 2, by + bs / 2, bs * 0.24)) g.lineStyle(ink * 0.6, 0x2a1a10, 0.8).strokePoints(path.pts, path.closed);
    }
  },
  handcart: (g, w, h, ink) => {
    // A parked handcart full of glowing jars: two wheels and long handles
    g.fillStyle(0x05040a, 0.4).fillRect(w * 0.28, h * 0.3, w * 0.5, h * 0.44);
    g.lineStyle(ink * 0.8, 0x6a4a2a).lineBetween(w * 0.3, h * 0.3, w * 0.3, h * 0.06).lineBetween(w * 0.66, h * 0.3, w * 0.66, h * 0.06);
    for (const x of [0.18, 0.78]) {
      g.fillStyle(0x2a2636).fillRoundedRect(w * x - w * 0.05, h * 0.38, w * 0.1, h * 0.24, w * 0.03);
      g.lineStyle(ink * 0.6, INK).strokeRoundedRect(w * x - w * 0.05, h * 0.38, w * 0.1, h * 0.24, w * 0.03);
    }
    g.fillStyle(WOOD).fillRect(w * 0.24, h * 0.26, w * 0.5, h * 0.46);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.24, h * 0.26, w * 0.5, h * 0.46);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const jx = w * (0.29 + c * 0.15);
        const jy = h * (0.32 + r * 0.2);
        const glow = (r + c) % 2 ? NEON_CYAN : NEON_AMBER;
        g.fillStyle(glow, 0.25).fillRect(jx - 6, jy - 6, w * 0.1 + 12, h * 0.14 + 12);
        g.fillStyle(mix(glow, 0xffffff, 0.3)).fillRoundedRect(jx, jy, w * 0.1, h * 0.14, w * 0.02);
        g.lineStyle(ink * 0.4, INK).strokeRoundedRect(jx, jy, w * 0.1, h * 0.14, w * 0.02);
      }
    }
  },
  'sign-gear': (g, w, h, ink) => {
    // A gear outline in amber tube with a violet ring inside (the game makes it glow and flicker)
    signBox(g, w * 0.14, h * 0.14, w * 0.72, h * 0.72, ink);
    const cx = w / 2;
    const cy = h / 2;
    const teeth: Point[] = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      teeth.push(polar(cx, cy, w * 0.22, a - 0.24), polar(cx, cy, w * 0.29, a - 0.14), polar(cx, cy, w * 0.29, a + 0.14), polar(cx, cy, w * 0.22, a + 0.24));
    }
    neonLine(g, teeth, NEON_AMBER, ink * 0.7, true);
    const ring = Array.from({ length: 16 }, (_, i) => polar(cx, cy, w * 0.1, (i / 16) * TAU));
    neonLine(g, ring, NEON_VIOLET, ink * 0.6, true);
  },
  puddle: (g, w, h, ink) => {
    puddle(g, w / 2, h / 2, w * 0.34, [NEON_CYAN, NEON_VIOLET, NEON_CYAN]);
    g.lineStyle(ink * 0.4, WET, 0.3).strokeEllipse(w * 0.42, h * 0.46, w * 0.18, h * 0.1); // a ripple
  },
  screen: (g, w, h, ink, _color, key) => {
    // A giant outdoor screen on legs, seen from above at an angle, showing static stripes
    const rand = seeded(key);
    g.lineStyle(ink * 0.8, STEEL).lineBetween(w * 0.28, h * 0.6, w * 0.28, h * 0.86).lineBetween(w * 0.72, h * 0.6, w * 0.72, h * 0.86);
    screen(g, w * 0.12, h * 0.2, w * 0.76, h * 0.42, rand() < 0.5 ? NEON_CYAN : NEON_VIOLET, ink, rand);
  },
  billboard: (g, w, h, ink) => {
    // A rooftop billboard from above: a lattice behind a tilted panel showing a giant price tag
    g.lineStyle(ink * 0.5, 0x6a6488);
    for (let k = 0; k < 5; k++) g.lineBetween(w * (0.18 + k * 0.16), h * 0.62, w * (0.18 + k * 0.16), h * 0.84);
    g.lineBetween(w * 0.18, h * 0.84, w * 0.82, h * 0.84);
    const panel = [v(w * 0.1, h * 0.22), v(w * 0.9, h * 0.16), v(w * 0.9, h * 0.6), v(w * 0.1, h * 0.66)];
    shape(g, panel, 0x2a2440, ink);
    const tag = [v(w * 0.3, h * 0.3), v(w * 0.62, h * 0.28), v(w * 0.74, h * 0.4), v(w * 0.62, h * 0.52), v(w * 0.3, h * 0.54)];
    neonLine(g, tag, NEON_AMBER, ink * 0.6, true);
    g.lineStyle(ink * 0.6, NEON_AMBER).strokeCircle(w * 0.62, h * 0.4, w * 0.025); // the tag's hole
  },
  dish: (g, w, h, ink) => {
    // A satellite dish on a tower top, pointing up and away
    g.fillStyle(0x4a4466).fillRect(w * 0.38, h * 0.56, w * 0.24, h * 0.24);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.38, h * 0.56, w * 0.24, h * 0.24);
    g.fillStyle(0xd8dee6).fillEllipse(w * 0.46, h * 0.44, w * 0.56, h * 0.42);
    g.fillStyle(0xb0b8c4).fillEllipse(w * 0.48, h * 0.46, w * 0.36, h * 0.26);
    g.lineStyle(ink, INK).strokeEllipse(w * 0.46, h * 0.44, w * 0.56, h * 0.42);
    g.lineStyle(ink * 0.6, STEEL).lineBetween(w * 0.48, h * 0.46, w * 0.68, h * 0.28);
    g.fillStyle(0x5a5470).fillRect(w * 0.66, h * 0.25, w * 0.06, w * 0.06);
  },
  shelf: (g, w, h, ink) => {
    // A dusty wooden shelf with old jars, a teapot and one tiny crown-shaped box
    g.fillStyle(0x05040a, 0.4).fillRect(w * 0.16, h * 0.3, w * 0.76, h * 0.44);
    g.fillStyle(WOOD).fillRect(w * 0.1, h * 0.24, w * 0.76, h * 0.44);
    g.lineStyle(ink * 0.4, 0x5a3a20).lineBetween(w * 0.1, h * 0.46, w * 0.86, h * 0.46);
    g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.1, h * 0.24, w * 0.76, h * 0.44);
    for (const [x, c] of [[0.16, 0x7ab0a0], [0.27, 0xc8a060], [0.38, 0x8a9ac8]] as const) {
      g.fillStyle(c).fillRoundedRect(w * x, h * 0.28, w * 0.08, h * 0.14, w * 0.02);
      g.lineStyle(ink * 0.4, INK).strokeRoundedRect(w * x, h * 0.28, w * 0.08, h * 0.14, w * 0.02);
    }
    g.fillStyle(0x6a8ab0).fillEllipse(w * 0.6, h * 0.36, w * 0.16, h * 0.1); // the teapot
    g.lineStyle(ink * 0.5, INK).strokeEllipse(w * 0.6, h * 0.36, w * 0.16, h * 0.1);
    g.lineStyle(ink * 0.6, 0x6a8ab0).lineBetween(w * 0.68, h * 0.35, w * 0.75, h * 0.31);
    // The crown box, on the lower shelf
    g.fillStyle(0x3a2a50).fillRect(w * 0.44, h * 0.52, w * 0.14, h * 0.1);
    g.lineStyle(ink * 0.4, INK).strokeRect(w * 0.44, h * 0.52, w * 0.14, h * 0.1);
    g.lineStyle(ink * 0.5, NEON_AMBER).strokePoints([v(w * 0.46, h * 0.6), v(w * 0.46, h * 0.54), v(w * 0.49, h * 0.57), v(w * 0.51, h * 0.53), v(w * 0.53, h * 0.57), v(w * 0.56, h * 0.54), v(w * 0.56, h * 0.6)], true);
    // Dust: little streaks
    g.lineStyle(2, 0xe8dcc0, 0.3);
    for (const [x, y] of [[0.2, 0.5], [0.32, 0.6], [0.7, 0.5], [0.78, 0.62]]) g.lineBetween(w * x, h * y, w * (x + 0.05), h * y);
  },
  cushion: (g, w, h, ink) => {
    // A round rug with a cushion and a sleeping robot cat (closed eyes, no ring eye)
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x2a6a6a).fillCircle(cx, cy, w * 0.38);
    g.lineStyle(ink * 0.8, NEON_AMBER, 0.7).strokeCircle(cx, cy, w * 0.32);
    g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.38);
    g.fillStyle(0x6a3a8a).fillRoundedRect(cx - w * 0.18, cy - w * 0.16, w * 0.36, w * 0.32, w * 0.06);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(cx - w * 0.18, cy - w * 0.16, w * 0.36, w * 0.32, w * 0.06);
    // The cat, curled up
    g.fillStyle(0x9aa0b4).fillEllipse(cx, cy + w * 0.02, w * 0.24, w * 0.16);
    g.lineStyle(ink * 0.6, INK).strokeEllipse(cx, cy + w * 0.02, w * 0.24, w * 0.16);
    g.fillStyle(0x9aa0b4).fillEllipse(cx - w * 0.1, cy - w * 0.04, w * 0.12, w * 0.1);
    g.lineStyle(ink * 0.6, INK).strokeEllipse(cx - w * 0.1, cy - w * 0.04, w * 0.12, w * 0.1);
    shape(g, [v(cx - w * 0.15, cy - w * 0.07), v(cx - w * 0.14, cy - w * 0.13), v(cx - w * 0.11, cy - w * 0.08)], 0x9aa0b4, ink * 0.4);
    shape(g, [v(cx - w * 0.09, cy - w * 0.08), v(cx - w * 0.06, cy - w * 0.13), v(cx - w * 0.05, cy - w * 0.07)], 0x9aa0b4, ink * 0.4);
    g.lineStyle(ink * 0.4, INK).lineBetween(cx - w * 0.13, cy - w * 0.04, cx - w * 0.11, cy - w * 0.04).lineBetween(cx - w * 0.09, cy - w * 0.04, cx - w * 0.07, cy - w * 0.04);
    g.lineStyle(ink * 0.5, 0x9aa0b4).strokePoints([v(cx + w * 0.11, cy + w * 0.04), v(cx + w * 0.16, cy + w * 0.08), v(cx + w * 0.12, cy + w * 0.12)], false); // the tail
  },
};

// ---------------------------------------------------------------------------
// Robots (face DOWN the screen, toward the player)
// ---------------------------------------------------------------------------

/** Price Tag: a pointed tag aiming at you, its hole is the ring eye, a % sign on it, a string tail. */
function drawTag(g: G, w: number, h: number, ink: number): void {
  g.lineStyle(ink * 0.8, 0xe8dcc0).strokePoints([v(w * 0.5, h * 0.3), v(w * 0.44, h * 0.18), v(w * 0.54, h * 0.1), v(w * 0.48, h * 0.02)], false);
  const tag = [v(w * 0.24, h * 0.24), v(w * 0.76, h * 0.24), v(w * 0.76, h * 0.66), v(w * 0.5, h * 0.92), v(w * 0.24, h * 0.66)];
  shape(g, tag, GUN, 0);
  g.fillStyle(LIT, 0.85).fillRect(w * 0.26, h * 0.26, w * 0.48, h * 0.08);
  g.lineStyle(ink, INK).strokePoints(tag, true);
  ringEye(g, w * 0.5, h * 0.38, w * 0.1);
  g.lineStyle(ink * 0.8, NEON_CYAN).lineBetween(w * 0.6, h * 0.54, w * 0.4, h * 0.78);
  g.strokeCircle(w * 0.41, h * 0.57, w * 0.045).strokeCircle(w * 0.59, h * 0.74, w * 0.045);
}

/** Rush Courier: a wedge drone with two rotor pods and a parcel on its back. Lean and fast. */
function drawCourier(g: G, w: number, h: number, ink: number): void {
  g.lineStyle(w * 0.025, NEON_CYAN, 0.6);
  for (const x of [0.38, 0.5, 0.62]) g.lineBetween(w * x, h * 0.02, w * x, h * 0.14); // speed lines
  for (const x of [0.18, 0.82]) {
    g.lineStyle(ink, GUN).lineBetween(w * 0.5, h * 0.42, w * x, h * 0.4);
    g.lineStyle(ink * 0.5, 0xd8d4e8, 0.6).strokeCircle(w * x, h * 0.4, w * 0.16); // the rotor's blur
    litCircle(g, w * x, h * 0.4, w * 0.1, ink);
  }
  const body = [v(w * 0.32, h * 0.2), v(w * 0.68, h * 0.2), v(w * 0.62, h * 0.7), v(w * 0.5, h * 0.94), v(w * 0.38, h * 0.7)];
  shape(g, body, GUN, ink);
  // The parcel, with a cyan arrow sticker and tape
  g.fillStyle(CARDBOARD).fillRect(w * 0.36, h * 0.24, w * 0.28, h * 0.26);
  g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.36, h * 0.24, w * 0.28, h * 0.26);
  g.lineStyle(ink * 0.6, 0xe8dcc0).lineBetween(w * 0.5, h * 0.24, w * 0.5, h * 0.5);
  g.lineStyle(ink * 0.6, NEON_CYAN).strokePoints([v(w * 0.4, h * 0.34), v(w * 0.45, h * 0.42), v(w * 0.4, h * 0.42)], false);
  ringEye(g, w * 0.5, h * 0.64, w * 0.08);
}

/** Cart Tank: a hover food-cart on treads, a striped awning at the back, soup pots at the front. */
function drawCart(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.1, 0.9]) {
    g.fillStyle(0x2a2636).fillRoundedRect(w * x - w * 0.08, h * 0.12, w * 0.16, h * 0.76, w * 0.04);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.08, h * 0.12, w * 0.16, h * 0.76, w * 0.04);
    g.lineStyle(ink * 0.5, 0x4a4458);
    for (let k = 0; k < 9; k++) g.lineBetween(w * x - w * 0.07, h * (0.16 + k * 0.08), w * x + w * 0.07, h * (0.16 + k * 0.08));
  }
  litBox(g, w * 0.18, h * 0.14, w * 0.64, h * 0.72, w * 0.05, ink);
  awning(g, w * 0.2, h * 0.08, w * 0.6, h * 0.2, NEON_VIOLET, ink, 'down');
  for (const x of [0.3, 0.7]) {
    g.fillStyle(0x9aa0b4).fillCircle(w * x, h * 0.76, w * 0.07);
    g.lineStyle(ink * 0.7, INK).strokeCircle(w * x, h * 0.76, w * 0.07);
    g.fillStyle(0xe8b060).fillCircle(w * x, h * 0.76, w * 0.045); // hot soup
    g.lineStyle(ink * 0.5, 0xffffff, 0.5).strokePoints([v(w * x, h * 0.72), v(w * x + 6, h * 0.66), v(w * x - 4, h * 0.6)], false); // steam
  }
  g.fillStyle(darken(GUN, 12)).fillCircle(w / 2, h * 0.5, w * 0.17); // where the turret sits
  g.lineStyle(ink * 0.7, INK).strokeCircle(w / 2, h * 0.5, w * 0.17);
}

/** Cart Tank turret: a round ladle-dome with three short barrels. Round, because it spins to aim. */
function drawCartTurret(g: G, w: number, h: number, ink: number): void {
  for (const dx of [-0.12, 0, 0.12]) {
    g.fillStyle(darken(GUN, 12)).fillRect(w * (0.5 + dx) - w * 0.035, h * 0.5, w * 0.07, h * 0.42);
    g.lineStyle(ink, INK).strokeRect(w * (0.5 + dx) - w * 0.035, h * 0.5, w * 0.07, h * 0.42);
  }
  litCircle(g, w / 2, h / 2, w * 0.3, ink, 0x8a8aa6);
  g.lineStyle(ink * 0.5, LIT).strokeCircle(w / 2, h / 2, w * 0.21);
  ringEye(g, w / 2, h / 2, w * 0.12);
}

/** Sign Spinner: a hub drone twirling a long arrow sign. It spins, so it looks right at any angle. */
function drawSpinner(g: G, w: number, h: number, ink: number): void {
  const P = (x: number, y: number) => v(w * x, h * y);
  const arrow = [P(0.05, 0.43), P(0.72, 0.43), P(0.72, 0.34), P(0.95, 0.5), P(0.72, 0.66), P(0.72, 0.57), P(0.05, 0.57)];
  shape(g, arrow, SIGN_BOX, ink);
  neonLine(g, arrow.map((p) => v(w / 2 + (p.x - w / 2) * 0.92, h / 2 + (p.y - h / 2) * 0.8)), NEON_CYAN, ink * 0.5, true);
  g.lineStyle(ink * 0.6, NEON_VIOLET);
  for (const x of [0.12, 0.2, 0.68]) g.lineBetween(w * x, h * 0.46, w * x, h * 0.54); // letters on the sign
  litCircle(g, w / 2, h / 2, w * 0.16, ink);
  ringEye(g, w / 2, h / 2, w * 0.09);
}

/** Vending Bot: a big flying vending machine, a glass front full of cans, a prize chute at the bottom. */
function drawVendor(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.1, 0.9]) {
    g.fillStyle(darken(GUN, 15)).fillRoundedRect(w * x - w * 0.05, h * 0.3, w * 0.1, h * 0.36, w * 0.03);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.05, h * 0.3, w * 0.1, h * 0.36, w * 0.03);
  }
  litBox(g, w * 0.16, h * 0.08, w * 0.68, h * 0.84, w * 0.05, ink);
  ringEye(g, w * 0.5, h * 0.18, w * 0.07);
  // The glass front: rows of cans and snacks (little boxes, not dots)
  g.fillStyle(0x0e1a2a).fillRect(w * 0.22, h * 0.28, w * 0.42, h * 0.48);
  const goods = [0x6ad8e0, NEON_AMBER, 0x8be06a, NEON_VIOLET, CLOTH];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) g.fillStyle(goods[(r * 3 + c) % 5]).fillRect(w * (0.245 + c * 0.1), h * (0.3 + r * 0.115), w * 0.06, h * 0.08);
    g.lineStyle(2, STEEL, 0.8).lineBetween(w * 0.22, h * (0.39 + r * 0.115), w * 0.64, h * (0.39 + r * 0.115));
  }
  g.fillStyle(0xffffff, 0.12).fillPoints([v(w * 0.3, h * 0.28), v(w * 0.4, h * 0.28), v(w * 0.28, h * 0.76), v(w * 0.22, h * 0.76), v(w * 0.22, h * 0.6)], true);
  g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.22, h * 0.28, w * 0.42, h * 0.48);
  neonLine(g, corners(w * 0.205, h * 0.265, w * 0.45, h * 0.51), NEON_CYAN, ink * 0.4, true);
  // Buttons and the coin slot
  g.fillStyle(0x1a1626).fillRect(w * 0.69, h * 0.3, w * 0.1, h * 0.26);
  g.lineStyle(ink * 0.5, INK).strokeRect(w * 0.69, h * 0.3, w * 0.1, h * 0.26);
  g.fillStyle(STEEL);
  for (let k = 0; k < 4; k++) g.fillRect(w * 0.71, h * (0.33 + k * 0.045), w * 0.06, h * 0.025);
  g.lineStyle(ink * 0.6, NEON_AMBER).lineBetween(w * 0.74, h * 0.52, w * 0.74, h * 0.55);
  // The prize chute at the front
  g.fillStyle(INK).fillRoundedRect(w * 0.3, h * 0.8, w * 0.4, h * 0.08, w * 0.02);
  g.lineStyle(ink * 0.6, NEON_VIOLET).strokeRoundedRect(w * 0.3, h * 0.8, w * 0.4, h * 0.08, w * 0.02);
}

/** Auctioneer: a broad robot behind a podium, megaphones on its shoulders, a bow tie and a gavel. */
function drawAuctioneer(g: G, w: number, h: number, ink: number): void {
  for (const side of [-1, 1]) {
    const X = (x: number) => w * (0.5 + side * x);
    const horn = [v(X(0.24), h * 0.26), v(X(0.46), h * 0.14), v(X(0.46), h * 0.5), v(X(0.24), h * 0.38)];
    shape(g, horn, 0xd8d4e8, ink);
    g.fillStyle(INK).fillEllipse(X(0.45), h * 0.32, w * 0.05, h * 0.3);
    g.lineStyle(ink * 0.6, 0xffffff, 0.6);
    for (const r of [0.04, 0.08]) g.lineBetween(X(0.49 + r), h * 0.2, X(0.49 + r), h * 0.44); // sound lines
  }
  litBox(g, w * 0.24, h * 0.12, w * 0.52, h * 0.58, w * 0.08, ink);
  litCircle(g, w / 2, h * 0.3, w * 0.12, ink);
  ringEye(g, w / 2, h * 0.31, w * 0.07);
  // The bow tie
  g.fillStyle(NEON_VIOLET).fillTriangle(w * 0.5, h * 0.47, w * 0.41, h * 0.42, w * 0.41, h * 0.52).fillTriangle(w * 0.5, h * 0.47, w * 0.59, h * 0.42, w * 0.59, h * 0.52);
  g.lineStyle(ink * 0.5, INK).strokeTriangle(w * 0.5, h * 0.47, w * 0.41, h * 0.42, w * 0.41, h * 0.52).strokeTriangle(w * 0.5, h * 0.47, w * 0.59, h * 0.42, w * 0.59, h * 0.52);
  // The podium in front, with a neon line along its top
  g.fillStyle(WOOD).fillRoundedRect(w * 0.18, h * 0.66, w * 0.64, h * 0.24, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.18, h * 0.66, w * 0.64, h * 0.24, w * 0.04);
  neonLine(g, [v(w * 0.22, h * 0.7), v(w * 0.78, h * 0.7)], NEON_CYAN, ink * 0.5);
  // The gavel, raised to bang
  g.lineStyle(ink * 1.2, 0x6a4a2a).lineBetween(w * 0.7, h * 0.58, w * 0.82, h * 0.42);
  shape(g, turnedRect(w * 0.84, h * 0.4, w * 0.14, w * 0.07, -0.9), 0x5a3a20, ink * 0.7);
}

/** The neon tube paths of the four secret letters, in fractions of the picture. */
function letterPaths(ch: string): { pts: [number, number][]; closed: boolean }[] {
  switch (ch) {
    case 'o':
      return [{ pts: Array.from({ length: 18 }, (_, i) => [0.5 + Math.cos((i / 18) * TAU) * 0.2, 0.5 + Math.sin((i / 18) * TAU) * 0.27] as [number, number]), closed: true }];
    case 'p':
      return [{ pts: [[0.36, 0.78], [0.36, 0.22], [0.56, 0.22], [0.65, 0.3], [0.65, 0.44], [0.56, 0.52], [0.36, 0.52]], closed: false }];
    case 'e':
      return [
        { pts: [[0.65, 0.22], [0.36, 0.22], [0.36, 0.78], [0.65, 0.78]], closed: false },
        { pts: [[0.36, 0.5], [0.6, 0.5]], closed: false },
      ];
    default: // n
      return [{ pts: [[0.34, 0.78], [0.34, 0.22], [0.66, 0.78], [0.66, 0.22]], closed: false }];
  }
}

/** A flying neon letter (the secret): a big cyan tube letter on a dark frame, with a ring eye and side jets. */
function drawLetter(g: G, w: number, h: number, ink: number, ch: string): void {
  for (const x of [0.04, 0.86]) {
    g.fillStyle(GUN).fillRoundedRect(w * x, h * 0.42, w * 0.1, h * 0.16, w * 0.02);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(w * x, h * 0.42, w * 0.1, h * 0.16, w * 0.02);
  }
  g.fillStyle(SIGN_BOX).fillRoundedRect(w * 0.14, h * 0.1, w * 0.72, h * 0.8, w * 0.08);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.14, h * 0.1, w * 0.72, h * 0.8, w * 0.08);
  g.lineStyle(ink * 0.5, 0x4a4266).strokeRoundedRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72, w * 0.06);
  for (const path of letterPaths(ch)) neonLine(g, path.pts.map(([x, y]) => v(w * x, h * y)), NEON_CYAN, ink * 1.4, path.closed);
  ringEye(g, w * 0.76, h * 0.2, w * 0.055);
}

// ---------------------------------------------------------------------------
// Bosses
// ---------------------------------------------------------------------------

/** A "9" in seven-segment style, drawn as neon lines (for the Mega Register's display). */
function nine(g: G, cx: number, cy: number, s: number, ink: number): void {
  const P = (x: number, y: number) => v(cx + x * s, cy + y * s);
  neonLine(g, [P(0.5, 0), P(-0.5, 0), P(-0.5, -1), P(0.5, -1), P(0.5, 1), P(-0.5, 1)], NEON_CYAN, ink * 0.6);
}

/**
 * Mega Register (mini-boss): a giant flying cash register. Its coin chutes
 * sit where bosses.ts aims from (x ±70, y +60 of 224) and the cash drawer
 * where the spread fires (y +90).
 */
function drawRegister(g: G, w: number, h: number, ink: number): void {
  // Coin chutes on both sides
  for (const side of [-1, 1]) {
    const x = 0.5 + side * 0.3125;
    g.fillStyle(darken(GUN, 12)).fillRoundedRect(w * (x - 0.06), h * 0.56, w * 0.12, h * 0.2, w * 0.03);
    g.lineStyle(ink, INK).strokeRoundedRect(w * (x - 0.06), h * 0.56, w * 0.12, h * 0.2, w * 0.03);
    g.fillStyle(INK).fillRoundedRect(w * (x - 0.035), h * 0.73, w * 0.07, h * 0.05, w * 0.015);
    g.lineStyle(ink * 0.6, NEON_AMBER).strokeRoundedRect(w * (x - 0.035), h * 0.73, w * 0.07, h * 0.05, w * 0.015);
  }
  // The cash drawer sliding out at the bottom: the coin cannon
  g.fillStyle(0x9aa0b4).fillRect(w * 0.3, h * 0.78, w * 0.4, h * 0.14);
  g.lineStyle(ink, INK).strokeRect(w * 0.3, h * 0.78, w * 0.4, h * 0.14);
  for (let k = 0; k < 4; k++) {
    g.fillStyle(0x3a3448).fillRect(w * (0.32 + k * 0.095), h * 0.8, w * 0.08, h * 0.1);
    g.lineStyle(ink * 0.5, NEON_AMBER).lineBetween(w * (0.335 + k * 0.095), h * 0.87, w * (0.385 + k * 0.095), h * 0.87);
  }
  // The register body and rows of chunky keys
  litBox(g, w * 0.16, h * 0.2, w * 0.68, h * 0.6, w * 0.06, ink);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      const key = r === 2 && c === 4 ? NEON_AMBER : 0xd8d4e8;
      g.fillStyle(key).fillRoundedRect(w * (0.24 + c * 0.105), h * (0.44 + r * 0.1), w * 0.08, h * 0.07, w * 0.012);
      g.lineStyle(ink * 0.5, INK).strokeRoundedRect(w * (0.24 + c * 0.105), h * (0.44 + r * 0.1), w * 0.08, h * 0.07, w * 0.012);
    }
  }
  // The number display on top, showing 999, with the ring eye in it
  g.fillStyle(0x0e0c1a).fillRoundedRect(w * 0.2, h * 0.06, w * 0.6, h * 0.24, w * 0.03);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.06, w * 0.6, h * 0.24, w * 0.03);
  for (const x of [0.3, 0.41, 0.52]) nine(g, w * x, h * 0.18, h * 0.06, ink);
  ringEye(g, w * 0.69, h * 0.18, w * 0.065);
}

type BlimpPose = 'base' | 'attack' | 'damaged';

/**
 * Ad-Bot Blimp: Null's advertising blimp. Three poses on the same canvas.
 * The side screens sit where bosses.ts aims from (x ±130, y +90 of 448)
 * and the gondola where the middle gun fires (y +150).
 */
function drawBlimp(g: G, w: number, h: number, ink: number, pose: BlimpPose): void {
  const P = (x: number, y: number) => v(w * x, h * y);
  const damaged = pose === 'damaged';
  const skin = darken(NEON_VIOLET, 35);
  const cx = w / 2;
  const cy = h * 0.42;

  // Loudspeakers swung out on arms all around it (attack pose), behind the balloon
  if (pose === 'attack') {
    for (const a of [-2.55, -0.6, 0.15, 0.95, 2.19, 2.99]) {
      const from = polar(cx, cy, w * 0.2, a);
      const to = polar(cx, cy, w * 0.42, a);
      g.lineStyle(ink * 1.4, GUN).lineBetween(from.x, from.y, to.x, to.y);
      const horn = [polar(to.x, to.y, w * 0.03, a + Math.PI / 2), polar(to.x, to.y, w * 0.03, a - Math.PI / 2), polar(to.x + Math.cos(a) * w * 0.06, to.y + Math.sin(a) * w * 0.06, w * 0.07, a - Math.PI / 2), polar(to.x + Math.cos(a) * w * 0.06, to.y + Math.sin(a) * w * 0.06, w * 0.07, a + Math.PI / 2)];
      shape(g, horn, 0xd8d4e8, ink);
      g.lineStyle(ink * 0.7, NEON_CYAN, 0.8);
      for (const r of [0.1, 0.13]) {
        g.beginPath();
        g.arc(to.x, to.y, w * r, a - 0.4, a + 0.4);
        g.strokePath();
      }
    }
  }

  // Tail fins at the top
  for (const side of [-1, 1]) shape(g, [P(0.5 + side * 0.06, 0.16), P(0.5 + side * 0.2, 0.03), P(0.5 + side * 0.2, 0.11), P(0.5 + side * 0.1, 0.24)], darken(skin, 10), ink);
  shape(g, [P(0.48, 0.2), P(0.5, 0.01), P(0.52, 0.2)], darken(skin, 10), ink);

  // The balloon (a bit saggy when damaged), with neon stripes along it
  const bw = damaged ? 0.6 : 0.66;
  g.fillStyle(skin).fillEllipse(cx, cy, w * bw, h * 0.68);
  g.fillStyle(lighten(skin, 12), 0.9).fillEllipse(cx - w * 0.07, h * 0.34, w * bw * 0.55, h * 0.36);
  g.lineStyle(ink, INK).strokeEllipse(cx, cy, w * bw, h * 0.68);
  [-0.2, 0, 0.2].forEach((dx, i) => {
    const stripe: Point[] = [];
    for (let t = 0.08; t <= 0.921; t += 0.07) {
      const across = Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.5) ** 2));
      stripe.push(v(cx + w * dx * across * (bw / 0.66), cy + (t - 0.5) * h * 0.66));
    }
    neonLine(g, stripe, i === 1 ? NEON_CYAN : NEON_VIOLET, ink * 0.6);
  });

  // The screens on both sides, showing Null's face (a ring eye under a crown)
  for (const side of [-1, 1]) {
    const x = 0.5 + side * 0.29;
    g.lineStyle(ink * 1.4, GUN).lineBetween(w * (0.5 + side * 0.18), h * 0.64, w * x, h * 0.64);
    g.fillStyle(0x100c20).fillRect(w * (x - 0.08), h * 0.58, w * 0.16, h * 0.11);
    g.lineStyle(ink, INK).strokeRect(w * (x - 0.08), h * 0.58, w * 0.16, h * 0.11);
    if (damaged && side === 1) {
      g.lineStyle(2, 0x9a9ab0, 0.7); // static and a crack
      for (let k = 0; k < 6; k++) g.lineBetween(w * (x - 0.07), h * (0.595 + k * 0.016), w * (x + 0.07), h * (0.595 + k * 0.016));
      g.lineStyle(ink * 0.6, 0xffffff).strokePoints([P(x - 0.05, 0.585), P(x - 0.01, 0.63), P(x - 0.03, 0.66), P(x + 0.04, 0.685)], false);
    } else {
      ringEye(g, w * x, h * 0.645, w * 0.025);
      g.lineStyle(ink * 0.6, NEON_AMBER).strokePoints([P(x - 0.03, 0.62), P(x - 0.03, 0.6), P(x - 0.015, 0.61), P(x, 0.595), P(x + 0.015, 0.61), P(x + 0.03, 0.6), P(x + 0.03, 0.62)], true);
    }
    neonLine(g, corners(w * (x - 0.085), h * 0.575, w * 0.17, h * 0.12), NEON_CYAN, ink * 0.4, true);
    g.fillStyle(INK).fillRect(w * (x - 0.015), h * 0.69, w * 0.03, h * 0.02); // its gun, under the screen
  }

  // The gondola underneath, with the ring eye and the middle gun
  litBox(g, w * 0.4, h * 0.74, w * 0.2, h * 0.11, w * 0.03, ink);
  ringEye(g, cx, h * 0.795, w * 0.035);
  g.fillStyle(INK).fillRect(w * 0.48, h * 0.84, w * 0.04, h * 0.03);

  if (damaged) {
    // Tape patches, wrinkles where it sags, and a puff of air hissing out
    shape(g, turnedRect(w * 0.36, h * 0.3, w * 0.12, w * 0.035, 0.7), 0xd8c08a, ink * 0.4);
    shape(g, turnedRect(w * 0.36, h * 0.3, w * 0.12, w * 0.035, -0.7), 0xd8c08a, ink * 0.4);
    shape(g, turnedRect(w * 0.6, h * 0.48, w * 0.1, w * 0.035, 0.3), 0xd8c08a, ink * 0.4);
    g.lineStyle(ink * 0.5, INK, 0.6);
    g.strokePoints([P(0.26, 0.5), P(0.3, 0.53), P(0.27, 0.57)], false);
    g.strokePoints([P(0.72, 0.36), P(0.69, 0.4), P(0.73, 0.44)], false);
    for (const [x, y, r, alpha] of [[0.76, 0.18, 0.03, 0.7], [0.81, 0.13, 0.04, 0.5], [0.87, 0.09, 0.045, 0.3]]) g.fillStyle(0xffffff, alpha).fillCircle(w * x, h * y, w * r);
  }
}

// ---------------------------------------------------------------------------
// The new shop items
// ---------------------------------------------------------------------------

/** A coil of neon tube wound around a barrel, from y0 to y1 (fractions of the picture). */
function coil(g: G, w: number, h: number, y0: number, y1: number, width: number): void {
  const pts: Point[] = [];
  for (let t = 0; t <= 1.001; t += 0.04) pts.push(v(w * (0.5 + 0.13 * Math.sin(t * TAU * 3)), h * (y0 + t * (y1 - y0))));
  neonLine(g, pts, NEON_CYAN, width);
}

/** Neon Noodle shot, pointing up: a long thin cyan tube with a white-hot core. */
function drawNoodleShot(g: G, w: number, h: number): void {
  g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
  g.fillStyle(PALETTE.playerShot).fillRoundedRect(w * 0.15, h * 0.02, w * 0.7, h * 0.96, w * 0.35);
  g.fillStyle(0xffffff).fillRoundedRect(w * 0.36, h * 0.06, w * 0.28, h * 0.88, w * 0.14);
}

/** Neon Noodle on the nose: a slim barrel wrapped in a cyan neon coil, with a violet muzzle. */
function drawNoodleMount(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(GUN).fillRoundedRect(w * 0.42, h * 0.1, w * 0.16, h * 0.74, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.42, h * 0.1, w * 0.16, h * 0.74, w * 0.05);
  coil(g, w, h, 0.18, 0.78, w * 0.05);
  g.fillStyle(NEON_VIOLET).fillRoundedRect(w * 0.43, h * 0.05, w * 0.14, h * 0.08, w * 0.03);
}

/** The Neon Noodle's shop icon: the coiled barrel on a base, glowing at the tip. */
function drawNoodleIcon(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(darken(NEON_VIOLET, 40)).fillRoundedRect(w * 0.28, h * 0.62, w * 0.44, h * 0.26, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.28, h * 0.62, w * 0.44, h * 0.26, w * 0.06);
  g.fillStyle(GUN).fillRoundedRect(w * 0.42, h * 0.14, w * 0.16, h * 0.52, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.42, h * 0.14, w * 0.16, h * 0.52, w * 0.04);
  coil(g, w, h, 0.2, 0.62, w * 0.04);
  g.fillStyle(NEON_VIOLET, 0.3).fillRoundedRect(w * 0.36, h * 0.04, w * 0.28, h * 0.14, w * 0.06);
  g.fillStyle(NEON_VIOLET).fillRoundedRect(w * 0.43, h * 0.09, w * 0.14, h * 0.07, w * 0.03);
}

/** The Umbrella shield's shop icon: a neon umbrella, cyan and violet panels, with raindrops bouncing off. */
function drawUmbrellaIcon(g: G, w: number, h: number, ink: number): void {
  const cx = w * 0.5;
  const rim = h * 0.52; // the bottom edge of the umbrella
  const rx = w * 0.38; // half its width
  const ry = h * 0.3; // how tall the dome is
  const arc = (from: number, to: number): Point[] => {
    const pts: Point[] = [];
    for (let k = 0; k <= 8; k++) {
      const a = from + ((to - from) * k) / 8;
      pts.push(v(cx + Math.cos(a) * rx, rim + Math.sin(a) * ry));
    }
    return pts;
  };
  // A soft glow behind it, like a lit-up sign
  g.fillStyle(NEON_CYAN, 0.16).fillCircle(cx, rim - h * 0.08, w * 0.44);
  // Four panels, cyan and violet in turn
  for (let i = 0; i < 4; i++) {
    const from = Math.PI + (i * Math.PI) / 4;
    g.fillStyle(i % 2 === 0 ? NEON_CYAN : NEON_VIOLET, 1).fillPoints([v(cx, rim), ...arc(from, from + Math.PI / 4)], true);
  }
  g.lineStyle(ink, INK).strokePoints([...arc(Math.PI, Math.PI * 2), v(cx - rx, rim)], true);
  // The handle: a stick with a hook at the bottom
  g.lineStyle(ink, INK).lineBetween(cx, rim, cx, h * 0.8);
  g.beginPath();
  g.arc(cx - w * 0.06, h * 0.8, w * 0.06, 0, Math.PI, false);
  g.strokePath();
  g.fillStyle(INK).fillCircle(cx, rim - ry - h * 0.02, w * 0.03); // the tip on top
  // Raindrops bouncing off each side
  for (const side of [-1, 1]) {
    const dx = cx + side * w * 0.42;
    g.fillStyle(0xbfeeff, 0.9).fillTriangle(dx, h * 0.12, dx - w * 0.025, h * 0.19, dx + w * 0.025, h * 0.19).fillCircle(dx, h * 0.19, w * 0.025);
  }
}

/** Firework Pod (Wingbot): a little drone with three striped firework rockets on its back. */
function drawFireworkPod(g: G, w: number, h: number, ink: number, color: number): void {
  for (const dx of [-0.17, 0, 0.17]) {
    const x = 0.5 + dx;
    const top = dx === 0 ? 0.12 : 0.2;
    for (let k = 0; k < 4; k++) g.fillStyle(k % 2 ? 0xffffff : PALETTE.heroPatch).fillRect(w * (x - 0.06), h * (top + k * 0.08), w * 0.12, h * 0.08);
    g.lineStyle(ink, INK).strokeRect(w * (x - 0.06), h * top, w * 0.12, h * 0.32);
    shape(g, [v(w * (x - 0.06), h * top), v(w * (x + 0.06), h * top), v(w * x, h * (top - 0.1))], NEON_AMBER, ink);
  }
  const body = [v(w * 0.5, h * 0.42), v(w * 0.7, h * 0.56), v(w * 0.9, h * 0.78), v(w * 0.5, h * 0.94), v(w * 0.1, h * 0.78), v(w * 0.3, h * 0.56)];
  shape(g, body, color, ink);
  g.fillStyle(PALETTE.playerShot).fillCircle(w * 0.5, h * 0.7, w * 0.07);
  g.lineStyle(ink * 0.6, INK).strokeCircle(w * 0.5, h * 0.7, w * 0.07);
}

/** Every Neon Bazaar picture drawn by code, by its asset key. */
export const NEON_BAZAAR_LOOKS: Record<string, Drawer> = {
  ...NEON_BAZAAR_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  'bg-neon-bazaar-far': drawRooftopGround,
  'bg-neon-bazaar-lanes-far': drawLanesGround,
  'bg-neon-bazaar-plaza-far': drawPlazaGround,
  'bg-neon-bazaar-towers-far': drawTowersGround,
  'bg-neon-bazaar-mid': drawRooftopMid,
  'bg-neon-bazaar-towers-mid': drawTowersMid,
  ...Object.fromEntries(Object.entries(props).map(([name, draw]) => [`prop-neon-bazaar-${name}`, draw])),
  'enemy-neon-bazaar-tag': drawTag,
  'enemy-neon-bazaar-courier': drawCourier,
  'enemy-neon-bazaar-cart': drawCart,
  'enemy-neon-bazaar-cart-turret': drawCartTurret,
  'enemy-neon-bazaar-spinner': drawSpinner,
  'enemy-neon-bazaar-vendor': drawVendor,
  'enemy-neon-bazaar-auctioneer': drawAuctioneer,
  ...Object.fromEntries(['o', 'p', 'e', 'n'].map((ch) => [`enemy-neon-bazaar-letter-${ch}`, ((g, w, h, ink) => drawLetter(g, w, h, ink, ch)) as Drawer])),
  'miniboss-neon-bazaar-mega-register': drawRegister,
  'boss-neon-bazaar-ad-bot-blimp': (g, w, h, ink) => drawBlimp(g, w, h, ink, 'base'),
  'boss-neon-bazaar-ad-bot-blimp-attack': (g, w, h, ink) => drawBlimp(g, w, h, ink, 'attack'),
  'boss-neon-bazaar-ad-bot-blimp-damaged': (g, w, h, ink) => drawBlimp(g, w, h, ink, 'damaged'),
  'shot-player-noodle': drawNoodleShot,
  'mount-nose-neon-noodle': drawNoodleMount,
  'icon-nose-neon-noodle': drawNoodleIcon,
  'icon-shield-umbrella': drawUmbrellaIcon,
  'wing-firework-pod': drawFireworkPod,
  // Boss parts (and the pieces bosses throw)
  ...NEON_BAZAAR_PART_LOOKS,
};
