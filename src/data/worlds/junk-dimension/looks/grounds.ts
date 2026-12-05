/**
 * JUNK DIMENSION GROUNDS: the far layers (768 × 1152, they repeat top to
 * bottom) and the see-through middle layer, all drawn by code.
 *
 *   The void          → purple swirls and gold sparkles at the edges, a dark calm lane
 *   The giant drawer  → wooden boards at the edges, a dark felt lining in the middle
 *   Junk heaps (mid)  → piles of lost things hugging both edges, see-through in the middle
 *
 * Grounds repeat forever, so nothing may stop at a tile's edge: wrapY() draws
 * edge things twice. Random numbers are picked BEFORE wrapY(), so both copies match.
 */
import { type G, type Point, INK, seeded, v, wrapY } from '../../../../game/drawKit';
import { CLOTH, GOLD, GOLD_SOFT, LEATHER, SWIRL, TEAL, TAU, VOID, VOID_EDGE, WOOD, WOOD_DARK, laneGround, mix, nearEdge, polar, star } from './kit';

/** A curly spiral line around (cx, cy), out to radius r. */
function spiral(cx: number, cy: number, r: number, turns: number, start: number): Point[] {
  const pts: Point[] = [];
  const steps = Math.round(turns * 24);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push(polar(cx, cy, r * t, start + t * turns * TAU));
  }
  return pts;
}

/** The void: deep purple, swirly at the edges, with gold sparkles and faint floating junk. */
export function drawVoidGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, VOID_EDGE, VOID, 0.06, 0.32);

  // Big slow swirls near the edges
  for (let i = 0; i < 16; i++) {
    const x = nearEdge(w, rand, 0.22);
    const y = rand() * h;
    const r = 30 + rand() * 50;
    const turns = 1.5 + rand();
    const start = rand() * TAU;
    const color = i % 3 === 0 ? GOLD : SWIRL;
    wrapY(h, y, r, (yy) => g.lineStyle(4, color, i % 3 === 0 ? 0.35 : 0.6).strokePoints(spiral(x, yy, r, turns, start), false));
  }
  // Faint floating junk: sock and bolt shapes, dark against the purple
  for (let i = 0; i < 20; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const s = 10 + rand() * 12;
    const turn = rand() * TAU;
    wrapY(h, y, s * 2, (yy) => {
      g.fillStyle(mix(VOID, 0x000000, 0.3), 0.55);
      if (i % 2) g.fillRect(x - s * 0.4, yy - s, s * 0.8, s * 2); // a bolt
      else g.fillPoints([polar(x, yy, s, turn), polar(x, yy, s, turn + 2.2), polar(x, yy, s * 1.5, turn + 3.6), polar(x, yy, s, turn + 4.6)], true); // a sock-ish lump
    });
  }
  // Gold sparkles at the edges
  for (let i = 0; i < 40; i++) {
    const x = nearEdge(w, rand, 0.26);
    const y = rand() * h;
    const r = 4 + rand() * 7;
    const alpha = 0.4 + rand() * 0.3;
    wrapY(h, y, r, (yy) => g.fillStyle(GOLD_SOFT, alpha).fillPoints(star(x, yy, 4, r * 0.3, r), true));
  }
  // A few tiny specks in the calm lane (very faint)
  for (let i = 0; i < 30; i++) {
    const x = w * (0.32 + rand() * 0.36);
    const y = rand() * h;
    wrapY(h, y, 3, (yy) => g.fillStyle(0xffffff, 0.06).fillCircle(x, yy, 2));
  }
}

/** The Odd Sock Drawer: wooden boards at the edges, dark felt lining down the middle. */
export function drawDrawerGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, WOOD, 0x221634, 0.14, 0.34, 6);

  // The boards: long planks down both sides, with a dark gap between them
  for (const side of [0, 1]) {
    for (let k = 0; k < 3; k++) {
      const x = side === 0 ? w * (0.04 + k * 0.05) : w * (0.96 - k * 0.05);
      g.lineStyle(3, WOOD_DARK, 0.8).lineBetween(x, 0, x, h);
    }
    // The drawer's side wall: a darker strip at the very edge
    g.fillStyle(WOOD_DARK).fillRect(side === 0 ? 0 : w - w * 0.025, 0, w * 0.025, h);
  }
  // Wood grain: short wavy lines on the boards
  for (let i = 0; i < 60; i++) {
    const x = nearEdge(w, rand, 0.15);
    const y = rand() * h;
    const length = 20 + rand() * 40;
    wrapY(h, y, length, (yy) => g.lineStyle(2, WOOD_DARK, 0.35).strokePoints([v(x, yy), v(x + 3, yy + length * 0.5), v(x, yy + length)], false));
  }
  // Knots in the wood
  for (let i = 0; i < 8; i++) {
    const x = nearEdge(w, rand, 0.12);
    const y = rand() * h;
    wrapY(h, y, 10, (yy) => g.lineStyle(2, WOOD_DARK, 0.6).strokeEllipse(x, yy, 12, 20));
  }
  // Fluff and lint on the felt (soft, faint, so the lane stays calm)
  for (let i = 0; i < 26; i++) {
    const x = w * (0.2 + rand() * 0.6);
    const y = rand() * h;
    const r = 3 + rand() * 5;
    wrapY(h, y, r, (yy) => g.fillStyle(CLOTH, 0.12).fillCircle(x, yy, r));
  }
}

/** Junk heaps (see-through): piles of lost things hugging both edges. */
export function drawJunkMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const colors = [SWIRL, LEATHER, TEAL, CLOTH, mix(GOLD, VOID_EDGE, 0.4)];
  for (let i = 0; i < 70; i++) {
    const side = i % 2;
    const reach = w * (0.03 + rand() * 0.13);
    const x = side === 0 ? reach : w - reach;
    const y = rand() * h;
    const s = 16 + rand() * 22;
    const color = mix(colors[i % colors.length], VOID, 0.35); // dimmed, so it reads as far-ish
    const round = rand() < 0.4;
    const turn = rand() * TAU;
    wrapY(h, y, s * 1.4, (yy) => {
      if (round) {
        // Something round: a ball, a hat, a pot lid
        g.fillStyle(color).fillEllipse(x, yy, s * 2, s * 1.4);
        g.lineStyle(ink * 0.6, INK, 0.7).strokeEllipse(x, yy, s * 2, s * 1.4);
      } else {
        // Something boxy: a book, a crate, a broken toy
        const corners = [polar(x, yy, s, turn), polar(x, yy, s, turn + 1.6), polar(x, yy, s, turn + 3.1), polar(x, yy, s, turn + 4.7)];
        g.fillStyle(color).fillPoints(corners, true);
        g.lineStyle(ink * 0.6, INK, 0.7).strokePoints(corners, true);
      }
    });
  }
  // A gold rim of light along the inner side of the heaps
  for (let i = 0; i < 30; i++) {
    const side = i % 2;
    const x = side === 0 ? w * (0.14 + rand() * 0.04) : w * (0.86 - rand() * 0.04);
    const y = rand() * h;
    wrapY(h, y, 6, (yy) => g.fillStyle(GOLD_SOFT, 0.35).fillPoints(star(x, yy, 4, 2, 6), true));
  }
}
