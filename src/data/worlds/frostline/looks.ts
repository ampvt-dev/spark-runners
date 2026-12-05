/**
 * FROSTLINE LOOKS: code-drawn placeholder art for the ice moon, so every
 * Frostline level looks like its own place before the designer's art arrives.
 *
 *   Crackle Plains   → bright snow edges, long glowing canyon cracks, a calm blue lane
 *   Frozen Lake      → dark glassy ice, white cracks, snowy shores
 *   Whiteout         → grey-white snow, drifts and wind streaks
 *   The Ice Fortress → ice-brick floor, cyan coolant channels, ice walls
 *
 * Plus every Frostline robot and boss, each with its own shape so kids can
 * tell them apart at a glance (not just the standard octagon).
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge:
 * wiggles use whole numbers of repeats (wave()), and wrapY() draws edge
 * things twice. Robots face DOWN the screen, toward the player.
 *
 * This is the one file in the world's folder that draws with Phaser, so only
 * the game loads it (through src/data/worlds/looks.ts), never the tests.
 */
import { PALETTE } from '../../palette';
import {
  type Drawer,
  type G,
  type Point,
  HAZARD_BLACK,
  HAZARD_YELLOW,
  INK,
  crack,
  darken,
  hazard,
  lighten,
  mottle,
  seeded,
  shift,
  strip,
  turnedRect,
  v,
  wave,
  wrapY,
} from '../../../game/drawKit';
import { FROSTLINE_GROUND_LOOKS } from './groundTargetLooks';
import { FROSTLINE_PART_LOOKS } from './partLooks';

// Frostline colors
const SNOW = 0xe8f0fa;
const SNOW_SHADE = 0xb4c8e0;
const ICE = 0x9fd4f5; // pale blue ice
const DEEP = 0x1a2c4e; // deep blue shadow in the cracks
const FROST = 0xdff4ff; // frosty white-blue tips
const GLOW = 0x7fe8ff; // cold cyan glow
const STEEL = 0x8a98aa;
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

/** A star of `n` spikes (for sparks and icicle rings). */
function star(cx: number, cy: number, n: number, rIn: number, rOut: number, turn = 0): Point[] {
  return Array.from({ length: n * 2 }, (_, i) => polar(cx, cy, i % 2 ? rIn : rOut, turn + (i * Math.PI) / n));
}

/** Bright edges fading in steps to a darker, calmer lane in the middle (so pink bullets stand out). */
function laneGround(g: G, w: number, h: number, edge: number, lane: number, from = 0.06, to = 0.3, steps = 8): void {
  g.fillStyle(edge).fillRect(0, 0, w, h);
  for (let i = 1; i <= steps; i++) {
    const inset = w * (from + ((to - from) * i) / steps);
    g.fillStyle(mix(edge, lane, i / steps)).fillRect(inset, 0, w - inset * 2, h);
  }
}

/** An x near the left or right edge (within `reach` of it). */
const nearEdge = (w: number, rand: () => number, reach: number) => (rand() < 0.5 ? rand() * w * reach : w - rand() * w * reach);

/** A band hugging one edge whose inner side wiggles: `reach(y)` is how far in it comes. */
function edgeBand(g: G, w: number, h: number, side: number, reach: (y: number) => number, color: number, alpha = 1): Point[] {
  const X = (x: number) => (side === 0 ? x : w - x);
  const inner: Point[] = [];
  for (let y = 0; y <= h + 0.1; y += h / 96) inner.push(v(X(reach(y)), y));
  g.fillStyle(color, alpha).fillPoints([v(X(0), 0), ...inner, v(X(0), h)], true);
  return inner;
}

// ---------------------------------------------------------------------------
// Grounds (the far layer, 768 × 1152, repeats top to bottom)
// ---------------------------------------------------------------------------

/** Crackle Plains: bright snowfields at the edges, long glowing canyon cracks, a calm blue lane. */
function drawPlainsGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const lane = 0x5d7696;
  laneGround(g, w, h, SNOW, lane);

  // Soft bumps in the snow near the edges
  for (let i = 0; i < 70; i++) {
    const x = nearEdge(w, rand, 0.3);
    const y = rand() * h;
    const r = 18 + rand() * 40;
    wrapY(h, y, r, (yy) => g.fillStyle(rand() < 0.5 ? 0xffffff : SNOW_SHADE, 0.35).fillEllipse(x, yy, r * 2, r * 1.3));
  }
  // Wind ripples: little curved lines in the snow
  for (let i = 0; i < 60; i++) {
    const x = nearEdge(w, rand, 0.28);
    const y = rand() * h;
    const s = 16 + rand() * 18;
    wrapY(h, y, s, (yy) => g.lineStyle(3, SNOW_SHADE, 0.7).strokePoints([v(x - s, yy), v(x, yy - s * 0.3), v(x + s, yy)], false));
  }
  // A few faint cracks in the lane (faint, so the lane stays calm)
  for (let i = 0; i < 8; i++) crack(g, h, w * (0.35 + rand() * 0.3), rand() * h, 50 + rand() * 70, rand, darken(lane, 10), 2);

  // The big canyon cracks down both sides: a bright lip, deep blue inside, a pale glow at the bottom
  for (const side of [0, 1]) {
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    const base = side === 0 ? w * 0.15 : w * 0.85;
    const mid = (y: number) => base + wave(h, y, 24, 2, p1) + wave(h, y, 9, 7, p2);
    const half = (y: number) => 12 + wave(h, y, 5, 3, p2);
    strip(g, h, mid, (y) => half(y) + 7, 0xffffff, 0.9);
    strip(g, h, mid, half, DEEP);
    strip(g, h, mid, (y) => half(y) * 0.35, 0x8fd6ff, 0.75);
    // Small cracks branching off
    for (let i = 0; i < 7; i++) {
      const y = rand() * h;
      crack(g, h, mid(y) + (rand() - 0.5) * 20, y, 40 + rand() * 60, rand, 0x2a4068, 3);
    }
  }
}

/** Frozen Lake: dark glassy ice with white cracks and frozen bubbles, and snowy shores. */
function drawLakeGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const ice = 0x1f3358;
  g.fillStyle(ice).fillRect(0, 0, w, h);
  mottle(g, w, h, ice, rand, 40, 60);

  // Long soft shines across the ice
  for (let i = 0; i < 14; i++) {
    const x = rand() * w;
    const y = rand() * h;
    wrapY(h, y, 70, (yy) => g.lineStyle(16 + rand() * 14, 0xffffff, 0.04).lineBetween(x - 120, yy + 60, x + 120, yy - 60));
  }
  // White cracks: bright near the shores, faint in the lane
  for (let i = 0; i < 26; i++) {
    const edge = i < 18;
    const x = edge ? nearEdge(w, rand, 0.32) : w * (0.32 + rand() * 0.36);
    crack(g, h, x, rand() * h, 50 + rand() * 90, rand, edge ? 0xbfe0ff : mix(ice, 0xbfe0ff, 0.3), 2);
  }
  // Frozen bubbles, mostly away from the lane
  for (let i = 0; i < 60; i++) {
    const x = rand() < 0.8 ? nearEdge(w, rand, 0.3) : rand() * w;
    const y = rand() * h;
    const r = 3 + rand() * 6;
    wrapY(h, y, r, (yy) => g.lineStyle(2, 0xffffff, 0.3).strokeCircle(x, yy, r));
  }

  // The shores: a band of thin pale ice, then snow, with a blue shadow line
  for (const side of [0, 1]) {
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    const reach = (y: number) => w * 0.11 + wave(h, y, 16, 2, p1) + wave(h, y, 6, 6, p2);
    edgeBand(g, w, h, side, (y) => reach(y) + 34, mix(ice, ICE, 0.35));
    edgeBand(g, w, h, side, (y) => reach(y) + 6, SNOW_SHADE);
    edgeBand(g, w, h, side, reach, SNOW);
  }
}

/** Whiteout: grey-white snow, drifts, half-buried rocks and wind streaks, with a slightly darker lane. */
function drawStormGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0xd4dce6, 0x7f8ca2, 0.05, 0.32);

  // Soft drifts near the edges
  for (let i = 0; i < 16; i++) {
    const x = nearEdge(w, rand, 0.25);
    const y = rand() * h;
    const dw = 90 + rand() * 80;
    wrapY(h, y, dw, (yy) => {
      g.fillStyle(SNOW_SHADE, 0.6).fillEllipse(x + 8, yy + 10, dw, dw * 0.45);
      g.fillStyle(0xffffff, 0.75).fillEllipse(x, yy, dw, dw * 0.42);
    });
  }
  // Half-buried rocks with snowy caps
  for (let i = 0; i < 14; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const r = 12 + rand() * 18;
    wrapY(h, y, r * 1.4, (yy) => {
      g.fillStyle(0x5a6270).fillEllipse(x, yy, r * 2.4, r * 1.7);
      g.fillStyle(0xffffff, 0.9).fillEllipse(x - r * 0.25, yy - r * 0.3, r * 1.6, r * 0.9);
    });
  }
  // Wind streaks, blowing from the top-right
  for (let i = 0; i < 140; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 20 + rand() * 40;
    const inLane = x > w * 0.3 && x < w * 0.7;
    wrapY(h, y, len, (yy) => g.lineStyle(2 + rand() * 2, 0xffffff, inLane ? 0.12 : 0.4).lineBetween(x, yy, x - len, yy + len * 0.45));
  }
}

/** The Ice Fortress: big ice bricks, steel rails, and cyan coolant flowing down both sides. */
function drawFortressGround(g: G, w: number, h: number, _ink: number, color: number, key: string): void {
  const rand = seeded(key);
  const size = 96; // 8 bricks across and 12 down fit the tile exactly (12 is even, so the staggered rows line up too)
  for (let row = 0; row < h / size; row++) {
    const offset = row % 2 ? size / 2 : 0;
    for (let col = -1; col <= w / size; col++) {
      const x = col * size + offset;
      const y = row * size;
      const inLane = x + size / 2 > w * 0.3 && x + size / 2 < w * 0.7;
      const base = inLane ? darken(color, 12) : color;
      const shade = rand() < 0.5 ? lighten(base, 2 + rand() * 6) : darken(base, rand() * 6);
      g.fillStyle(darken(color, 30)).fillRect(x, y, size, size);
      g.fillStyle(shade).fillRect(x + 3, y + 3, size - 6, size - 6);
      g.fillStyle(lighten(base, 18), 0.5).fillRect(x + 3, y + 3, size - 6, 4).fillRect(x + 3, y + 3, 4, size - 6);
      if (!inLane && rand() < 0.3) g.fillStyle(0xffffff, 0.12).fillEllipse(x + size * (0.3 + rand() * 0.4), y + size * (0.3 + rand() * 0.4), 40, 22);
    }
  }

  // Steel rails along both sides of the flying lane (24 rivets fit the tile exactly)
  for (const rx of [w * 0.2, w * 0.8]) {
    g.fillStyle(0x4a5668).fillRect(rx - 9, 0, 18, h);
    g.fillStyle(lighten(STEEL, 10)).fillRect(rx - 9, 0, 4, h);
    g.fillStyle(0xc8d4e0);
    for (let y = h / 48; y < h; y += h / 24) g.fillCircle(rx, y, 3);
  }

  // Coolant channels down both sides: a dark trench, cyan coolant, a bright middle
  for (const side of [0, 1]) {
    const phase = rand() * TAU;
    const mid = (y: number) => (side === 0 ? w * 0.08 : w * 0.92) + wave(h, y, 6, 2, phase);
    const half = (y: number) => 20 + wave(h, y, 4, 5, phase);
    strip(g, h, mid, (y) => half(y) + 8, 0x0a1428);
    strip(g, h, mid, half, 0x1a8fc0);
    strip(g, h, mid, (y) => half(y) * 0.55, 0x5fe0ff);
    strip(g, h, mid, (y) => half(y) * 0.2, 0xe0ffff);
  }
}

// ---------------------------------------------------------------------------
// Middle layers (see-through, scroll faster than the ground)
// ---------------------------------------------------------------------------

/** Crackle Plains: jagged ice-canyon cliffs with snowy tops along both edges. Clear in the middle. */
function drawPlainsMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    const p3 = rand() * TAU;
    // Jagged: a smooth wiggle plus sharp little teeth (all whole repeats, so the tile wraps)
    const reach = (y: number) => w * 0.12 + wave(h, y, 18, 2, p1) + wave(h, y, 7, 9, p2) + Math.abs(wave(h, y, 10, 16, p3));
    edgeBand(g, w, h, side, (y) => reach(y) + 18, DEEP, 0.3); // the cliff's shadow on the ground
    const edge = edgeBand(g, w, h, side, reach, 0xa9c8e8); // the ice cliff face
    edgeBand(g, w, h, side, (y) => reach(y) * 0.72, SNOW); // snow on top
    g.lineStyle(ink * 0.6, INK, 0.8).strokePoints(edge, false);

    // Cracks in the snowy top, and icicles hanging off the cliff edge (12 fit the tile exactly)
    for (let i = 0; i < 10; i++) {
      const y = rand() * h;
      crack(g, h, X(reach(y) * (0.2 + rand() * 0.4)), y, 30 + rand() * 30, rand, SNOW_SHADE, 3);
    }
    for (let k = 0; k < 12; k++) {
      const y = (k + 0.5) * (h / 12);
      const x = reach(y);
      const len = 14 + ((k * 7) % 10);
      shape(g, [v(X(x - 4), y - 8), v(X(x - 4), y + 8), v(X(x + len), y)], FROST, ink * 0.4);
    }
  }
}

/** The Ice Fortress: ice walls with battlements and frozen pipes along both edges. Clear in the middle. */
function drawFortressMid(g: G, w: number, h: number, ink: number, color: number): void {
  const wall = w * 0.12;
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const left = (a: number, b: number) => Math.min(X(a), X(b)); // left edge of a box from a to b

    // Shadow on the floor, then the wall itself, with brick lines on top
    g.fillStyle(DEEP, 0.3).fillRect(left(0, wall + 34), 0, wall + 34, h);
    g.fillStyle(darken(color, 10)).fillRect(left(0, wall), 0, wall, h);
    g.fillStyle(lighten(color, 20)).fillRect(left(0, wall - 10), 0, wall - 10, h);
    g.lineStyle(2, darken(color, 18), 0.8);
    for (let y = 0; y < h; y += h / 32) g.lineBetween(X(0), y, X(wall - 10), y);

    // Battlements along the inside edge (16 fit the tile exactly)
    for (let k = 0; k < 16; k++) {
      const y = k * (h / 16);
      g.fillStyle(lighten(color, 10)).fillRect(left(wall, wall + 18), y + 10, 18, 44);
      g.lineStyle(ink * 0.5, INK, 0.8).strokeRect(left(wall, wall + 18), y + 10, 18, 44);
    }
    g.lineStyle(ink * 0.6, INK, 0.8).lineBetween(X(wall), 0, X(wall), h);

    // A frozen pipe beside the wall, with frosty joints and icicles (8 fit the tile exactly)
    const px = X(wall + 34);
    g.fillStyle(0x8aa4c0).fillRect(px - 7, 0, 14, h);
    g.fillStyle(0xffffff, 0.5).fillRect(px - 4, 0, 3, h);
    for (let k = 0; k < 8; k++) {
      const y = k * (h / 8) + 60;
      g.fillStyle(FROST).fillRect(px - 11, y, 22, 12);
      g.lineStyle(ink * 0.4, INK, 0.8).strokeRect(px - 11, y, 22, 12);
      shape(g, [v(px - 6, y + 12), v(px + 6, y + 12), v(px, y + 30)], ICE, ink * 0.3);
    }
  }
}

// ---------------------------------------------------------------------------
// Props (seen from above, scattered along the edges)
// ---------------------------------------------------------------------------

/** A lumpy round outline, the same every time for the same key. */
function lump(rand: () => number, cx: number, cy: number, r: number, squash = 0.85, n = 11): Point[] {
  return Array.from({ length: n }, (_, i) => polar(cx, cy, r * (0.85 + rand() * 0.3), (i / n) * TAU)).map((p) => v(p.x, cy + (p.y - cy) * squash));
}

const props: Record<string, Drawer> = {
  'ice-rock': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const rock = lump(rand, w / 2, h / 2, w * 0.32);
    g.fillStyle(DEEP, 0.35).fillPoints(shift(rock, 14), true); // shadow
    shape(g, rock, 0x7a8ca8, ink);
    shape(g, lump(rand, w * 0.45, h * 0.44, w * 0.2, 0.75, 9), SNOW, ink * 0.6); // snowy cap
    for (let k = 0; k < 4; k++) {
      const x = w * (0.32 + k * 0.12);
      const y = h * (0.7 + (k % 2) * 0.03);
      shape(g, [v(x - 8, y), v(x + 8, y), v(x, y + 26 + (k % 2) * 12)], ICE, ink * 0.5);
    }
  },
  crystals: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    g.fillStyle(0x9ff0ff, 0.15).fillCircle(w / 2, h * 0.48, w * 0.4);
    g.fillStyle(SNOW_SHADE).fillEllipse(w / 2 + 8, h * 0.62, w * 0.62, h * 0.34);
    g.fillStyle(SNOW).fillEllipse(w / 2, h * 0.6, w * 0.6, h * 0.32);
    g.lineStyle(ink * 0.7, INK).strokeEllipse(w / 2, h * 0.6, w * 0.6, h * 0.32);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42 + (rand() - 0.5) * 0.2;
      const len = w * (0.22 + rand() * 0.16);
      const wid = w * (0.05 + rand() * 0.03);
      const along = (d: number, s: number) => v(w / 2 + Math.cos(a) * d - Math.sin(a) * s, h * 0.6 + Math.sin(a) * d + Math.cos(a) * s);
      const pts = [along(0, wid), along(len * 0.8, wid), along(len, 0), along(len * 0.8, -wid), along(0, -wid)];
      g.fillStyle(ICE).fillPoints(pts, true);
      g.fillStyle(0xffffff, 0.75).fillPoints([along(0, wid), along(len * 0.8, wid), along(len, 0), along(0, 0)], true);
      g.lineStyle(ink * 0.7, INK).strokePoints(pts, true);
    }
  },
  wreck: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const a = -0.5;
    // A crashed scout ship: a wedge body with one wing snapped off, frozen into the snow
    const body = [polar(w / 2, h / 2, w * 0.34, a + Math.PI / 2), polar(w / 2, h / 2, w * 0.24, a - 2.4), polar(w / 2, h / 2, w * 0.24, a - 0.7)];
    const wing = turnedRect(w * 0.3, h * 0.6, w * 0.26, w * 0.08, a + 0.6);
    g.fillStyle(DEEP, 0.3).fillPoints(shift(body, 14), true);
    shape(g, wing, darken(GUN, 15), ink * 0.7);
    shape(g, body, darken(GUN, 5), ink);
    g.fillStyle(0x3a3448).fillCircle(w / 2, h / 2, w * 0.06); // its eye, switched off
    g.lineStyle(ink * 0.6, INK).strokeCircle(w / 2, h / 2, w * 0.06);
    // Snow and an ice crust over the top
    for (let k = 0; k < 5; k++) g.fillStyle(SNOW, 0.9).fillEllipse(w * (0.3 + rand() * 0.4), h * (0.3 + rand() * 0.4), w * 0.16, h * 0.08);
    g.fillStyle(ICE, 0.35).fillPoints(lump(rand, w / 2, h / 2, w * 0.36, 0.8), true);
  },
  geyser: (g, w, h, ink) => {
    const cx = w * 0.44;
    const cy = h * 0.6;
    g.fillStyle(ICE).fillEllipse(cx, cy, w * 0.5, h * 0.34);
    g.lineStyle(ink * 0.8, INK).strokeEllipse(cx, cy, w * 0.5, h * 0.34);
    g.fillStyle(0x0d1a30).fillEllipse(cx, cy, w * 0.3, h * 0.18);
    // Puffs of cold vapor drifting up and away
    for (const [x, y, r, al] of [[0.46, 0.52, 0.1, 0.8], [0.54, 0.4, 0.13, 0.65], [0.63, 0.27, 0.15, 0.5], [0.72, 0.15, 0.13, 0.35]]) {
      g.fillStyle(0xffffff, al).fillCircle(w * x, h * y, w * r);
    }
  },
  drift: (g, w, h, ink) => {
    // A wind-carved snowdrift: a fat crescent with a sharp crest line
    g.fillStyle(SNOW_SHADE).fillEllipse(w * 0.52, h * 0.56, w * 0.8, h * 0.46);
    g.fillStyle(SNOW).fillEllipse(w * 0.48, h * 0.5, w * 0.76, h * 0.4);
    g.fillStyle(0xffffff).fillEllipse(w * 0.42, h * 0.44, w * 0.5, h * 0.18);
    g.lineStyle(ink * 0.7, INK, 0.8).strokeEllipse(w * 0.48, h * 0.5, w * 0.76, h * 0.4);
    const crest: Point[] = [];
    for (let t = 0; t <= 1.001; t += 0.1) crest.push(v(w * (0.16 + t * 0.66), h * (0.52 - Math.sin(t * Math.PI) * 0.12)));
    g.lineStyle(ink * 0.6, SNOW_SHADE).strokePoints(crest, false);
  },
  hole: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    g.lineStyle(ink * 0.4, 0xdff0ff, 0.8);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU + rand() * 0.4;
      g.strokePoints([polar(cx, cy, w * 0.2, a), polar(cx, cy, w * 0.3, a + 0.1), polar(cx, cy, w * 0.42, a - 0.05)], false);
    }
    shape(g, lump(rand, cx, cy, w * 0.22, 0.9), 0xcfe6f8, ink * 0.7); // rough ice rim
    g.fillStyle(0x0a1428).fillCircle(cx, cy, w * 0.15); // dark water
    g.fillStyle(0x6c90b8, 0.6).fillEllipse(cx - w * 0.04, cy - h * 0.05, w * 0.12, h * 0.04);
  },
  floe: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    g.fillStyle(0x0d1a30).fillPoints(lump(rand, w / 2, h / 2, w * 0.4, 0.8, 9), true); // the water around it
    const floe = lump(rand, w / 2, h / 2, w * 0.32, 0.75, 8);
    shape(g, floe, 0xcfe6f8, ink);
    g.fillStyle(0xffffff, 0.7).fillEllipse(w * 0.42, h * 0.42, w * 0.3, h * 0.1);
  },
  snowbot: (g, w, h, ink) => {
    // A snowman made to look like a robot. Two dot eyes (not a ring eye), so nobody shoots it.
    g.fillStyle(DEEP, 0.25).fillEllipse(w * 0.54, h * 0.72, w * 0.5, h * 0.2);
    g.fillStyle(SNOW).fillCircle(w / 2, h * 0.62, w * 0.22);
    g.lineStyle(ink * 0.8, INK).strokeCircle(w / 2, h * 0.62, w * 0.22);
    g.fillStyle(SNOW).fillCircle(w / 2, h * 0.34, w * 0.15);
    g.lineStyle(ink * 0.8, INK).strokeCircle(w / 2, h * 0.34, w * 0.15);
    g.fillStyle(0x7a8796).fillRect(w * 0.4, h * 0.14, w * 0.2, h * 0.1); // bucket hat
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.4, h * 0.14, w * 0.2, h * 0.1);
    g.fillStyle(INK).fillCircle(w * 0.45, h * 0.32, w * 0.02).fillCircle(w * 0.55, h * 0.32, w * 0.02);
    g.fillStyle(0xff8a3a).fillTriangle(w * 0.49, h * 0.36, w * 0.51, h * 0.36, w * 0.6, h * 0.39); // carrot nose
    for (let k = 0; k < 3; k++) g.fillStyle(0x5a6270).fillCircle(w / 2, h * (0.54 + k * 0.08), w * 0.025); // bolt buttons
    g.lineStyle(ink * 0.4, 0x6a4a2a).lineBetween(w * 0.56, h * 0.16, w * 0.66, h * 0.06); // twig antenna
  },
  pylon: (g, w, h, ink) => {
    // A tall marker pylon leaning in the wind, with a frozen flag
    const base = v(w * 0.36, h * 0.78);
    const top = v(w * 0.62, h * 0.22);
    g.lineStyle(ink * 1.6, DEEP, 0.25).lineBetween(base.x + 12, base.y + 10, top.x + 12, top.y + 10); // shadow
    g.lineStyle(ink * 1.4, INK).lineBetween(base.x, base.y, top.x, top.y);
    for (let k = 0; k < 6; k++) {
      const t0 = k / 6;
      const t1 = (k + 1) / 6;
      g.lineStyle(ink * 0.9, k % 2 ? 0xffffff : 0xff8a3a);
      g.lineBetween(base.x + (top.x - base.x) * t0, base.y + (top.y - base.y) * t0, base.x + (top.x - base.x) * t1, base.y + (top.y - base.y) * t1);
    }
    shape(g, [top, v(top.x + w * 0.24, top.y + h * 0.06), v(top.x + w * 0.04, top.y + h * 0.15)], 0xff8a3a, ink * 0.6);
    g.lineStyle(ink * 0.4, 0xffffff, 0.9).lineBetween(top.x + w * 0.04, top.y + h * 0.15, top.x + w * 0.24, top.y + h * 0.06); // frost on the flag
    g.fillStyle(0x5a6270).fillCircle(base.x, base.y, w * 0.05);
    g.lineStyle(ink * 0.6, INK).strokeCircle(base.x, base.y, w * 0.05);
  },
  sled: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    // Runners, a wooden deck, a tarp over crates, and snow on top
    g.fillStyle(0xc8d4e0).fillRoundedRect(w * 0.24, h * 0.12, w * 0.05, h * 0.76, w * 0.025).fillRoundedRect(w * 0.71, h * 0.12, w * 0.05, h * 0.76, w * 0.025);
    g.fillStyle(0x8a5a32).fillRect(w * 0.28, h * 0.2, w * 0.44, h * 0.6);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.28, h * 0.2, w * 0.44, h * 0.6);
    g.fillStyle(0x3a7a78).fillRoundedRect(w * 0.31, h * 0.26, w * 0.38, h * 0.48, 16);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(w * 0.31, h * 0.26, w * 0.38, h * 0.48, 16);
    g.lineStyle(ink * 0.4, 0xd8c08a).lineBetween(w * 0.31, h * 0.4, w * 0.69, h * 0.4).lineBetween(w * 0.31, h * 0.6, w * 0.69, h * 0.6);
    for (let k = 0; k < 4; k++) g.fillStyle(SNOW, 0.95).fillEllipse(w * (0.38 + rand() * 0.24), h * (0.3 + rand() * 0.4), w * 0.14, h * 0.07);
  },
  pillar: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    const hex = (r: number) => Array.from({ length: 6 }, (_, i) => polar(cx, cy, r, (i / 6) * TAU + Math.PI / 6));
    g.fillStyle(DEEP, 0.35).fillPoints(shift(hex(w * 0.36), 16), true);
    shape(g, hex(w * 0.36), 0x9fc4e8, ink);
    g.fillStyle(0xd8ecff).fillPoints(hex(w * 0.27), true);
    litCircle(g, cx, cy, w * 0.16, ink * 0.8, 0x5a6a80);
    g.fillStyle(0xc8d4e0);
    for (let k = 0; k < 6; k++) g.fillCircle(cx + Math.cos((k / 6) * TAU) * w * 0.12, cy + Math.sin((k / 6) * TAU) * w * 0.12, w * 0.015);
  },
  cannon: (g, w, h, ink) => {
    // A frost cannon frozen shut, aimed out into space (sideways, so it doesn't look like a robot)
    g.fillStyle(0x6a7a90).fillRect(w * 0.08, h * 0.44, w * 0.46, h * 0.12);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.08, h * 0.44, w * 0.46, h * 0.12);
    g.fillStyle(FROST).fillRect(w * 0.06, h * 0.42, w * 0.07, h * 0.16);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.06, h * 0.42, w * 0.07, h * 0.16);
    for (let k = 0; k < 4; k++) shape(g, [v(w * (0.16 + k * 0.09), h * 0.56), v(w * (0.2 + k * 0.09), h * 0.56), v(w * (0.18 + k * 0.09), h * (0.64 + (k % 2) * 0.04))], ICE, ink * 0.4);
    litCircle(g, w * 0.62, h / 2, w * 0.2, ink, 0x6a7a90);
    g.fillStyle(ICE, 0.5).fillEllipse(w * 0.6, h * 0.42, w * 0.22, h * 0.1); // ice crust
  },
  vent: (g, w, h, ink) => {
    g.fillStyle(0x3a4658).fillRoundedRect(w * 0.2, h * 0.24, w * 0.6, h * 0.52, 18);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.24, w * 0.6, h * 0.52, 18);
    g.fillStyle(0x0a1428).fillRect(w * 0.27, h * 0.31, w * 0.46, h * 0.38);
    g.fillStyle(STEEL);
    for (let k = 0; k < 6; k++) g.fillRect(w * 0.27, h * (0.33 + k * 0.06), w * 0.46, h * 0.025);
    for (const [x, y, r, al] of [[0.5, 0.42, 0.14, 0.35], [0.36, 0.3, 0.1, 0.3], [0.64, 0.26, 0.12, 0.25], [0.5, 0.16, 0.12, 0.2]]) {
      g.fillStyle(GLOW, al).fillCircle(w * x, h * y, w * r);
    }
  },
  warning: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x9fc4e8).fillCircle(cx, cy, w * 0.22);
    // A yellow-and-black ring around the icy post
    for (let k = 0; k < 12; k++) {
      g.lineStyle(ink * 1.4, k % 2 ? HAZARD_BLACK : HAZARD_YELLOW);
      g.beginPath();
      g.arc(cx, cy, w * 0.2, (k / 12) * TAU, ((k + 1) / 12) * TAU);
      g.strokePath();
    }
    // The red beacon in its little cage (the game makes it blink)
    g.fillStyle(0xff3a3a).fillCircle(cx, cy, w * 0.1);
    g.fillStyle(0xffb0b0).fillCircle(cx - w * 0.03, cy - w * 0.03, w * 0.03);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.1);
    g.lineBetween(cx - w * 0.1, cy, cx + w * 0.1, cy).lineBetween(cx, cy - w * 0.1, cx, cy + w * 0.1);
  },
};

// ---------------------------------------------------------------------------
// Robots (face DOWN the screen, toward the player)
// ---------------------------------------------------------------------------

/** Flurry: a six-armed snowflake drone with frosty tips. One arm points right at you. */
function drawFlurry(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const R = w * 0.42;
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 + Math.PI / 6;
    shape(g, turnedRect(cx + Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5, R, w * 0.1, a), GUN, ink);
    for (const s of [-1, 1]) {
      const from = polar(cx, cy, R * 0.62, a);
      const to = polar(from.x, from.y, R * 0.28, a + s * 0.8);
      g.lineStyle(w * 0.045, FROST).lineBetween(from.x, from.y, to.x, to.y);
    }
    const tip = polar(cx, cy, R, a);
    shape(g, star(tip.x, tip.y, 2, w * 0.04, w * 0.08, a), FROST, ink * 0.8);
  }
  const hex = Array.from({ length: 6 }, (_, i) => polar(cx, cy, w * 0.22, (i / 6) * TAU));
  shape(g, hex, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([hex[3], hex[4], hex[5], v(cx, cy)], true);
  g.lineStyle(ink, INK).strokePoints(hex, true);
  ringEye(g, cx, cy, w * 0.13);
}

/** Skater: a pointy wedge on two long ice-skate blades. Lean and fast. */
function drawSkater(g: G, w: number, h: number, ink: number): void {
  // Speed lines behind it
  g.lineStyle(w * 0.025, FROST, 0.7);
  for (const x of [0.36, 0.5, 0.64]) g.lineBetween(w * x, h * 0.02, w * x, h * 0.13);
  // The blades, curling up at the front (the bottom)
  for (const x of [0.22, 0.78]) {
    g.fillStyle(0xd8e6f2).fillRoundedRect(w * x - w * 0.04, h * 0.1, w * 0.08, h * 0.76, w * 0.04);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.04, h * 0.1, w * 0.08, h * 0.76, w * 0.04);
    g.lineStyle(ink, INK).strokeCircle(w * x, h * 0.88, w * 0.05);
    g.fillStyle(darken(GUN, 10)).fillRect(w * x - w * 0.03, h * 0.38, w * 0.06, h * 0.16); // strut
  }
  const body = [v(w * 0.5, h * 0.92), v(w * 0.16, h * 0.34), v(w * 0.5, h * 0.14), v(w * 0.84, h * 0.34)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([body[1], body[2], v(w * 0.5, h * 0.44)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  ringEye(g, w * 0.5, h * 0.5, w * 0.12);
}

/** Snowplow: a tank with treads and a big V-shaped plow blade. (Its turret is a separate picture.) */
function drawPlow(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.12, 0.7]) {
    g.fillStyle(0x2b2530).fillRoundedRect(w * x, h * 0.12, w * 0.18, h * 0.66, w * 0.04);
    g.fillStyle(0x4a4252);
    for (let y = h * 0.15; y < h * 0.75; y += h * 0.06) g.fillRect(w * x + 4, y, w * 0.18 - 8, h * 0.025);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x, h * 0.12, w * 0.18, h * 0.66, w * 0.04);
  }
  g.fillStyle(GUN).fillRoundedRect(w * 0.26, h * 0.14, w * 0.48, h * 0.62, w * 0.06);
  g.fillStyle(LIT, 0.85).fillRect(w * 0.29, h * 0.17, w * 0.42, h * 0.08);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.26, h * 0.14, w * 0.48, h * 0.62, w * 0.06);
  g.fillStyle(darken(GUN, 20)).fillCircle(w / 2, h * 0.45, w * 0.15); // where the turret sits
  g.lineStyle(ink * 0.7, INK).strokeCircle(w / 2, h * 0.45, w * 0.15);
  ringEye(g, w / 2, h * 0.67, w * 0.06);
  // The plow blade, with snow piled in front of it
  const blade = [v(w * 0.06, h * 0.74), v(w * 0.5, h * 0.86), v(w * 0.94, h * 0.74), v(w * 0.94, h * 0.82), v(w * 0.5, h * 0.94), v(w * 0.06, h * 0.82)];
  shape(g, blade, 0xf2a83a, 0);
  g.lineStyle(ink * 0.6, HAZARD_BLACK);
  for (let k = 1; k < 8; k++) {
    const x = w * (0.06 + k * 0.11);
    const y = h * (0.74 + (1 - Math.abs(x / w - 0.5) / 0.44) * 0.12);
    g.lineBetween(x - w * 0.02, y + h * 0.075, x + w * 0.02, y + h * 0.005);
  }
  g.lineStyle(ink, INK).strokePoints(blade, true);
  for (const x of [0.16, 0.34, 0.66, 0.84]) g.fillStyle(0xffffff, 0.9).fillCircle(w * x, h * (0.9 + Math.abs(x - 0.5) * -0.1), w * 0.05);
}

/** Snowplow turret: a round dome with a twin barrel. The code spins it to aim, so it's round. */
function drawPlowTurret(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.4, 0.54]) {
    g.fillStyle(darken(GUN, 15)).fillRect(w * x, h * 0.5, w * 0.07, h * 0.42);
    g.lineStyle(ink, INK).strokeRect(w * x, h * 0.5, w * 0.07, h * 0.42);
    g.fillStyle(FROST).fillRect(w * x, h * 0.86, w * 0.07, h * 0.06);
  }
  litCircle(g, w / 2, h / 2, w * 0.3, ink);
  ringEye(g, w / 2, h / 2, w * 0.13);
}

/** Icebreaker: a heavy hover robot with a huge drill prow pointing down, and frosted armor. */
function drawIcebreaker(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.15, 0.85]) {
    g.fillStyle(0x2e2a3a).fillCircle(w * x, h * 0.4, w * 0.1);
    g.fillStyle(GLOW, 0.5).fillCircle(w * x, h * 0.4, w * 0.065);
    g.fillStyle(0xe0ffff).fillCircle(w * x, h * 0.4, w * 0.03);
    g.lineStyle(ink, INK).strokeCircle(w * x, h * 0.4, w * 0.1);
  }
  // The drill prow: a cone with spiral grooves
  const prow = [v(w * 0.26, h * 0.58), v(w * 0.74, h * 0.58), v(w * 0.5, h * 0.97)];
  shape(g, prow, 0xa8c4dc, 0);
  g.lineStyle(ink * 0.7, 0x5a7090);
  for (let k = 0; k < 5; k++) {
    const t = k / 5;
    const y0 = h * (0.58 + t * 0.39);
    const half = w * 0.24 * (1 - t);
    g.lineBetween(w * 0.5 - half, y0, w * 0.5 + half * 0.6, y0 + h * 0.06);
  }
  g.lineStyle(ink, INK).strokePoints(prow, true);
  // The armored body, frost on its top edge
  const body = [v(w * 0.3, h * 0.1), v(w * 0.7, h * 0.1), v(w * 0.86, h * 0.36), v(w * 0.76, h * 0.64), v(w * 0.24, h * 0.64), v(w * 0.14, h * 0.36)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([body[0], body[1], v(w * 0.5, h * 0.3), body[5]], true);
  g.fillStyle(FROST, 0.95).fillPoints([v(w * 0.3, h * 0.1), v(w * 0.7, h * 0.1), v(w * 0.64, h * 0.17), v(w * 0.56, h * 0.13), v(w * 0.46, h * 0.18), v(w * 0.36, h * 0.13)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  ringEye(g, w / 2, h * 0.4, w * 0.1);
}

/** Frost Mine: a round mine with icicle spikes all around. It spins, so it looks right at any angle. */
function drawMine(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const R = w * 0.29;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU;
    shape(g, [polar(cx, cy, R * 0.85, a - 0.2), polar(cx, cy, R * 1.55, a), polar(cx, cy, R * 0.85, a + 0.2)], 0xbfe6ff, ink * 0.8);
  }
  litCircle(g, cx, cy, R, ink);
  g.lineStyle(ink * 0.6, lighten(GUN, 25)).strokeCircle(cx, cy, R * 0.72);
  ringEye(g, cx, cy, R * 0.42);
}

/** Signal Jammer (the secret): a squat radio tower with a red light. Never shoots, but it's a robot: ring eye! */
function drawJammer(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(0xcfe0f2).fillRoundedRect(w * 0.1, h * 0.14, w * 0.8, h * 0.72, w * 0.08); // ice base
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, h * 0.14, w * 0.8, h * 0.72, w * 0.08);
  hazard(g, w * 0.16, h * 0.7, w * 0.68, h * 0.1);
  g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.16, h * 0.7, w * 0.68, h * 0.1);
  // The mast seen from above: a square lattice with cross braces
  g.lineStyle(ink * 0.8, STEEL).strokeRect(w * 0.26, h * 0.2, w * 0.48, h * 0.46);
  g.lineBetween(w * 0.26, h * 0.2, w * 0.74, h * 0.66).lineBetween(w * 0.74, h * 0.2, w * 0.26, h * 0.66);
  // A dish, pointing up and away
  g.fillStyle(0xd8dee6).fillEllipse(w * 0.76, h * 0.28, w * 0.24, h * 0.15);
  g.lineStyle(ink * 0.7, INK).strokeEllipse(w * 0.76, h * 0.28, w * 0.24, h * 0.15);
  // Null's purple box in the middle, with its ring eye
  g.fillStyle(GUN).fillRoundedRect(w * 0.35, h * 0.3, w * 0.3, h * 0.3, w * 0.05);
  g.fillStyle(LIT, 0.85).fillRect(w * 0.37, h * 0.32, w * 0.26, h * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.35, h * 0.3, w * 0.3, h * 0.3, w * 0.05);
  ringEye(g, w / 2, h * 0.47, w * 0.09);
  // The red light on top
  g.fillStyle(0xff3a3a, 0.3).fillCircle(w * 0.3, h * 0.24, w * 0.09);
  g.fillStyle(0xff3a3a).fillCircle(w * 0.3, h * 0.24, w * 0.05);
  g.lineStyle(ink * 0.6, INK).strokeCircle(w * 0.3, h * 0.24, w * 0.05);
}

// ---------------------------------------------------------------------------
// Bosses
// ---------------------------------------------------------------------------

/** Blizzard Blower: one giant fan in a cage, with a snow cannon on each side. */
function drawBlower(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.48;
  // Snow cannons on both sides, puffing snow
  for (const x of [0.12, 0.88]) {
    g.fillStyle(darken(GUN, 12)).fillRoundedRect(w * x - w * 0.06, h * 0.3, w * 0.12, h * 0.46, w * 0.05);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.06, h * 0.3, w * 0.12, h * 0.46, w * 0.05);
    g.fillStyle(FROST).fillRect(w * x - w * 0.06, h * 0.72, w * 0.12, h * 0.04);
    for (const [dx, dy, r] of [[0, 0.82, 0.05], [-0.03, 0.88, 0.035], [0.03, 0.9, 0.03]]) g.fillStyle(0xffffff, 0.85).fillCircle(w * (x + dx), h * dy, w * r);
  }
  // The housing
  const housing = Array.from({ length: 8 }, (_, i) => polar(cx, cy, w * 0.38, (i / 8) * TAU + Math.PI / 8));
  shape(g, housing, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([housing[4], housing[5], housing[6], v(cx, cy)], true);
  g.lineStyle(ink, INK).strokePoints(housing, true);
  g.fillStyle(darken(GUN, 20));
  for (let k = 0; k < 4; k++) g.fillRect(w * (0.4 + k * 0.055), h * 0.13, w * 0.03, h * 0.05); // vents
  // The fan: a dark well, five swept blades, motion arcs
  g.fillStyle(0x1b2238).fillCircle(cx, cy, w * 0.3);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU;
    shape(g, [polar(cx, cy, w * 0.07, a), polar(cx, cy, w * 0.27, a + 0.35), polar(cx, cy, w * 0.27, a + 0.85), polar(cx, cy, w * 0.07, a + 0.45)], 0xa8bcd4, ink * 0.5);
  }
  g.lineStyle(ink * 0.6, 0xffffff, 0.35);
  for (const r of [0.2, 0.25]) {
    g.beginPath();
    g.arc(cx, cy, w * r, 0.3, 1.6);
    g.strokePath();
    g.beginPath();
    g.arc(cx, cy, w * r, 3.4, 4.7);
    g.strokePath();
  }
  // The cage over it
  g.lineStyle(ink * 0.4, LIT, 0.8);
  for (const r of [0.13, 0.21, 0.29]) g.strokeCircle(cx, cy, w * r);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU;
    const p = polar(cx, cy, w * 0.29, a);
    g.lineBetween(cx, cy, p.x, p.y);
  }
  g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.3);
  litCircle(g, cx, cy, w * 0.08, ink);
  ringEye(g, cx, cy, w * 0.055);
}

type SentinelPose = 'base' | 'attack' | 'damaged';

/**
 * Cryo Sentinel: a towering old ice guard. Three poses on the same canvas.
 * The shoulder cannons sit where bosses.ts aims from (x ±120, y +100 of 448),
 * and the chest core where phase 2 fires (y +140).
 */
function drawSentinel(g: G, w: number, h: number, ink: number, pose: SentinelPose): void {
  const P = (x: number, y: number) => v(w * x, h * y);
  const damaged = pose === 'damaged';

  // Shoulder cannons, under the shoulders
  for (const side of [-1, 1]) {
    const x = 0.5 + side * 0.268;
    g.fillStyle(darken(GUN, 15)).fillRect(w * (x - 0.035), h * 0.46, w * 0.07, h * 0.26);
    g.lineStyle(ink, INK).strokeRect(w * (x - 0.035), h * 0.46, w * 0.07, h * 0.26);
    g.fillStyle(FROST).fillCircle(w * x, h * 0.72, w * 0.045);
    g.fillStyle(0x0a1428).fillCircle(w * x, h * 0.72, w * 0.022);
    g.lineStyle(ink * 0.8, INK).strokeCircle(w * x, h * 0.72, w * 0.045);
  }

  // The torso
  g.fillStyle(GUN).fillRoundedRect(w * 0.27, h * 0.22, w * 0.46, h * 0.62, w * 0.08);
  g.fillStyle(LIT, 0.85).fillPoints([P(0.3, 0.25), P(0.6, 0.25), P(0.45, 0.4), P(0.3, 0.5)], true);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.27, h * 0.22, w * 0.46, h * 0.62, w * 0.08);

  // The chest: a sealed plate, or open with the frost core glowing
  const cx = w / 2;
  const cy = h * 0.72;
  const plate = (ox: number) => Array.from({ length: 6 }, (_, i) => polar(cx + ox, cy, w * 0.11, (i / 6) * TAU + Math.PI / 6));
  if (pose === 'attack') {
    g.fillStyle(0x4fd8ff, 0.25).fillCircle(cx, cy, w * 0.15);
    g.fillStyle(GLOW, 0.6).fillCircle(cx, cy, w * 0.1);
    g.fillStyle(0xe0ffff).fillCircle(cx, cy, w * 0.055);
    g.lineStyle(ink * 0.5, 0xe0ffff, 0.8);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      const p0 = polar(cx, cy, w * 0.07, a);
      const p1 = polar(cx, cy, w * 0.12, a);
      g.lineBetween(p0.x, p0.y, p1.x, p1.y);
    }
    for (const side of [-1, 1]) shape(g, plate(side * w * 0.17).map((p) => v(cx + side * w * 0.17 + (p.x - cx - side * w * 0.17) * 0.5, p.y)), lighten(GUN, 10), ink);
  } else {
    shape(g, plate(0), lighten(GUN, 10), ink);
    g.lineStyle(ink * 0.6, FROST).strokeCircle(cx, cy, w * 0.06);
  }

  // The shoulders: big round pauldrons with ice spikes. When damaged, the right one is gone.
  for (const side of [-1, 1]) {
    const sx = w * (0.5 + side * 0.25);
    const sy = h * 0.4;
    if (damaged && side === 1) {
      g.fillStyle(0x2e2a3a).fillCircle(sx, sy, w * 0.13);
      g.lineStyle(ink * 0.6, STEEL);
      for (let k = 0; k < 4; k++) {
        const p = polar(sx, sy, w * 0.12, (k / 4) * TAU + 0.4);
        g.lineBetween(sx, sy, p.x, p.y);
      }
      g.lineStyle(ink, INK).strokeCircle(sx, sy, w * 0.13);
      continue;
    }
    litCircle(g, sx, sy, w * 0.15, ink);
    for (let k = 0; k < 3; k++) {
      const a = -Math.PI / 2 + side * (0.3 + k * 0.45);
      shape(g, [polar(sx, sy, w * 0.12, a - 0.18), polar(sx, sy, w * 0.23, a), polar(sx, sy, w * 0.12, a + 0.18)], FROST, ink * 0.7);
    }
  }

  // The helmet, with a crest and one big ring eye
  litCircle(g, cx, h * 0.42, w * 0.11, ink);
  g.fillStyle(FROST).fillRoundedRect(w * 0.485, h * 0.3, w * 0.03, h * 0.08, w * 0.012);
  ringEye(g, cx, h * 0.45, w * 0.07);

  if (damaged) {
    // Cracks in the ice armor, dents, and frosty sparks
    g.lineStyle(ink * 0.6, INK);
    g.strokePoints([P(0.32, 0.3), P(0.38, 0.36), P(0.35, 0.44), P(0.42, 0.52)], false);
    g.strokePoints([P(0.62, 0.58), P(0.58, 0.64), P(0.64, 0.7), P(0.6, 0.8)], false);
    g.strokePoints([P(0.18, 0.36), P(0.24, 0.4), P(0.2, 0.46)], false);
    g.fillStyle(darken(GUN, 25), 0.6).fillEllipse(w * 0.4, h * 0.62, w * 0.08, h * 0.04).fillEllipse(w * 0.58, h * 0.3, w * 0.06, h * 0.03);
    for (const [x, y, r] of [[0.72, 0.34, 0.035], [0.8, 0.46, 0.025], [0.36, 0.78, 0.03]]) shape(g, star(w * x, h * y, 4, w * r * 0.4, w * r), 0xfff3a0, ink * 0.4);
  }
}

/** Every Frostline picture drawn by code, by its asset key. */
export const FROSTLINE_LOOKS: Record<string, Drawer> = {
  ...FROSTLINE_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  'bg-frostline-far': drawPlainsGround,
  'bg-frostline-lake-far': drawLakeGround,
  'bg-frostline-storm-far': drawStormGround,
  'bg-frostline-fortress-far': drawFortressGround,
  'bg-frostline-mid': drawPlainsMid,
  'bg-frostline-fortress-mid': drawFortressMid,
  ...Object.fromEntries(Object.entries(props).map(([name, draw]) => [`prop-frostline-${name}`, draw])),
  'enemy-frostline-flurry': drawFlurry,
  'enemy-frostline-skater': drawSkater,
  'enemy-frostline-plow': drawPlow,
  'enemy-frostline-plow-turret': drawPlowTurret,
  'enemy-frostline-icebreaker': drawIcebreaker,
  'enemy-frostline-mine': drawMine,
  'enemy-frostline-jammer': drawJammer,
  'miniboss-frostline-blizzard-blower': drawBlower,
  'boss-frostline-cryo-sentinel': (g, w, h, ink) => drawSentinel(g, w, h, ink, 'base'),
  'boss-frostline-cryo-sentinel-attack': (g, w, h, ink) => drawSentinel(g, w, h, ink, 'attack'),
  'boss-frostline-cryo-sentinel-damaged': (g, w, h, ink) => drawSentinel(g, w, h, ink, 'damaged'),
  // Boss parts (and the pieces bosses throw)
  ...FROSTLINE_PART_LOOKS,
};
