/**
 * CORAL DEEP GROUNDS: the far layers (768 × 1152, they repeat top to bottom)
 * and the see-through middle layers, all drawn by code.
 *
 *   Glow Reef          → shallow teal edges with orange, purple, teal and yellow coral
 *   Kelp Forest        → dark green sea floor, mossy rocks and kelp roots
 *   Shipwreck Shoals   → pale sand, ripples, planks, coins and neat stone stacks
 *   The Bubbling Vents → black rock, glowing teal cracks and vent holes
 *
 * Every ground keeps a dark, calm lane of deep water down the middle.
 * Grounds repeat forever, so nothing may stop at a tile's edge: wiggles use
 * whole numbers of repeats (wave()), and wrapY() draws edge things twice.
 * Random numbers are picked BEFORE wrapY(), so both copies match exactly.
 */
import { type G, type Point, INK, crack, darken, mottle, seeded, strip, turnedRect, v, wave, wrapY } from '../../../../game/drawKit';
import {
  CORAL_ORANGE,
  CORAL_PURPLE,
  CORAL_TEAL,
  CORAL_YELLOW,
  FOAM,
  GLOW,
  GOLD,
  KELP,
  KELP_LIGHT,
  SAND,
  SEA,
  SEA_LIGHT,
  TAU,
  WOOD,
  edgeBand,
  laneGround,
  lump,
  mix,
  nearEdge,
} from './kit';

/** The four reef colors, taken in turn. (No pink: pink means robot bullets.) */
const REEF = [CORAL_ORANGE, CORAL_PURPLE, CORAL_TEAL, CORAL_YELLOW];

/** Moves a shape (drawn around 0, 0) to (x, y). */
const at = (pts: Point[], x: number, y: number) => pts.map((p) => v(p.x + x, p.y + y));

// ---------------------------------------------------------------------------
// Far layers
// ---------------------------------------------------------------------------

/** Glow Reef: shallow teal water over the reefs at the edges, deep blue in the middle. */
export function drawReefGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, SEA_LIGHT, SEA, 0.08, 0.32);

  // Sand ripples near the edges
  for (let i = 0; i < 50; i++) {
    const x = nearEdge(w, rand, 0.3);
    const y = rand() * h;
    const s = 14 + rand() * 16;
    wrapY(h, y, s, (yy) => g.lineStyle(3, 0x7fd0d0, 0.35).strokePoints([v(x - s, yy), v(x, yy - s * 0.3), v(x + s, yy)], false));
  }
  // Sunlight dancing on the floor: faint wobbly rings
  for (let i = 0; i < 40; i++) {
    const x = nearEdge(w, rand, 0.32);
    const y = rand() * h;
    const r = 10 + rand() * 18;
    wrapY(h, y, r, (yy) => g.lineStyle(2, 0xbffff6, 0.12).strokeEllipse(x, yy, r * 2, r * 1.4));
  }
  // A few tiny specks drifting in the deep lane (very faint, so it stays calm)
  for (let i = 0; i < 30; i++) {
    const x = w * (0.32 + rand() * 0.36);
    const y = rand() * h;
    wrapY(h, y, 3, (yy) => g.fillStyle(FOAM, 0.08).fillCircle(x, yy, 2));
  }

  // Coral clumps along both edges
  for (let i = 0; i < 46; i++) {
    const x = nearEdge(w, rand, 0.2);
    const y = rand() * h;
    const r = 16 + rand() * 26;
    const color = REEF[i % REEF.length];
    const outline = lump(rand, 0, 0, r, 0.9, 9);
    const dots = Array.from({ length: 5 }, () => v((rand() - 0.5) * r, (rand() - 0.5) * r * 0.8));
    wrapY(h, y, r * 1.4, (yy) => {
      g.fillStyle(SEA, 0.35).fillPoints(at(outline, x + 6, yy + 8), true); // shadow
      g.fillStyle(color).fillPoints(at(outline, x, yy), true);
      g.fillStyle(0xffffff, 0.22).fillEllipse(x - r * 0.3, yy - r * 0.3, r * 0.8, r * 0.5);
      for (const d of dots) g.fillStyle(darken(color, 18), 0.8).fillCircle(x + d.x, yy + d.y, r * 0.09);
    });
  }
}

/** Kelp Forest: a dark green sea floor with mossy rocks, kelp roots and pebbles. */
export function drawKelpGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const lane = 0x0c2630;
  laneGround(g, w, h, 0x2f5a48, lane, 0.06, 0.3);
  mottle(g, w, h, 0x24483e, rand, 30, 50);

  // Mossy rocks near the edges
  for (let i = 0; i < 18; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const r = 18 + rand() * 22;
    const rock = lump(rand, 0, 0, r, 0.8, 10);
    const moss = lump(rand, -r * 0.15, -r * 0.2, r * 0.6, 0.8, 8);
    wrapY(h, y, r * 1.3, (yy) => {
      g.fillStyle(0x000000, 0.25).fillPoints(at(rock, x + 6, yy + 8), true);
      g.fillStyle(0x4e5a60).fillPoints(at(rock, x, yy), true);
      g.fillStyle(KELP_LIGHT, 0.55).fillPoints(at(moss, x, yy), true);
    });
  }
  // Kelp roots: little dark-green tangles where the big kelp holds on
  for (let i = 0; i < 26; i++) {
    const x = nearEdge(w, rand, 0.2);
    const y = rand() * h;
    const arms = Array.from({ length: 5 }, () => rand() * TAU);
    wrapY(h, y, 26, (yy) => {
      for (const a of arms) g.lineStyle(4, darken(KELP, 10), 0.8).lineBetween(x, yy, x + Math.cos(a) * 22, yy + Math.sin(a) * 22);
      g.fillStyle(KELP).fillCircle(x, yy, 7);
    });
  }
  // Pebbles scattered everywhere (fewer and darker in the lane)
  for (let i = 0; i < 90; i++) {
    const inLane = i % 4 === 0;
    const x = inLane ? w * (0.32 + rand() * 0.36) : nearEdge(w, rand, 0.3);
    const y = rand() * h;
    const r = 2 + rand() * 4;
    const color = inLane ? mix(lane, 0x6a7a80, 0.25) : 0x7a8a90;
    wrapY(h, y, r, (yy) => g.fillStyle(color, 0.7).fillEllipse(x, yy, r * 2.2, r * 1.6));
  }
}

/** Shipwreck Shoals: pale sand with ripples, old planks, gold coins and neat stone stacks. */
export function drawWreckGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const lane = 0x5e6e78;
  laneGround(g, w, h, SAND, lane, 0.06, 0.32);

  // Sand ripples: wavy lines all the way across (faint in the lane)
  for (let k = 0; k < 24; k++) {
    const y0 = (k + 0.5) * (h / 24);
    const phase = rand() * TAU;
    const pts: Point[] = [];
    for (let x = 0; x <= w; x += 24) pts.push(v(x, y0 + Math.sin(x / 60 + phase) * 8));
    g.lineStyle(3, 0xffffff, 0.18).strokePoints(pts, false);
    g.lineStyle(3, darken(SAND, 14), 0.25).strokePoints(pts.map((p) => v(p.x, p.y + 4)), false);
  }
  // Old planks from broken ships
  for (let i = 0; i < 12; i++) {
    const x = nearEdge(w, rand, 0.24);
    const y = rand() * h;
    const angle = rand() * Math.PI;
    const len = 50 + rand() * 50;
    wrapY(h, y, len / 2 + 10, (yy) => {
      const plank = turnedRect(x, yy, len, 14, angle);
      g.fillStyle(WOOD).fillPoints(plank, true);
      g.lineStyle(2, INK, 0.6).strokePoints(plank, true);
    });
  }
  // Gold coins, here and there near the edges
  for (let i = 0; i < 26; i++) {
    const x = nearEdge(w, rand, 0.26);
    const y = rand() * h;
    wrapY(h, y, 8, (yy) => {
      g.fillStyle(GOLD).fillEllipse(x, yy, 12, 9);
      g.lineStyle(1.5, darken(GOLD, 30)).strokeEllipse(x, yy, 12, 9);
    });
  }
  // Stones stacked in neat little rows (Null's helpers tidied them)
  for (let i = 0; i < 8; i++) {
    const x = nearEdge(w, rand, 0.22);
    const y = rand() * h;
    wrapY(h, y, 40, (yy) => {
      for (let k = 0; k < 4; k++) {
        const r = 12 - k * 2;
        g.fillStyle(0x7a8088).fillCircle(x, yy - 30 + k * 22, r);
        g.lineStyle(2, INK, 0.5).strokeCircle(x, yy - 30 + k * 22, r);
      }
    });
  }
}

/** The Bubbling Vents: black trench rock, glowing teal cracks, vent holes and Null's dredge tracks. */
export function drawVentsGround(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  laneGround(g, w, h, 0x24303e, 0x080e16, 0.05, 0.3);
  mottle(g, w, h, 0x1a2430, rand, 30, 50);

  // Glowing cracks near the edges: a soft wide glow, then a bright thin line on top.
  // Both use the same random numbers (the same `seeded` name), so they zig-zag together.
  for (let i = 0; i < 16; i++) {
    const x = nearEdge(w, rand, 0.22);
    const y = rand() * h;
    const len = 70 + rand() * 90;
    const name = `${key}-crack-${i}`;
    crack(g, h, x, y, len, seeded(name), 0x1a8a80, 9);
    crack(g, h, x, y, len, seeded(name), GLOW, 3);
  }
  // Vent holes: dark mouths with a warm teal glow inside
  for (let i = 0; i < 12; i++) {
    const x = nearEdge(w, rand, 0.2);
    const y = rand() * h;
    const r = 10 + rand() * 10;
    wrapY(h, y, r * 2, (yy) => {
      g.fillStyle(GLOW, 0.12).fillCircle(x, yy, r * 2);
      g.fillStyle(0x3a4656).fillCircle(x, yy, r * 1.3);
      g.fillStyle(0x05080c).fillCircle(x, yy, r);
      g.lineStyle(3, GLOW, 0.6).strokeCircle(x, yy, r);
    });
  }
  // Null's dredge tracks: two tread marks running top to bottom (24 ties fit the tile exactly)
  for (const tx of [w * 0.17, w * 0.83]) {
    for (const dx of [-16, 16]) g.fillStyle(0x3a4656, 0.8).fillRect(tx + dx - 4, 0, 8, h);
    for (let y = 0; y < h; y += h / 24) g.fillStyle(0x4a5868, 0.8).fillRect(tx - 22, y, 44, 6);
  }
}

// ---------------------------------------------------------------------------
// Middle layers (see-through, they scroll faster than the ground)
// ---------------------------------------------------------------------------

/** Glow Reef: lumpy reef ledges along both edges, topped with colorful coral. Clear in the middle. */
export function drawReefMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    const reach = (y: number) => w * 0.11 + wave(h, y, 16, 2, p1) + wave(h, y, 7, 7, p2);
    edgeBand(g, w, h, side, (y) => reach(y) + 20, SEA, 0.35); // the ledge's shadow
    const edge = edgeBand(g, w, h, side, reach, 0x2a6a72); // reef rock
    edgeBand(g, w, h, side, (y) => reach(y) * 0.7, 0x3a8a8a); // its sunny top
    g.lineStyle(ink * 0.6, INK, 0.8).strokePoints(edge, false);

    // Coral bumps along the ledge (14 fit the tile exactly)
    for (let k = 0; k < 14; k++) {
      const y = (k + 0.5) * (h / 14);
      const x = X(reach(y) - 10);
      const r = 14 + ((k * 7) % 10);
      const color = REEF[(k + side) % REEF.length];
      wrapY(h, y, r * 1.6, (yy) => {
        g.fillStyle(color).fillCircle(x, yy, r);
        g.fillStyle(color).fillCircle(x + (side === 0 ? -r * 0.7 : r * 0.7), yy - r * 0.6, r * 0.7);
        g.fillStyle(0xffffff, 0.3).fillCircle(x - r * 0.3, yy - r * 0.3, r * 0.35);
        g.lineStyle(ink * 0.5, INK, 0.8).strokeCircle(x, yy, r);
      });
    }
  }
}

/** Kelp Forest: long wavy kelp strands leaning in from both edges, with leaves and floats. */
export function drawKelpMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    for (let j = 0; j < 4; j++) {
      const base = w * (0.03 + j * 0.05);
      const p1 = rand() * TAU;
      const p2 = rand() * TAU;
      const mid = (y: number) => X(base + wave(h, y, 18 + j * 4, 2, p1) + wave(h, y, 7, 5, p2));
      const shade = j % 2 ? KELP : darken(KELP, 8);
      strip(g, h, mid, () => 6, shade);
      strip(g, h, mid, () => 2, KELP_LIGHT, 0.6);

      // Leaves along the strand, leaning in toward the middle (12 fit the tile exactly)
      for (let k = 0; k < 12; k++) {
        const y = (k + 0.5 + j * 0.25) * (h / 12);
        const flip = (k + j) % 2 === 0 ? 1 : -1;
        const lean = side === 0 ? 1 : -1;
        const len = 34 + ((k * 5 + j * 3) % 14);
        wrapY(h, y, len, (yy) => {
          const x0 = mid(yy);
          const leaf = [v(x0, yy), v(x0 + lean * len * 0.5, yy - 10 * flip), v(x0 + lean * len, yy - 4 * flip), v(x0 + lean * len * 0.5, yy + 6 * flip)];
          g.fillStyle(KELP_LIGHT, 0.85).fillPoints(leaf, true);
          g.lineStyle(ink * 0.4, INK, 0.6).strokePoints(leaf, true);
          if (k % 3 === 0) {
            g.fillStyle(0xc8d850).fillCircle(x0, yy, 6); // a little float
            g.lineStyle(ink * 0.4, INK, 0.7).strokeCircle(x0, yy, 6);
          }
        });
      }
    }
  }
}

/** The Bubbling Vents: steep dark trench walls with glowing teal streaks. Clear in the middle. */
export function drawTrenchMid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const X = (x: number) => (side === 0 ? x : w - x);
    const p1 = rand() * TAU;
    const p2 = rand() * TAU;
    const reach = (y: number) => w * 0.12 + wave(h, y, 20, 2, p1) + Math.abs(wave(h, y, 8, 9, p2));
    edgeBand(g, w, h, side, (y) => reach(y) + 26, 0x000000, 0.35); // shadow down the wall
    const edge = edgeBand(g, w, h, side, reach, 0x1c2c40);
    edgeBand(g, w, h, side, (y) => reach(y) * 0.6, 0x14202e);
    g.lineStyle(ink * 0.6, INK, 0.9).strokePoints(edge, false);

    // Glowing mineral streaks in the rock (10 fit the tile exactly)
    for (let k = 0; k < 10; k++) {
      const y = (k + 0.5) * (h / 10);
      const x = reach(y) * 0.5;
      wrapY(h, y, 40, (yy) => {
        g.lineStyle(6, GLOW, 0.2).lineBetween(X(x - 14), yy - 30, X(x + 10), yy + 30);
        g.lineStyle(2, GLOW, 0.8).lineBetween(X(x - 14), yy - 30, X(x + 10), yy + 30);
      });
    }
  }
}
