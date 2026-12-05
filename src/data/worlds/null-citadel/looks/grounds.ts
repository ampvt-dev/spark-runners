/**
 * NULL CITADEL GROUNDS: the far layers (they repeat top to bottom) and the
 * see-through middle layers, all drawn by code.
 *
 *   Polished Halls  → shiny checker floors, a dark violet carpet with gold trim
 *   Conveyor Works  → conveyor belts full of boxes, a dark metal walkway
 *   The Clock Tower → giant brass gears under glass, a carpet bridge
 *   The Throne Room → marble with gold squares, the widest carpet of all
 *
 * Every ground keeps a dark, calm lane down the middle.
 * Grounds repeat forever, so nothing may stop at a tile's edge: patterns use
 * whole numbers of repeats from top to bottom, and wrapY() draws edge things
 * twice. Random numbers are picked BEFORE wrapY(), so both copies match.
 */
import { type G, INK, hazard, seeded, v, wrapY } from '../../../../game/drawKit';
import { BELT, BRASS, BRASS_DARK, CARPET, FLOOR, FLOOR_DARK, GOLD, PAPER, STEEL, VIOLET, VIOLET_DEEP, cog, mix } from './kit';

/** Tiles from top to bottom on every ground (1152 / 18 = 64 units a tile). */
const ROWS = 18;

/** The dark carpet down the middle, from `left` to `right` (shares of the width), with gold trim. */
function carpet(g: G, w: number, h: number, left: number, right: number): void {
  const x0 = w * left;
  const x1 = w * right;
  g.fillStyle(CARPET).fillRect(x0, 0, x1 - x0, h);
  // A very faint diamond pattern, so it reads as fabric but stays calm
  const step = h / 12;
  g.lineStyle(2, VIOLET, 0.07);
  for (let y = 0; y < h; y += step) {
    const cx = (x0 + x1) / 2;
    g.strokePoints([v(cx, y), v(cx + step * 0.4, y + step / 2), v(cx, y + step), v(cx - step * 0.4, y + step / 2)], true);
  }
  // Gold trim: a thick line and a thin one along each side
  for (const [x, dir] of [[x0, 1], [x1, -1]] as const) {
    g.fillStyle(GOLD).fillRect(dir > 0 ? x : x - 6, 0, 6, h);
    g.fillStyle(VIOLET_DEEP).fillRect(dir > 0 ? x + 12 : x - 16, 0, 4, h);
  }
}

/** Checker floor tiles from the outside edge in, on both sides, up to `reach` (a share of the width). */
function checker(g: G, w: number, h: number, reach: number, light: number, dark: number): void {
  const size = h / ROWS;
  const cols = Math.ceil((w * reach) / size);
  g.fillStyle(light).fillRect(0, 0, w, h);
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < cols; col++) {
      if ((row + col) % 2 === 0) continue;
      g.fillStyle(dark).fillRect(col * size, row * size, size, size);
      g.fillRect(w - (col + 1) * size, row * size, size, size); // the mirror tile on the right
    }
  }
}

// ---------------------------------------------------------------------------
// Far layers
// ---------------------------------------------------------------------------

/** Polished Halls: shiny checker floors at the edges, the dark carpet in the middle. */
export function drawHallsGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  checker(g, w, h, 0.32, FLOOR, FLOOR_DARK);
  // Polish: soft slanted shine streaks on the floor
  for (let i = 0; i < 26; i++) {
    const x = rand() < 0.5 ? rand() * w * 0.26 : w - rand() * w * 0.26;
    const y = rand() * h;
    const len = 40 + rand() * 60;
    wrapY(h, y, len, (yy) => g.lineStyle(5, 0xffffff, 0.22).lineBetween(x - len * 0.4, yy + len * 0.4, x + len * 0.4, yy - len * 0.4));
  }
  // A dark baseboard between the floor and the carpet
  g.fillStyle(mix(FLOOR_DARK, CARPET, 0.6)).fillRect(w * 0.29, 0, w * 0.02, h).fillRect(w * 0.69, 0, w * 0.02, h);
  carpet(g, w, h, 0.31, 0.69);
}

/** Conveyor Works: two belts of boxes down each side, a dark metal walkway in the middle. */
export function drawConveyorGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(mix(STEEL, CARPET, 0.35)).fillRect(0, 0, w, h);
  // The walkway: dark metal with a faint diamond-plate pattern
  const lane0 = w * 0.3;
  const lane1 = w * 0.7;
  g.fillStyle(0x1e1a2c).fillRect(lane0, 0, lane1 - lane0, h);
  g.fillStyle(0xffffff, 0.04);
  for (let row = 0; row < ROWS * 2; row++) {
    for (let x = lane0 + 20; x < lane1 - 10; x += 40) g.fillRect(x + (row % 2) * 20, row * (h / (ROWS * 2)) + 8, 12, 4);
  }
  // Two belts each side: dark rubber with rollers, yellow-and-black edges
  const belts = [0.02, 0.15];
  for (const b of belts) {
    for (const side of [0, 1]) {
      const x = side === 0 ? w * b : w - w * b - w * 0.11;
      g.fillStyle(BELT).fillRect(x, 0, w * 0.11, h);
      g.lineStyle(2, 0x000000, 0.25);
      for (let row = 0; row < ROWS * 2; row++) g.lineBetween(x, row * (h / (ROWS * 2)), x + w * 0.11, row * (h / (ROWS * 2)));
      hazard(g, x - 8, 0, 8, h);
      hazard(g, x + w * 0.11, 0, 8, h);
    }
  }
  // Boxes riding the belts, neatly lined up (cardboard, with tape)
  for (let i = 0; i < 26; i++) {
    const b = belts[i % 2];
    const side = rand() < 0.5 ? 0 : 1;
    const bw = w * (0.06 + rand() * 0.03);
    const x = (side === 0 ? w * b : w - w * b - w * 0.11) + (w * 0.11 - bw) / 2;
    const y = rand() * h;
    wrapY(h, y, bw, (yy) => {
      g.fillStyle(0xc8955a).fillRect(x, yy - bw / 2, bw, bw);
      g.fillStyle(0xe8d0a0).fillRect(x + bw * 0.42, yy - bw / 2, bw * 0.16, bw);
      g.lineStyle(ink * 0.5, INK).strokeRect(x, yy - bw / 2, bw, bw);
    });
  }
}

/** The Clock Tower: giant brass gears under a glass floor at the edges, a carpet bridge in the middle. */
export function drawClockGround(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  g.fillStyle(0x2a2036).fillRect(0, 0, w, h);
  // Gears of all sizes, deep under the glass, along both edges
  for (let i = 0; i < 16; i++) {
    const r = w * (0.06 + rand() * 0.08);
    const x = rand() < 0.5 ? rand() * w * 0.2 : w - rand() * w * 0.2;
    const y = rand() * h;
    const teeth = 10 + Math.floor(rand() * 8);
    const turn = rand() * 6;
    const color = mix(rand() < 0.5 ? BRASS : BRASS_DARK, 0x2a2036, 0.3);
    wrapY(h, y, r, (yy) => cog(g, x, yy, r, teeth, ink * 0.6, color, turn, 5));
  }
  // The glass on top: slanted shine lines
  for (let i = 0; i < 20; i++) {
    const x = rand() < 0.5 ? rand() * w * 0.28 : w - rand() * w * 0.28;
    const y = rand() * h;
    wrapY(h, y, 60, (yy) => g.lineStyle(4, 0xffffff, 0.12).lineBetween(x - 30, yy + 30, x + 30, yy - 30));
  }
  // Brass rails each side of the bridge
  g.fillStyle(BRASS).fillRect(w * 0.29, 0, w * 0.015, h).fillRect(w * 0.695, 0, w * 0.015, h);
  carpet(g, w, h, 0.305, 0.695);
}

/** The Throne Room: marble with gold squares at the edges, the widest, darkest carpet in the middle. */
export function drawThroneGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const marble = mix(PAPER, FLOOR, 0.35);
  g.fillStyle(marble).fillRect(0, 0, w, h);
  // Gold inlay squares, in perfect rows (of course)
  const size = (h / ROWS) * 2;
  g.lineStyle(3, GOLD, 0.6);
  for (let row = 0; row < ROWS / 2; row++) {
    for (let col = 0; col < 2; col++) {
      g.strokeRect(col * size + 10, row * size + 10, size - 20, size - 20);
      g.strokeRect(w - (col + 1) * size + 10, row * size + 10, size - 20, size - 20);
    }
  }
  // Soft marble veins
  for (let i = 0; i < 18; i++) {
    const x = rand() < 0.5 ? rand() * w * 0.24 : w - rand() * w * 0.24;
    const y = rand() * h;
    const bend = (rand() - 0.5) * 40;
    wrapY(h, y, 50, (yy) => g.lineStyle(2, FLOOR_DARK, 0.35).strokePoints([v(x - 40, yy - 30), v(x + bend, yy), v(x + 40, yy + 30)], false));
  }
  carpet(g, w, h, 0.26, 0.74);
}

// ---------------------------------------------------------------------------
// Middle layers (see-through, only at the edges)
// ---------------------------------------------------------------------------

/** Rows of polished pillars with violet velvet ropes between them, hugging both edges. */
export function drawPillarsMid(g: G, w: number, h: number, ink: number): void {
  const count = 6;
  const r = w * 0.045;
  for (const x of [w * 0.07, w * 0.93]) {
    for (let i = 0; i < count; i++) {
      const y = (i * h) / count;
      // The rope dips down to the next pillar
      wrapY(h, y, h / count + r, (yy) => {
        const next = yy + h / count;
        g.lineStyle(7, VIOLET_DEEP).strokePoints([v(x, yy), v(x + (x < w / 2 ? 14 : -14), (yy + next) / 2), v(x, next)], false);
      });
      wrapY(h, y, r * 1.3, (yy) => {
        g.fillStyle(0x000000, 0.25).fillCircle(x + r * 0.3, yy + r * 0.3, r * 1.15); // shadow
        g.fillStyle(BRASS_DARK).fillCircle(x, yy, r * 1.15); // the base
        g.fillStyle(PAPER).fillCircle(x, yy, r);
        g.fillStyle(0xffffff, 0.8).fillCircle(x - r * 0.3, yy - r * 0.3, r * 0.45);
        g.lineStyle(ink * 0.6, INK).strokeCircle(x, yy, r * 1.15);
        g.fillStyle(GOLD).fillCircle(x, yy, r * 0.25); // a gold knob on top
      });
    }
  }
}

/** Huge brass gears and clock hands poking in from both edges. */
export function drawClockMid(g: G, w: number, h: number, ink: number): void {
  const count = 3;
  for (let i = 0; i < count; i++) {
    const r = w * 0.15;
    const yLeft = (i * h) / count;
    const yRight = yLeft + h / (count * 2);
    wrapY(h, yLeft, r, (yy) => cog(g, -w * 0.02, yy, r, 16, ink, BRASS, i * 0.3, 6));
    wrapY(h, yRight, r, (yy) => cog(g, w * 1.02, yy, r, 16, ink, BRASS_DARK, i * 0.5, 6));
  }
  // Long clock hands reaching in a little, between the gears
  for (let i = 0; i < count; i++) {
    const y = (i * h) / count + h / (count * 4);
    wrapY(h, y, 30, (yy) => {
      g.fillStyle(INK).fillRect(0, yy - 9, w * 0.17, 18);
      g.fillStyle(GOLD).fillRect(0, yy - 5, w * 0.16, 10);
      g.fillStyle(INK).fillRect(w * 0.83, yy + h / (count * 2) - 9, w * 0.17, 18);
      g.fillStyle(GOLD).fillRect(w * 0.84, yy + h / (count * 2) - 5, w * 0.16, 10);
    });
  }
}
