/**
 * FAR RIFT GROUNDS: the far layers (768 × 1152, they repeat top to bottom)
 * and the see-through middle layer, all drawn by code.
 *
 *   The Tear         → violet void, floating crystal bits, faint cracks of light at the edges
 *   Channel Snow     → TV snow thick at the edges, fading to a dark middle
 *   Buffer Zone      → pale blue void, half-drawn crystals, chunky pixels, dotted rings
 *   The Signal       → darkest violet, bright white-hot cracks down both edges
 *   Middle layer     → jagged crystal shards and broken rock along both edges
 *
 * Every ground keeps a dark, calm lane down the middle.
 * Grounds repeat forever, so nothing may stop at a tile's edge: wiggles use
 * whole numbers of repeats (wave()), and wrapY() draws edge things twice.
 * Random numbers are picked BEFORE wrapY(), so both copies match exactly.
 */
import { type G, INK, darken, seeded, wave, wrapY } from '../../../../game/drawKit';
import {
  CRYSTAL,
  CRYSTAL_LIGHT,
  RIFT,
  RIFT_WHITE,
  SNOW,
  TAU,
  VOID,
  VOID_EDGE,
  crystal,
  edgeBand,
  glowLine,
  laneGround,
  loadingDots,
  mix,
  nearEdge,
  zigzag,
} from './kit';

/** Tiny stars sprinkled everywhere (very faint in the middle lane). */
function stars(g: G, w: number, h: number, rand: () => number, count: number): void {
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const middle = Math.abs(x - w / 2) < w * 0.2;
    const r = 1 + rand() * 1.5;
    wrapY(h, y, r, (yy) => g.fillStyle(RIFT_WHITE, middle ? 0.15 : 0.5).fillCircle(x, yy, r));
  }
}

/** Long zig-zag cracks running the whole tile, near one edge (they join up across tiles). */
function edgeCracks(g: G, w: number, h: number, rand: () => number, count: number, reach: number, width: number, alpha: number): void {
  for (let i = 0; i < count; i++) {
    const x = nearEdge(w, rand, reach);
    const pts = zigzag(x, 0, h, 18, 16, rand);
    glowLine(g, pts, width, alpha);
  }
}

// ---------------------------------------------------------------------------
// Far layers
// ---------------------------------------------------------------------------

/** The Tear: the violet void with crystal bits and faint cracks of light at the edges. */
export function drawTearGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, VOID_EDGE, VOID, 0.06, 0.32);
  stars(g, w, h, rand, 120);
  edgeCracks(g, w, h, rand, 4, 0.14, 4, 0.6);
  // Little floating crystal bits near the edges
  for (let i = 0; i < 26; i++) {
    const x = nearEdge(w, rand, 0.22);
    const y = rand() * h;
    const length = 14 + rand() * 22;
    const a = rand() * TAU;
    wrapY(h, y, length * 1.4, (yy) => {
      g.fillStyle(0x000000, 0.25).fillCircle(x + 6, yy + 8, length * 0.4); // soft shadow
      crystal(g, x, yy, length, length * 0.45, a, ink * 0.6);
    });
  }
}

/** Channel Snow: TV snow thick at the edges, thinning out toward a dark middle. */
export function drawSnowGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x4a4468, 0x1c1834, 0.05, 0.3);
  // Specks: lots at the edges, a few in between, almost none in the middle
  for (let i = 0; i < 2400; i++) {
    const fromEdge = Math.pow(rand(), 2.2) * 0.42; // most specks land close to an edge
    const x = rand() < 0.5 ? fromEdge * w : w - fromEdge * w;
    const y = rand() * h;
    const s = 2 + rand() * 4;
    const alpha = 0.55 * (1 - fromEdge / 0.42);
    const color = rand() < 0.6 ? SNOW : RIFT_WHITE;
    wrapY(h, y, s, (yy) => g.fillStyle(color, alpha).fillRect(x, yy, s, s));
  }
  // Soft scan lines across the edges, like an old TV
  for (let k = 0; k < 48; k++) {
    const y = (k + 0.5) * (h / 48);
    g.fillStyle(SNOW, 0.08).fillRect(0, y, w * 0.24, 3).fillRect(w * 0.76, y, w * 0.24, 3);
  }
}

/** Buffer Zone: a pale blue void that never finished loading: outlines, chunky pixels, dotted rings. */
export function drawBufferGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x3a4a80, 0x182042, 0.06, 0.3);
  // Half-drawn crystals: just dotted outlines
  for (let i = 0; i < 18; i++) {
    const x = nearEdge(w, rand, 0.2);
    const y = rand() * h;
    const length = 30 + rand() * 30;
    const tilt = (rand() - 0.5) * 0.8;
    wrapY(h, y, length, (yy) => {
      g.lineStyle(ink * 0.6, CRYSTAL_LIGHT, 0.5);
      const top = { x: x + Math.sin(tilt) * length, y: yy - length };
      for (let k = 0; k < 6; k += 2) {
        // Every other dash of the outline: it's still loading!
        const t1 = k / 6;
        const t2 = (k + 1) / 6;
        g.lineBetween(x - 12 + (top.x - x + 12) * t1, yy + (top.y - yy) * t1, x - 12 + (top.x - x + 12) * t2, yy + (top.y - yy) * t2);
        g.lineBetween(x + 12 + (top.x - x - 12) * t1, yy + (top.y - yy) * t1, x + 12 + (top.x - x - 12) * t2, yy + (top.y - yy) * t2);
      }
    });
  }
  // Chunky blurry pixels
  for (let i = 0; i < 70; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const s = 10 + Math.floor(rand() * 3) * 8;
    const color = [CRYSTAL, RIFT, CRYSTAL_LIGHT][i % 3];
    wrapY(h, y, s, (yy) => g.fillStyle(color, 0.35).fillRect(x, yy, s, s));
  }
  // Dotted "please wait" rings
  for (let i = 0; i < 6; i++) {
    const x = nearEdge(w, rand, 0.14);
    const y = rand() * h;
    const r = 26 + rand() * 14;
    const lit = 3 + Math.floor(rand() * 5);
    wrapY(h, y, r + 8, (yy) => loadingDots(g, x, yy, r, 5, 8, 0, lit));
  }
}

/** The Signal: the heart of the rift. Darkest violet, white-hot cracks down both edges. */
export function drawSignalGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x2a1c58, 0x0c0820, 0.05, 0.3);
  stars(g, w, h, rand, 60);
  // A soft glow band hugging each edge
  for (const side of [0, 1]) {
    const p = rand() * TAU;
    edgeBand(g, w, h, side, (y) => w * 0.09 + wave(h, y, 14, 3, p), RIFT, 0.12);
  }
  // Big bright cracks, then thinner ones
  edgeCracks(g, w, h, rand, 4, 0.1, 7, 1);
  edgeCracks(g, w, h, rand, 6, 0.2, 3, 0.6);
  // Sparks jumping off the cracks
  for (let i = 0; i < 40; i++) {
    const x = nearEdge(w, rand, 0.18);
    const y = rand() * h;
    const r = 2 + rand() * 3;
    wrapY(h, y, r, (yy) => g.fillStyle(RIFT_WHITE, 0.8).fillRect(x - r / 2, yy - r * 1.5, r, r * 3));
  }
  // A few crystal shards right at the edge
  for (let i = 0; i < 10; i++) {
    const x = nearEdge(w, rand, 0.08);
    const y = rand() * h;
    const length = 26 + rand() * 20;
    const a = x < w / 2 ? -0.3 + rand() * 0.6 : Math.PI - 0.3 + rand() * 0.6; // they point in, toward the middle
    wrapY(h, y, length, (yy) => crystal(g, x, yy, length, length * 0.4, a, ink * 0.6, darken(CRYSTAL, 10)));
  }
}

// ---------------------------------------------------------------------------
// Middle layer (see-through)
// ---------------------------------------------------------------------------

/** Jagged crystal shards and broken rock floating along both edges, lit blue-violet. */
export function drawRiftMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    // A jagged rock wall: a smooth wave plus a sharp saw-tooth
    const reach = (y: number) => w * 0.1 + wave(h, y, 18, 2, p1) + Math.abs(wave(h, y, 12, 11, p2));
    edgeBand(g, w, h, side, (y) => reach(y) + 22, 0x000000, 0.35); // its shadow
    const edge = edgeBand(g, w, h, side, reach, 0x2c2458); // dark rock
    edgeBand(g, w, h, side, (y) => reach(y) * 0.55, mix(0x2c2458, RIFT, 0.25)); // its lit top
    g.lineStyle(ink * 0.6, INK, 0.9).strokePoints(edge, false);

    // Crystals sticking out of the wall toward the middle (12 fit the tile exactly)
    for (let k = 0; k < 12; k++) {
      const y = (k + 0.5) * (h / 12);
      const x = X(reach(y) - 8);
      const length = 34 + ((k * 13) % 26);
      const a = (side === 0 ? 0 : Math.PI) + (k % 2 ? -0.5 : -0.15) * (side === 0 ? 1 : -1);
      wrapY(h, y, length + 10, (yy) => crystal(g, x, yy, length, length * 0.42, a, ink * 0.7));
    }
  }
}
