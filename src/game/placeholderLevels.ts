/**
 * LEVEL LOOKS: code-drawn placeholders that give each Rustfall level its own feel.
 *
 *   Level 2, Crawler Canyon  → red rock, a pebbly dry riverbed, mine tracks
 *   Level 3, Scrap Storm     → grey wet mud, rain puddles, bent metal
 *   Level 4, Scrapjaw's Den  → a steel foundry floor with rivers of glowing metal
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge:
 * stripes use whole numbers of repeats, and wrapY() draws edge things twice.
 * When the designer's pictures arrive, the game uses those instead.
 */
import Phaser from 'phaser';
import { type Drawer, type G, INK, darken, lighten, seeded, v, wrapY } from './drawKit';

type Point = Phaser.Math.Vector2;

const STEEL = 0x8a8f96;
const HAZARD_YELLOW = 0xf2c230;
const HAZARD_BLACK = 0x1b1527;

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

/** A wiggle that repeats exactly once per tile: `waves` whole wiggles from top to bottom. */
function wave(h: number, y: number, size: number, waves: number, phase: number): number {
  return size * Math.sin((y / h) * Math.PI * 2 * waves + phase);
}

/** Moves a list of points down by dy. */
const shift = (pts: Point[], dy: number) => pts.map((p) => v(p.x, p.y + dy));

/** The four corners of a rectangle turned by `angle`, around its middle. */
function turnedRect(cx: number, cy: number, w: number, h: number, angle: number): Point[] {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [w / 2, h / 2],
    [-w / 2, h / 2],
  ].map(([x, y]) => v(cx + x * c - y * s, cy + x * s + y * c));
}

/** Soft blotches of lighter and darker color, so a ground doesn't look flat. */
function mottle(g: G, w: number, h: number, color: number, rand: () => number, count: number, size: number): void {
  for (let i = 0; i < count; i++) {
    const r = size * (0.5 + rand());
    const x = rand() * w;
    const y = rand() * h;
    const shade = rand() < 0.5 ? lighten(color, 6) : darken(color, 6);
    wrapY(h, y, r, (yy) => g.fillStyle(shade, 0.5).fillCircle(x, yy, r));
  }
}

/** A jagged crack that starts at (x, y) and wanders downward. */
function crack(g: G, h: number, x: number, y: number, length: number, rand: () => number, color: number, width: number): void {
  const pts = [v(x, y)];
  let cx = x;
  let cy = y;
  while (cy < y + length) {
    cx += (rand() - 0.5) * 30;
    cy += 14 + rand() * 20;
    pts.push(v(cx, cy));
  }
  const middle = y + length / 2;
  wrapY(h, middle, length / 2 + 24, (yy) => g.lineStyle(width, color, 0.9).strokePoints(shift(pts, yy - middle), false));
}

/** A wavy strip running the whole height of the tile: `mid(y)` is its middle, `half(y)` half its width. */
function strip(g: G, h: number, mid: (y: number) => number, half: (y: number) => number, color: number, alpha = 1): void {
  const left: Point[] = [];
  const right: Point[] = [];
  for (let y = 0; y <= h + 0.1; y += h / 64) {
    left.push(v(mid(y) - half(y), y));
    right.push(v(mid(y) + half(y), y));
  }
  g.fillStyle(color, alpha).fillPoints([...left, ...right.reverse()], true);
}

/** Yellow-and-black warning stripes inside a box. */
function hazard(g: G, x: number, y: number, w: number, h: number): void {
  g.fillStyle(HAZARD_YELLOW).fillRect(x, y, w, h);
  const clampY = (yy: number) => Phaser.Math.Clamp(yy, y, y + h);
  const step = 32;
  const slant = w * 0.7;
  g.fillStyle(HAZARD_BLACK);
  for (let y0 = y; y0 < y + h + slant; y0 += step) {
    g.fillPoints([v(x, clampY(y0)), v(x + w, clampY(y0 - slant)), v(x + w, clampY(y0 - slant + step / 2)), v(x, clampY(y0 + step / 2))], true);
  }
}

// ---------------------------------------------------------------------------
// Grounds (the far layer, 768 × 1152, repeats top to bottom)
// ---------------------------------------------------------------------------

/** Crawler Canyon: red rock, rock bands down the sides, a dry riverbed, mine-cart tracks. */
function drawCanyonGround(g: G, w: number, h: number, _ink: number, color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 60, 40);

  // Layers of rock showing as wavy bands down both sides
  for (const side of [0, 1]) {
    for (let band = 0; band < 3; band++) {
      const base = w * (0.04 + band * 0.07);
      const phase = rand() * Math.PI * 2;
      const pts: Point[] = [];
      for (let y = 0; y <= h + 0.1; y += h / 48) {
        const x = base + wave(h, y, 14, 2 + band, phase);
        pts.push(v(side === 0 ? x : w - x, y));
      }
      g.lineStyle(10 - band * 2, darken(color, 14), 0.55).strokePoints(pts, false);
    }
  }
  for (let i = 0; i < 26; i++) crack(g, h, rand() * w, rand() * h, 60 + rand() * 120, rand, darken(color, 28), 3);

  // A dry riverbed down the middle: lighter sand, wavy banks, a few pebbles (few, so bullets stay easy to see)
  const phase = rand() * Math.PI * 2;
  const mid = (y: number) => w / 2 + wave(h, y, 40, 1, phase);
  const half = (y: number) => w * 0.11 + wave(h, y, 12, 3, phase * 2);
  strip(g, h, mid, (y) => half(y) + 5, darken(color, 18), 0.8);
  strip(g, h, mid, half, lighten(color, 12));
  for (let i = 0; i < 90; i++) {
    const y = rand() * h;
    const x = mid(y) + (rand() - 0.5) * w * 0.2;
    const r = 2 + rand() * 5;
    const c = rand() < 0.5 ? lighten(color, 24) : darken(color, 4);
    wrapY(h, y, r, (yy) => g.fillStyle(c).fillEllipse(x, yy, r * 2.2, r * 1.6));
  }

  // Mine-cart tracks: two steel rails on wooden sleepers (32 sleepers fit the tile exactly)
  const tx = w * 0.28;
  for (let y = 0; y < h; y += h / 32) g.fillStyle(0x5a3a26).fillRect(tx - 26, y + 4, 52, 12);
  g.fillStyle(STEEL).fillRect(tx - 18, 0, 5, h).fillRect(tx + 13, 0, 5, h);

  // Purple shadows thrown by the canyon walls
  for (let i = 1; i <= 8; i++) {
    const reach = w * 0.03 * i;
    g.fillStyle(0x2a1840, 0.05).fillRect(0, 0, reach, h).fillRect(w - reach, 0, reach, h);
  }
}

/** Scrap Storm: cold grey mud, cracks, tire tracks, puddles and bits of metal. */
function drawStormGround(g: G, w: number, h: number, _ink: number, color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 80, 36);
  for (let i = 0; i < 40; i++) crack(g, h, rand() * w, rand() * h, 40 + rand() * 80, rand, darken(color, 22), 2);

  // Two sets of tire tracks, wobbling down the screen
  for (const cx of [w * 0.33, w * 0.64]) {
    const phase = rand() * Math.PI * 2;
    for (const off of [-16, 16]) {
      for (let y = 0; y < h; y += h / 72) {
        const x = cx + off + wave(h, y, 30, 1, phase);
        g.fillStyle(darken(color, 16), 0.8).fillRect(x - 5, y, 10, (h / 72) * 0.6);
      }
    }
  }

  // Rain puddles: dark water with a light rim and a reflection (big ones near the edges)
  for (let i = 0; i < 12; i++) {
    const nearEdge = i < 10; // only two in the middle, so the flying lane stays clear
    const x = nearEdge ? (rand() < 0.5 ? rand() * w * 0.28 : w - rand() * w * 0.28) : w * 0.3 + rand() * w * 0.4;
    const y = rand() * h;
    const pw = (nearEdge ? 60 : 34) + rand() * 70;
    const ph = pw * (0.45 + rand() * 0.3);
    wrapY(h, y, ph, (yy) => {
      g.fillStyle(lighten(color, 18), 0.8).fillEllipse(x, yy, pw + 10, ph + 8);
      g.fillStyle(0x26303a).fillEllipse(x, yy, pw, ph);
      g.fillStyle(0x6c8090, 0.6).fillEllipse(x - pw * 0.15, yy - ph * 0.15, pw * 0.4, ph * 0.18);
    });
  }

  // Sharp bits of scrap metal
  for (let i = 0; i < 40; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const s = 5 + rand() * 9;
    const a = rand() * Math.PI * 2;
    const pts = [0, 1, 2].map((k) => {
      const r = k === 0 ? s * 1.6 : s;
      return v(x + Math.cos(a + k * 2.2) * r, y + Math.sin(a + k * 2.2) * r);
    });
    wrapY(h, y, s * 1.6, (yy) => g.fillStyle(0xa8b0b4, 0.9).fillPoints(shift(pts, yy - y), true));
  }
}

/** Scrapjaw's Den: riveted steel plates, floor grates, warning stripes, and glowing molten metal. */
function drawFoundryGround(g: G, w: number, h: number, _ink: number, color: number, key: string): void {
  const rand = seeded(key);
  const size = 96; // 8 plates across and 12 down fit the tile exactly
  for (let row = 0; row < h / size; row++) {
    for (let col = 0; col < w / size; col++) {
      const x = col * size;
      const y = row * size;
      const shade = rand() < 0.5 ? lighten(color, 3 + rand() * 5) : darken(color, rand() * 6);
      g.fillStyle(darken(color, 30)).fillRect(x, y, size, size);
      g.fillStyle(shade).fillRect(x + 3, y + 3, size - 6, size - 6);
      if ((col === 2 || col === 5) && rand() < 0.25) {
        // A floor grate
        g.fillStyle(darken(color, 40)).fillRect(x + 12, y + 12, size - 24, size - 24);
        g.fillStyle(lighten(color, 8));
        for (let k = 0; k < 6; k++) g.fillRect(x + 14, y + 16 + k * 12, size - 28, 4);
      } else {
        g.fillStyle(lighten(color, 22));
        for (const [rx, ry] of [[10, 10], [size - 10, 10], [10, size - 10], [size - 10, size - 10]]) g.fillCircle(x + rx, y + ry, 3);
        if (rand() < 0.4) g.lineStyle(2, lighten(color, 10), 0.5).lineBetween(x + 20 + rand() * 30, y + 20 + rand() * 40, x + 40 + rand() * 30, y + 30 + rand() * 40);
      }
    }
  }

  // Warning stripes along both sides of the flying lane
  hazard(g, w * 0.2 - 14, 0, 28, h);
  hazard(g, w * 0.8 - 14, 0, 28, h);

  // Rivers of molten metal down both sides: a dark trench, orange metal, a white-hot middle
  for (const side of [0, 1]) {
    const phase = rand() * Math.PI * 2;
    const mid = (y: number) => (side === 0 ? w * 0.09 : w * 0.91) + wave(h, y, 6, 2, phase);
    const half = (y: number) => 22 + wave(h, y, 5, 5, phase);
    strip(g, h, mid, (y) => half(y) + 8, 0x15101a);
    strip(g, h, mid, half, 0xff6a1a);
    strip(g, h, mid, (y) => half(y) * 0.55, 0xffb040);
    strip(g, h, mid, (y) => half(y) * 0.2, 0xfff0a0);
  }
}

// ---------------------------------------------------------------------------
// Middle layer (see-through, scrolls faster than the ground)
// ---------------------------------------------------------------------------

/** Scrapjaw's Den: pipes, catwalk bridges and big steel girders along both edges. Clear in the middle. */
function drawFoundryMid(g: G, w: number, h: number, ink: number, color: number): void {
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x); // the right side is a mirror of the left

    // Pipes hugging the wall, with joints
    for (const [px, pw, pc] of [
      [14, 14, 0x6a7a80],
      [34, 10, 0x8a4a3a],
    ]) {
      g.fillStyle(pc).fillRect(X(px) - pw / 2, 0, pw, h);
      g.fillStyle(lighten(pc, 20), 0.6).fillRect(X(px) - pw / 2 + 2, 0, 3, h);
      for (let y = 0; y < h; y += h / 6) g.fillStyle(darken(pc, 20)).fillRect(X(px) - pw / 2 - 3, y + 40, pw + 6, 10);
    }

    // Catwalk bridges over the molten metal
    for (let i = 0; i < 4; i++) {
      const y = (i * h) / 4 + 120;
      const x0 = side === 0 ? 0 : w - 140;
      g.fillStyle(darken(color, 10)).fillRect(x0, y, 140, 34);
      g.fillStyle(lighten(color, 10));
      for (let k = 0; k < 14; k++) g.fillRect(x0 + 4 + k * 10, y + 4, 4, 26);
      g.fillStyle(HAZARD_YELLOW).fillRect(x0, y, 140, 4).fillRect(x0, y + 30, 140, 4);
      g.lineStyle(ink * 0.6, INK, 0.8).strokeRect(x0, y, 140, 34);
    }

    // The big girder, riveted every 24 (48 rivets fit the tile exactly)
    const gx = X(124);
    g.fillStyle(color).fillRect(gx - 12, 0, 24, h);
    g.fillStyle(lighten(color, 18)).fillRect(gx - 12, 0, 5, h).fillRect(gx + 7, 0, 5, h);
    g.fillStyle(lighten(color, 30));
    for (let y = 12; y < h; y += 24) g.fillCircle(gx, y, 2.5);
    g.lineStyle(ink * 0.6, INK, 0.8).lineBetween(gx - 12, 0, gx - 12, h).lineBetween(gx + 12, 0, gx + 12, h);
  }
}

// ---------------------------------------------------------------------------
// Props (seen from above, scattered along the edges)
// ---------------------------------------------------------------------------

const canyonProps: Record<string, Drawer> = {
  boulder: (g, w, h, ink, color, key) => {
    const rand = seeded(key);
    const pts = Array.from({ length: 11 }, (_, i) => {
      const a = (i / 11) * Math.PI * 2;
      const r = w * (0.3 + rand() * 0.1);
      return v(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r * 0.85);
    });
    g.fillStyle(darken(color, 25)).fillPoints(shift(pts, 12), true); // the shady side
    g.fillStyle(color).fillPoints(pts, true);
    g.lineStyle(ink * 0.7, darken(color, 22));
    for (let i = 0; i < 4; i++) g.lineBetween(w * 0.28, h * (0.36 + i * 0.09), w * 0.72, h * (0.39 + i * 0.09));
    g.fillStyle(lighten(color, 18), 0.8).fillEllipse(w * 0.4, h * 0.34, w * 0.22, h * 0.1); // sunlit top
    g.lineStyle(ink, INK).strokePoints(pts, true);
  },
  drill: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x4a4250).fillRoundedRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64, 18);
    hazard(g, w * 0.18, h * 0.18, w * 0.64, h * 0.06);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64, 18);
    for (const [lx, ly] of [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) {
      g.fillStyle(0x2e2a33).fillCircle(w * lx, h * ly, w * 0.06);
      g.lineStyle(ink * 0.7, INK).strokeCircle(w * lx, h * ly, w * 0.06);
    }
    // The drill bit from above: a cone with a spiral groove
    g.fillStyle(0xa8b0b4).fillCircle(cx, cy, w * 0.2);
    for (let k = 0; k < 4; k++) {
      const pts: Point[] = [];
      for (let t = 0; t <= 1.001; t += 0.1) {
        const r = w * 0.2 * (1 - t);
        const a = (k * Math.PI) / 2 + t * 4;
        pts.push(v(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
      }
      g.lineStyle(ink * 0.7, 0x5a6268).strokePoints(pts, false);
    }
    g.fillStyle(0xe8ecee).fillCircle(cx, cy, w * 0.03);
    g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.2);
    g.fillStyle(0xff4a4a).fillCircle(w * 0.72, h * 0.3, w * 0.03);
  },
  minecart: (g, w, h, ink) => {
    for (let y = h * 0.08; y < h * 0.92; y += h * 0.09) g.fillStyle(0x5a3a26).fillRect(w * 0.22, y, w * 0.56, h * 0.04);
    g.fillStyle(STEEL).fillRect(w * 0.3, h * 0.05, w * 0.035, h * 0.9).fillRect(w * 0.665, h * 0.05, w * 0.035, h * 0.9);
    g.fillStyle(0x7a4a34).fillRoundedRect(w * 0.24, h * 0.26, w * 0.52, h * 0.48, 14);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.24, h * 0.26, w * 0.52, h * 0.48, 14);
    g.fillStyle(0x3a2420).fillRoundedRect(w * 0.29, h * 0.31, w * 0.42, h * 0.38, 10);
    // Glowing ore
    for (const [x, y, c] of [[0.4, 0.42, 0x7ff6ff], [0.56, 0.4, 0xffd277], [0.47, 0.55, 0x7ff6ff], [0.61, 0.57, 0xffd277], [0.36, 0.59, 0xffd277]]) {
      g.fillStyle(c, 0.35).fillCircle(w * x, h * y, w * 0.07);
      g.fillStyle(c).fillCircle(w * x, h * y, w * 0.04);
    }
  },
  crystals: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    g.fillStyle(0x9ff0ff, 0.15).fillCircle(w / 2, h * 0.48, w * 0.38);
    g.fillStyle(0x6e3a32).fillEllipse(w / 2, h * 0.6, w * 0.6, h * 0.36);
    g.lineStyle(ink, INK).strokeEllipse(w / 2, h * 0.6, w * 0.6, h * 0.36);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42 + (rand() - 0.5) * 0.2;
      const len = w * (0.22 + rand() * 0.16);
      const wid = w * (0.05 + rand() * 0.03);
      const bx = w / 2;
      const by = h * 0.6;
      const along = (d: number, side: number) => v(bx + Math.cos(a) * d - Math.sin(a) * side, by + Math.sin(a) * d + Math.cos(a) * side);
      const pts = [along(0, wid), along(len * 0.8, wid), along(len, 0), along(len * 0.8, -wid), along(0, -wid)];
      g.fillStyle(0x7fdcef).fillPoints(pts, true);
      g.fillStyle(0xe8ffff, 0.75).fillPoints([along(0, wid), along(len * 0.8, wid), along(len, 0), along(0, 0)], true); // shiny face
      g.lineStyle(ink * 0.7, INK).strokePoints(pts, true);
    }
  },
  scaffold: (g, w, h, ink) => {
    const wood = 0x9a6a3a;
    for (let k = 0; k < 6; k++) g.fillStyle(k % 2 ? wood : lighten(wood, 8)).fillRect(w * 0.2, h * (0.2 + k * 0.1), w * 0.6, h * 0.1);
    g.lineStyle(ink * 0.8, STEEL).lineBetween(w * 0.2, h * 0.2, w * 0.8, h * 0.8).lineBetween(w * 0.8, h * 0.2, w * 0.2, h * 0.8);
    g.lineStyle(ink, INK).strokeRect(w * 0.2, h * 0.2, w * 0.6, h * 0.6);
    for (const [px, py] of [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) g.fillStyle(0x5a6268).fillRect(w * px - 10, h * py - 10, 20, 20);
    // A ladder down one side
    g.fillStyle(0x5a3a20).fillRect(w * 0.82, h * 0.22, 8, h * 0.56).fillRect(w * 0.9, h * 0.22, 8, h * 0.56);
    for (let y = h * 0.26; y < h * 0.78; y += h * 0.06) g.fillRect(w * 0.82, y, w * 0.08 + 8, 6);
  },
};

const stormProps: Record<string, Drawer> = {
  rod: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    const s = w * 0.3;
    // A lattice tower seen from straight above: squares of girders with cross braces
    g.lineStyle(ink * 1.2, 0x5a6268).strokeRect(cx - s, cy - s, s * 2, s * 2);
    g.lineStyle(ink * 0.7, 0x7a8288).lineBetween(cx - s, cy - s, cx + s, cy + s).lineBetween(cx + s, cy - s, cx - s, cy + s);
    g.lineStyle(ink, 0x6a7276).strokeRect(cx - s * 0.55, cy - s * 0.55, s * 1.1, s * 1.1);
    // The rod's tip, crackling with a spark
    g.fillStyle(0xfff3a0, 0.25).fillCircle(cx, cy, w * 0.17);
    g.fillStyle(0xfff3a0, 0.5).fillCircle(cx, cy, w * 0.09);
    g.fillStyle(0xd8dee2).fillCircle(cx, cy, w * 0.045);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.045);
    g.lineStyle(ink * 0.5, 0xfff3a0);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + 0.4;
      g.strokePoints([v(cx + Math.cos(a) * w * 0.07, cy + Math.sin(a) * w * 0.07), v(cx + Math.cos(a + 0.3) * w * 0.12, cy + Math.sin(a + 0.3) * w * 0.12), v(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16)], false);
    }
  },
  dish: (g, w, h, ink) => {
    g.fillStyle(0x4a4e52).fillRect(w * 0.45, h * 0.5, w * 0.1, h * 0.32);
    g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.45, h * 0.5, w * 0.1, h * 0.32);
    g.fillStyle(0xc8ccd0).fillEllipse(w * 0.48, h * 0.44, w * 0.62, h * 0.44);
    g.lineStyle(ink, INK).strokeEllipse(w * 0.48, h * 0.44, w * 0.62, h * 0.44);
    g.fillStyle(0x9aa0a6).fillEllipse(w * 0.5, h * 0.46, w * 0.46, h * 0.3);
    g.lineStyle(ink * 0.8, 0x5a6268).lineBetween(w * 0.5, h * 0.46, w * 0.66, h * 0.28);
    g.fillStyle(0x5a6268).fillCircle(w * 0.66, h * 0.28, w * 0.035);
    // A big crack where it fell over
    g.lineStyle(ink * 0.6, INK).strokePoints([v(w * 0.28, h * 0.36), v(w * 0.36, h * 0.42), v(w * 0.33, h * 0.48), v(w * 0.42, h * 0.55)], false);
  },
  fence: (g, w, h, ink) => {
    // A fallen chain-link fence, bent in the middle
    const posts = [v(w * 0.08, h * 0.3), v(w * 0.38, h * 0.36), v(w * 0.62, h * 0.52), v(w * 0.92, h * 0.58)];
    const d = v(-w * 0.03, h * 0.2); // how far the mesh reaches from the top rail
    for (let i = 0; i < posts.length - 1; i++) {
      const a = posts[i];
      const b = posts[i + 1];
      const at = (t: number, down = 0) => v(a.x + (b.x - a.x) * t + d.x * down, a.y + (b.y - a.y) * t + d.y * down);
      g.fillStyle(0x6a6e70, 0.35).fillPoints([at(0), at(1), at(1, 1), at(0, 1)], true);
      g.lineStyle(Math.max(1, ink * 0.35), 0xb8c0c4, 0.9);
      for (let k = 0; k < 6; k++) {
        const t = k / 6;
        g.lineBetween(at(t).x, at(t).y, at(t + 1 / 6, 1).x, at(t + 1 / 6, 1).y);
        g.lineBetween(at(t + 1 / 6).x, at(t + 1 / 6).y, at(t, 1).x, at(t, 1).y);
      }
      g.lineStyle(ink * 0.8, 0x8a9094).lineBetween(at(0).x, at(0).y, at(1).x, at(1).y);
      g.lineBetween(at(0, 1).x, at(0, 1).y, at(1, 1).x, at(1, 1).y);
    }
    for (const p of posts) {
      g.fillStyle(0x5a6268).fillCircle(p.x, p.y, w * 0.03);
      g.lineStyle(ink * 0.6, INK).strokeCircle(p.x, p.y, w * 0.03);
    }
  },
  heap: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    g.fillStyle(lighten(0x55574c, 14)).fillEllipse(w / 2, h * 0.56, w * 0.9, h * 0.66);
    g.fillStyle(0x26303a).fillEllipse(w / 2, h * 0.56, w * 0.84, h * 0.6);
    g.fillStyle(0x6c8090, 0.5).fillEllipse(w * 0.3, h * 0.74, w * 0.2, h * 0.04);
    const pile = Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      const r = w * (0.2 + rand() * 0.1);
      return v(w / 2 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r * 0.8);
    });
    g.fillStyle(0x5a5e60).fillPoints(pile, true);
    g.lineStyle(ink, INK).strokePoints(pile, true);
    // Junk sticking out of the pile
    const junk = [0x8a8f96, 0x7a4a34, 0x5a6268, 0xa8b0b4, 0x6a7a80, 0x8a4a3a];
    for (let i = 0; i < 6; i++) {
      const piece = turnedRect(w * (0.36 + rand() * 0.28), h * (0.38 + rand() * 0.24), w * (0.08 + rand() * 0.1), w * 0.06, rand() * Math.PI);
      g.fillStyle(junk[i]).fillPoints(piece, true);
      g.lineStyle(ink * 0.6, INK).strokePoints(piece, true);
    }
    g.fillStyle(0x2b2530).fillCircle(w * 0.6, h * 0.4, w * 0.07);
    g.fillStyle(0x5a5e60).fillCircle(w * 0.6, h * 0.4, w * 0.03);
  },
  tower: (g, w, h, ink) => {
    // A radio tower that blew over: a long tapering lattice lying on its side
    const a = v(w * 0.14, h * 0.76);
    const b = v(w * 0.88, h * 0.24);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const n = v(-(b.y - a.y) / len, (b.x - a.x) / len); // sideways from the tower
    const at = (t: number, side: number) => {
      const width = w * 0.08 * (1 - t * 0.6);
      return v(a.x + (b.x - a.x) * t + n.x * width * side, a.y + (b.y - a.y) * t + n.y * width * side);
    };
    g.fillStyle(0x3a3e42, 0.35).fillPoints([at(0, 1.2), at(1, 1.2), at(1, -1.2), at(0, -1.2)].map((p) => v(p.x + 10, p.y + 12)), true);
    g.lineStyle(ink * 0.6, 0x9aa0a6);
    for (let k = 0; k < 10; k++) g.lineBetween(at(k / 10, k % 2 ? 1 : -1).x, at(k / 10, k % 2 ? 1 : -1).y, at((k + 1) / 10, k % 2 ? -1 : 1).x, at((k + 1) / 10, k % 2 ? -1 : 1).y);
    g.lineStyle(ink, 0x6a7276).lineBetween(at(0, 1).x, at(0, 1).y, at(1, 1).x, at(1, 1).y).lineBetween(at(0, -1).x, at(0, -1).y, at(1, -1).x, at(1, -1).y);
    // Its concrete foot, ripped out of the ground
    const foot = turnedRect(a.x, a.y, w * 0.18, w * 0.18, Math.atan2(b.y - a.y, b.x - a.x));
    g.fillStyle(0x6a6a66).fillPoints(foot, true);
    g.lineStyle(ink, INK).strokePoints(foot, true);
    // The little red light at the top still blinks... sort of
    g.fillStyle(0xff4a4a, 0.3).fillCircle(b.x, b.y, w * 0.06);
    g.fillStyle(0xff4a4a).fillCircle(b.x, b.y, w * 0.03);
  },
};

const foundryProps: Record<string, Drawer> = {
  stack: (g, w, h, ink) => {
    const cx = w * 0.44;
    const cy = h * 0.56;
    g.fillStyle(0x6a4a40).fillCircle(cx, cy, w * 0.3);
    g.lineStyle(ink * 0.5, darken(0x6a4a40, 25));
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      g.lineBetween(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * w * 0.22, cx + Math.cos(a) * w * 0.3, cy + Math.sin(a) * w * 0.3);
    }
    g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.3);
    g.fillStyle(0x2e2a33).fillCircle(cx, cy, w * 0.22); // soot
    g.fillStyle(0x0c0912).fillCircle(cx, cy, w * 0.15); // the hole
    g.fillStyle(0xff7a2a, 0.35).fillCircle(cx, cy, w * 0.09); // the fire far below
    // Puffs of smoke drifting away
    for (const [x, y, r] of [[0.6, 0.42, 0.1], [0.7, 0.3, 0.13], [0.8, 0.17, 0.15]]) g.fillStyle(0x9a9aa0, 0.5).fillCircle(w * x, h * y, w * r);
  },
  crusher: (g, w, h, ink) => {
    g.fillStyle(0x4a4250).fillRoundedRect(w * 0.08, h * 0.2, w * 0.84, h * 0.6, 14);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.08, h * 0.2, w * 0.84, h * 0.6, 14);
    g.fillStyle(0x2e2a33).fillRect(w * 0.3, h * 0.28, w * 0.4, h * 0.44);
    // A squashed car waiting its turn
    g.fillStyle(0xd04a3a).fillRoundedRect(w * 0.35, h * 0.36, w * 0.3, h * 0.28, 8);
    g.fillStyle(0x8fd8ff).fillRect(w * 0.39, h * 0.42, w * 0.22, h * 0.05).fillRect(w * 0.39, h * 0.53, w * 0.22, h * 0.05);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(w * 0.35, h * 0.36, w * 0.3, h * 0.28, 8);
    // The two heavy jaws
    hazard(g, w * 0.16, h * 0.26, w * 0.13, h * 0.48);
    hazard(g, w * 0.71, h * 0.26, w * 0.13, h * 0.48);
    g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.16, h * 0.26, w * 0.13, h * 0.48).strokeRect(w * 0.71, h * 0.26, w * 0.13, h * 0.48);
    g.fillStyle(0xa8b0b4).fillRect(w * 0.1, h * 0.46, w * 0.06, h * 0.08).fillRect(w * 0.84, h * 0.46, w * 0.06, h * 0.08);
  },
  conveyor: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    g.fillStyle(0x5a6268).fillRect(w * 0.25, h * 0.06, w * 0.07, h * 0.88).fillRect(w * 0.68, h * 0.06, w * 0.07, h * 0.88);
    g.fillStyle(0x2e2a33).fillRect(w * 0.32, h * 0.08, w * 0.36, h * 0.84);
    g.fillStyle(0x4a4250);
    for (let y = h * 0.1; y < h * 0.9; y += h * 0.05) g.fillRect(w * 0.32, y, w * 0.36, 4);
    g.lineStyle(ink, INK).strokeRect(w * 0.25, h * 0.06, w * 0.5, h * 0.88);
    // Scrap riding along to the furnace
    for (let i = 0; i < 4; i++) {
      const piece = turnedRect(w * (0.42 + rand() * 0.16), h * (0.18 + i * 0.2), w * 0.12, w * 0.09, rand() * Math.PI);
      g.fillStyle([STEEL, 0x7a4a34, 0xa8b0b4, 0x6a7a80][i]).fillPoints(piece, true);
      g.lineStyle(ink * 0.6, INK).strokePoints(piece, true);
    }
  },
  barrels: (g, w, h, ink) => {
    for (const [x, y, c] of [[0.36, 0.34, 0x3a6a8a], [0.62, 0.32, 0x8a4a3a], [0.3, 0.6, 0x5a6a3a], [0.57, 0.6, 0], [0.8, 0.52, 0x3a6a8a]]) {
      const r = w * 0.12;
      if (c === 0) {
        // This one is glowing hot
        g.fillStyle(0xff7a2a, 0.3).fillCircle(w * x, h * y, r * 1.6);
        g.fillStyle(0xff8a3a).fillCircle(w * x, h * y, r);
        g.fillStyle(0xffd060).fillCircle(w * x, h * y, r * 0.55);
      } else {
        g.fillStyle(c).fillCircle(w * x, h * y, r);
        g.lineStyle(ink * 0.6, lighten(c, 20)).strokeCircle(w * x, h * y, r * 0.75);
        g.fillStyle(darken(c, 25)).fillCircle(w * (x + 0.04), h * (y - 0.03), r * 0.16); // the cap
      }
      g.lineStyle(ink * 0.8, INK).strokeCircle(w * x, h * y, r);
    }
  },
  warning: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(0x4a4250).fillCircle(cx, cy, w * 0.2);
    // A yellow-and-black ring around the post
    for (let k = 0; k < 12; k++) {
      g.lineStyle(ink * 1.4, k % 2 ? HAZARD_BLACK : HAZARD_YELLOW);
      g.beginPath();
      g.arc(cx, cy, w * 0.2, (k / 12) * Math.PI * 2, ((k + 1) / 12) * Math.PI * 2);
      g.strokePath();
    }
    // The red beacon in its little cage (the game makes it blink)
    g.fillStyle(0xff3a3a).fillCircle(cx, cy, w * 0.1);
    g.fillStyle(0xffb0b0).fillCircle(cx - w * 0.03, cy - w * 0.03, w * 0.03);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy, w * 0.1);
    g.lineBetween(cx - w * 0.1, cy, cx + w * 0.1, cy).lineBetween(cx, cy - w * 0.1, cx, cy + w * 0.1);
  },
  crane: (g, w, h, ink) => {
    // A beam across the top, with a trolley and a crate hanging under it
    g.fillStyle(0x4a4250).fillRect(w * 0.04, h * 0.26, w * 0.92, h * 0.1);
    g.lineStyle(ink * 0.6, 0x7a7088);
    for (let k = 0; k < 9; k++) g.lineBetween(w * (0.04 + k * 0.1), h * 0.26, w * (0.09 + k * 0.1), h * 0.36);
    g.lineStyle(ink, INK).strokeRect(w * 0.04, h * 0.26, w * 0.92, h * 0.1);
    hazard(g, w * 0.04, h * 0.26, w * 0.06, h * 0.1);
    g.fillStyle(0x2e2a33).fillRect(w * 0.52, h * 0.24, w * 0.16, h * 0.14);
    g.lineStyle(ink * 0.5, 0x1b1527).lineBetween(w * 0.6, h * 0.36, w * 0.6, h * 0.5);
    g.fillStyle(0x000000, 0.25).fillRect(w * 0.52, h * 0.56, w * 0.22, w * 0.22); // the crate's shadow
    g.fillStyle(0x9a6a3a).fillRect(w * 0.49, h * 0.5, w * 0.22, w * 0.22);
    g.lineStyle(ink * 0.5, 0x5a3a20);
    for (let k = 1; k < 4; k++) g.lineBetween(w * 0.49, h * 0.5 + w * 0.055 * k, w * 0.71, h * 0.5 + w * 0.055 * k);
    g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.49, h * 0.5, w * 0.22, w * 0.22);
  },
};

/** Turns `{ boulder: draw }` into `{ 'prop-canyon-boulder': draw }`. */
function propKeys(area: string, drawers: Record<string, Drawer>): Record<string, Drawer> {
  return Object.fromEntries(Object.entries(drawers).map(([name, draw]) => [`prop-${area}-${name}`, draw]));
}

/** Every level-look picture, by its asset key. */
export const LEVEL_LOOKS: Record<string, Drawer> = {
  'bg-canyon-far': drawCanyonGround,
  'bg-storm-far': drawStormGround,
  'bg-foundry-far': drawFoundryGround,
  'bg-foundry-mid': drawFoundryMid,
  ...propKeys('canyon', canyonProps),
  ...propKeys('storm', stormProps),
  ...propKeys('foundry', foundryProps),
};
