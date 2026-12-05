/**
 * VERDANCE GROUNDS: the far layer of each level (768 × 1152, repeats top to
 * bottom forever), plus the see-through middle layers that scroll over them.
 *
 * Every ground keeps a darker, calm lane down the middle, so pink robot
 * bullets are easy to see. The bright jungle stays at the edges.
 *
 * Nothing may stop at a tile's edge: wiggles use whole numbers of repeats
 * (wave()), and wrapY() draws things near an edge twice. Pick every random
 * number BEFORE calling wrapY, so both copies come out the same.
 */
import { type G, darken, lighten, mottle, seeded, shift, strip, v, wave, wrapY } from '../../../../game/drawKit';
import {
  BARK,
  GLOW_LIME,
  GLOW_TEAL,
  LEAF,
  LEAF_DARK,
  LEAF_LIGHT,
  MOSS,
  RIVER,
  STEEL,
  TAU,
  WATER,
  edgeBand,
  laneGround,
  leaf,
  leafShape,
  leafyCube,
  lump,
  nearEdge,
} from './kit';

/** Leaves lying on the treetops. (No very dark green: dark leaves with outlines look like eyes!) */
const LEAF_COLORS = [LEAF, MOSS, 0x8ad05e, 0x4e9a3a];

/**
 * Background layers are big, so the `ink` they're given is fat (about 19 px).
 * Small details use a thin share of it, or they'd turn black.
 */
const THIN = 0.15;

// ---------------------------------------------------------------------------
// Grounds
// ---------------------------------------------------------------------------

/** Canopy Run: the jungle roof at the edges, a dark river winding down the middle. */
export function drawCanopyGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(0x3a6e36).fillRect(0, 0, w, h);
  mottle(g, w, h, 0x3a6e36, rand, 50, 70);

  // Round treetops: a dark shadow, the leafy top, and a sunlit patch
  for (let i = 0; i < 46; i++) {
    const x = nearEdge(w, rand, 0.3);
    const y = rand() * h;
    const r = 40 + rand() * 50;
    const top = rand() < 0.5 ? LEAF : MOSS;
    wrapY(h, y, r + 10, (yy) => {
      g.fillStyle(LEAF_DARK).fillCircle(x + 8, yy + 10, r);
      g.fillStyle(top).fillCircle(x, yy, r);
      g.fillStyle(LEAF_LIGHT, 0.45).fillCircle(x - r * 0.3, yy - r * 0.3, r * 0.45);
    });
  }
  // Single big leaves lying on top of the treetops
  for (let i = 0; i < 50; i++) {
    const x = nearEdge(w, rand, 0.28);
    const y = rand() * h;
    const len = 30 + rand() * 26;
    const turn = rand() * TAU;
    const color = LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)];
    wrapY(h, y, len, (yy) => leaf(g, x, yy, len, len * 0.45, turn, color, ink * THIN));
  }
  // The running gag: here and there, a tree trimmed into a perfect cube
  for (let i = 0; i < 6; i++) {
    const x = i % 2 === 0 ? w * (0.06 + rand() * 0.12) : w * (0.82 + rand() * 0.12);
    const y = ((i + 0.5) / 6) * h;
    leafyCube(g, x, y, 56, ink * THIN);
  }

  // The river: a muddy bank, then dark water, deeper in the middle
  const p1 = rand() * TAU;
  const p2 = rand() * TAU;
  const mid = (y: number) => w / 2 + wave(h, y, 34, 2, p1) + wave(h, y, 10, 5, p2);
  const half = (y: number) => w * 0.19 + wave(h, y, 12, 3, p2);
  strip(g, h, mid, (y) => half(y) + 18, 0x2a4428);
  strip(g, h, mid, half, RIVER);
  strip(g, h, mid, (y) => half(y) * 0.5, darken(RIVER, 4));
  // Very faint ripples (faint, so the lane stays calm)
  for (let i = 0; i < 26; i++) {
    const y = rand() * h;
    const x = mid(y) + (rand() - 0.5) * half(y);
    wrapY(h, y, 4, (yy) => g.lineStyle(2, 0xffffff, 0.06).lineBetween(x - 30, yy, x + 30, yy));
  }
}

/** Waterfall Gorge: mossy rocks at the edges, foam where the falls land, a deep dark pool. */
export function drawFallsGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x4a6a48, 0x10302e, 0.05, 0.3);

  // Wet mossy rocks near the edges
  for (let i = 0; i < 34; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const r = 18 + rand() * 30;
    const rock = lump(rand, x, 0, r);
    wrapY(h, y, r * 1.3, (yy) => {
      g.fillStyle(0x0a1a18, 0.35).fillPoints(shift(rock, yy + 8), true);
      g.fillStyle(0x5a6a62).fillPoints(shift(rock, yy), true);
      g.lineStyle(ink * THIN, 0x10201c, 0.6).strokePoints(shift(rock, yy), true);
      g.fillStyle(MOSS, 0.85).fillEllipse(x - r * 0.2, yy - r * 0.25, r * 1.2, r * 0.7);
    });
  }
  // White foam rings where the waterfalls land (6 a side fit the tile exactly)
  for (const x of [w * 0.2, w * 0.8]) {
    for (let k = 0; k < 6; k++) {
      const y = (k + 0.3) * (h / 6);
      for (let r = 1; r <= 3; r++) g.lineStyle(4, WATER, 0.45 - r * 0.1).strokeEllipse(x, y, 40 + r * 26, 24 + r * 14);
      g.fillStyle(WATER, 0.5).fillEllipse(x, y, 44, 22);
    }
  }
  // Very faint swirls in the pool
  for (let i = 0; i < 14; i++) {
    const x = w * (0.35 + rand() * 0.3);
    const y = rand() * h;
    wrapY(h, y, 16, (yy) => g.lineStyle(2, 0x6ad0c0, 0.08).strokeEllipse(x, yy, 60, 26));
  }
}

/** The Hedge Maze: stripy mowed lawn, rows of cube hedges at the edges, a darker mowed path. */
export function drawMazeGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  // Mowed stripes (24 bands fit the tile exactly). Darker in the lane.
  const bands = 24;
  const band = h / bands;
  for (let i = 0; i < bands; i++) {
    const light = i % 2 === 0;
    g.fillStyle(light ? 0x5e9a48 : 0x4e8a3e).fillRect(0, i * band, w, band + 1);
    g.fillStyle(light ? 0x2e5a32 : 0x28502c).fillRect(w * 0.3, i * band, w * 0.4, band + 1);
  }
  // A soft step from the lawn into the lane on both sides
  for (let s = 1; s <= 4; s++) {
    g.fillStyle(0x2a542e, 0.18).fillRect(w * (0.3 - s * 0.02), 0, w * 0.02, h);
    g.fillStyle(0x2a542e, 0.18).fillRect(w * (0.68 + s * 0.02), 0, w * 0.02, h);
  }
  // Sandy paths and cube hedges in a neat grid (12 rows fit the tile exactly)
  const rows = 12;
  const cell = h / rows;
  for (const side of [0, 1]) {
    const pathX = side === 0 ? w * 0.13 : w * 0.87;
    g.fillStyle(0xc8b48a).fillRect(pathX - 8, 0, 16, h);
    for (let r = 0; r < rows; r++) {
      const y = (r + 0.5) * cell;
      g.fillStyle(0xc8b48a).fillRect(side === 0 ? 0 : w * 0.75, y + cell * 0.38, w * 0.25, 10);
      const xs = side === 0 ? [w * 0.055, w * 0.205] : [w * 0.795, w * 0.945];
      for (const x of xs) {
        const size = 44 + ((r * 7 + side * 3) % 3) * 6;
        const top = rand() < 0.5 ? LEAF : 0x5aae42;
        leafyCube(g, x, y, size, ink * THIN, top);
      }
    }
  }
  // A few faint mower tracks in the lane
  for (let i = 0; i < 6; i++) {
    const x = w * (0.36 + rand() * 0.28);
    g.lineStyle(3, 0x22442a, 0.25).lineBetween(x, 0, x, h);
  }
}

/** The Cube Factory: riveted plates, conveyor belts full of cubes, green sap at the edges. */
export function drawFactoryGround(g: G, w: number, h: number, ink: number, color: number, key: string): void {
  const rand = seeded(key);
  const size = 96; // 8 plates across and 12 down fit the tile exactly
  for (let row = 0; row < h / size; row++) {
    for (let col = 0; col < w / size; col++) {
      const x = col * size;
      const y = row * size;
      const inLane = x + size / 2 > w * 0.3 && x + size / 2 < w * 0.7;
      const base = inLane ? darken(color, 8) : color;
      g.fillStyle(darken(color, 14)).fillRect(x, y, size, size);
      g.fillStyle(rand() < 0.5 ? lighten(base, 3) : base).fillRect(x + 3, y + 3, size - 6, size - 6);
      // Four rivets, fainter in the lane
      g.fillStyle(0x9aa8a0, inLane ? 0.25 : 0.6);
      g.fillCircle(x + 10, y + 10, 3).fillCircle(x + size - 10, y + 10, 3);
      g.fillCircle(x + 10, y + size - 10, 3).fillCircle(x + size - 10, y + size - 10, 3);
    }
  }
  // Glowing green sap channels at the very edges
  for (const side of [0, 1]) {
    const phase = rand() * TAU;
    const edgeX = side === 0 ? w * 0.04 : w * 0.96;
    const mid = (y: number) => edgeX + wave(h, y, 4, 2, phase);
    strip(g, h, mid, () => 22, 0x0a1a0a);
    strip(g, h, mid, () => 15, 0x3aa83a);
    strip(g, h, mid, () => 6, GLOW_LIME);
  }
  // Conveyor belts carrying leafy cubes down both sides
  for (const bx of [w * 0.17, w * 0.83]) {
    g.fillStyle(0x2a2a2e).fillRect(bx - 44, 0, 88, h);
    g.fillStyle(0x3e3e44);
    for (let k = 0; k < 48; k++) g.fillRect(bx - 40, k * (h / 48), 80, h / 96);
    g.fillStyle(STEEL).fillRect(bx - 48, 0, 6, h).fillRect(bx + 42, 0, 6, h);
    for (let k = 0; k < 6; k++) leafyCube(g, bx, (k + 0.5) * (h / 6), 52, ink * THIN);
  }
}

/** Glowcap Grotto: a dark cave, glowing mushrooms at the edges, a still dark pool. */
export function drawGrottoGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x1e3e38, 0x081818, 0.06, 0.3);
  // Damp rocks
  for (let i = 0; i < 30; i++) {
    const x = nearEdge(w, rand, 0.26);
    const y = rand() * h;
    const r = 16 + rand() * 26;
    wrapY(h, y, r, (yy) => {
      g.fillStyle(0x2a3a3a).fillEllipse(x, yy, r * 2, r * 1.5);
      g.fillStyle(0x4a5a5a, 0.6).fillEllipse(x - r * 0.25, yy - r * 0.25, r * 1.1, r * 0.6);
    });
  }
  // Glowing mushroom clusters: a soft glow, then four little round caps
  for (let i = 0; i < 26; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const glow = rand() < 0.5 ? GLOW_TEAL : GLOW_LIME;
    wrapY(h, y, 60, (yy) => {
      g.fillStyle(glow, 0.12).fillCircle(x, yy, 56);
      g.fillStyle(glow, 0.18).fillCircle(x, yy, 32);
      for (let k = 0; k < 4; k++) {
        const cx = x + (k - 1.5) * 14;
        const cy = yy + ((k * 37) % 20) - 10;
        const r = 8 + (k % 2) * 3;
        g.fillStyle(BARK).fillRect(cx - 2, cy, 4, 10);
        g.fillStyle(glow).fillCircle(cx, cy, r);
        g.lineStyle(ink * THIN, 0x0a2020).strokeCircle(cx, cy, r);
      }
    });
  }
  // Faint teal ripples on the dark pool
  for (let i = 0; i < 10; i++) {
    const x = w * (0.36 + rand() * 0.28);
    const y = rand() * h;
    wrapY(h, y, 14, (yy) => g.lineStyle(2, GLOW_TEAL, 0.06).strokeEllipse(x, yy, 70, 24));
  }
}

// ---------------------------------------------------------------------------
// Middle layers (see-through, scroll faster than the ground)
// ---------------------------------------------------------------------------

/** Canopy Run: huge leaves and hanging vines reaching in from both edges. Clear in the middle. */
export function drawCanopyMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const inward = side === 0 ? 0 : Math.PI; // leaves point in toward the middle
    const tilt = side === 0 ? 1 : -1;
    // Big leaves along the edge (10 fit the tile exactly), each with a soft shadow
    for (let k = 0; k < 10; k++) {
      const y = (k + 0.5) * (h / 10);
      const len = w * (0.16 + ((k * 3) % 4) * 0.02);
      const a = inward + tilt * ((k % 3) - 1) * 0.35;
      const color = k % 2 ? LEAF : 0x58a83e;
      wrapY(h, y, len, (yy) => {
        g.fillStyle(0x0a2010, 0.3).fillPoints(leafShape(X(-10), yy + 14, len, len * 0.42, a), true);
        leaf(g, X(-10), yy, len, len * 0.42, a, color, ink * 0.2);
      });
    }
    // Hanging vines: wavy lines with little leaves (everything repeats exactly per tile)
    for (let k = 0; k < 3; k++) {
      const x0 = X(w * (0.05 + k * 0.05));
      const phase = rand() * TAU;
      const vineX = (y: number) => x0 + wave(h, y, 10, 4, phase);
      const pts = [];
      for (let i = 0; i <= 48; i++) pts.push(v(vineX((i * h) / 48), (i * h) / 48));
      g.lineStyle(5, 0x2e5a26).strokePoints(pts, false);
      for (let j = 0; j < 12; j++) {
        const y = (j + 0.5) * (h / 12);
        leaf(g, vineX(y), y, 22, 10, inward + (j % 2 ? 0.6 : -0.6), LEAF_LIGHT, ink * THIN);
      }
    }
  }
}

/** Waterfall Gorge: mossy cliff tops with white waterfalls pouring over the lip. Clear in the middle. */
export function drawFallsMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const phase = rand() * TAU;
    const reach = (y: number) => w * 0.13 + wave(h, y, 14, 3, phase);
    // The cliff: a shadow, the rock face, a mossy top, an ink edge
    edgeBand(g, w, h, side, (y) => reach(y) + 24, 0x061414, 0.3);
    const lip = edgeBand(g, w, h, side, reach, 0x5a6a62);
    edgeBand(g, w, h, side, (y) => reach(y) * 0.72, MOSS);
    g.lineStyle(ink * 0.4, 0x10201c, 0.8).strokePoints(lip, false);

    // Three waterfalls a side, pouring off the lip toward the middle.
    // Seen from above, the falling water is a foamy band sticking out from the cliff.
    for (let k = 0; k < 3; k++) {
      const y = (k + 0.5) * (h / 3);
      const from = reach(y) * 0.6; // starts back on the mossy top (the river that feeds it)
      const long = reach(y) - from + 40; // and pours 40 past the lip
      const tall = 110;
      const left = Math.min(X(from), X(from + long));
      g.fillStyle(0x9adcd4).fillRect(left, y - tall / 2, long, tall);
      // Streaks of foam running toward the middle
      g.fillStyle(WATER);
      for (let s = 0; s < 6; s++) g.fillRect(left, y - tall / 2 + 6 + s * 18, long, 7);
      g.lineStyle(ink * 0.2, 0x10201c, 0.7).strokeRect(left, y - tall / 2, long, tall);
      // A puffy cloud of spray where it lands
      for (let s = 0; s < 6; s++) {
        const r = 14 + (s % 3) * 5;
        g.fillStyle(0xffffff, 0.6).fillCircle(X(from + long + 4 + (s % 2) * 14), y - tall / 2 + 8 + s * 19, r);
      }
    }
  }
}

/** The Cube Factory: walls with hazard stripes, chutes and pipes along both edges. Clear in the middle. */
export function drawFactoryMid(g: G, w: number, h: number, ink: number, color: number): void {
  const wall = w * 0.11;
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const box = (from: number, to: number) => Math.min(X(from), X(to)); // left edge of a box between two distances
    g.fillStyle(0x061006, 0.3).fillRect(box(0, wall + 30), 0, wall + 30, h);
    g.fillStyle(darken(color, 10)).fillRect(box(0, wall), 0, wall, h);
    g.fillStyle(lighten(color, 14)).fillRect(box(0, wall - 12), 0, wall - 12, h);
    // Hazard stripes along the inner edge (24 fit the tile exactly)
    for (let k = 0; k < 24; k++) {
      g.fillStyle(k % 2 ? 0x1b1527 : 0xf2c230).fillRect(box(wall - 12, wall), k * (h / 24), 12, h / 24);
    }
    g.lineStyle(ink * 0.6, 0x101810, 0.9).lineBetween(X(wall), 0, X(wall), h);
    // A chute every so often (4 fit the tile exactly), with a cube sliding out
    for (let k = 0; k < 4; k++) {
      const y = (k + 0.5) * (h / 4);
      g.fillStyle(0x3a4a3a).fillRect(box(wall - 4, wall + 40), y - 26, 44, 52);
      g.lineStyle(ink * 0.25, 0x101810).strokeRect(box(wall - 4, wall + 40), y - 26, 44, 52);
      leafyCube(g, X(wall + 30), y, 30, ink * THIN);
    }
    // A pipe beside the wall, with joints (8 fit the tile exactly)
    const px = X(wall + 52);
    g.fillStyle(0x6a7a70).fillRect(px - 6, 0, 12, h);
    g.fillStyle(0xffffff, 0.35).fillRect(px - 3, 0, 3, h);
    for (let k = 0; k < 8; k++) {
      const y = k * (h / 8) + 40;
      g.fillStyle(0x8a9a90).fillRect(px - 10, y, 20, 10);
      g.lineStyle(ink * 0.2, 0x101810).strokeRect(px - 10, y, 20, 10);
    }
  }
}
