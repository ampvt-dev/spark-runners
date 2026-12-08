/**
 * PLACEHOLDER STICKERS: code-drawn stand-ins for the Paint Shop's stickers
 * (decals), until the designer's PNGs arrive.
 *
 * Each one is a round badge: a dark ink ring, a white sticker edge, a colored
 * middle and a bold symbol. Round and chunky, so it still reads when it's
 * only 16 units wide on a wing. Like the designer's art, it leaves 10%
 * empty padding around the edge.
 *
 * A trick used below: to give a pointy shape (a star, a lightning bolt) an
 * outline without spiky corners, we first fill a slightly BIGGER copy of it
 * in ink, then fill the real shape on top.
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { type G, INK } from './drawKit';

type Pt = [number, number]; // a point, in parts of the canvas (0–1)

/** "decal-happy-bolt" → draws the Happy Bolt sticker on a w × h canvas. */
export function drawDecal(g: G, w: number, _h: number, _ink: number, _color: number, key: string): void {
  const line = w * 0.07; // the ink line, about 2 units wide on screen like everything else
  const at = (x: number, y: number) => new Phaser.Math.Vector2(x * w, y * w);
  /** Fills a shape with an ink outline: a copy grown by `grow` (around its middle) in ink, then the shape. */
  const outlined = (pts: Pt[], color: number, grow = 1.14) => {
    const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    g.fillStyle(INK, 1).fillPoints(pts.map(([x, y]) => at(mx + (x - mx) * grow, my + (y - my) * grow)), true);
    g.fillStyle(color, 1).fillPoints(pts.map(([x, y]) => at(x, y)), true);
  };
  const circle = (x: number, y: number, r: number, color: number) => {
    g.fillStyle(INK, 1).fillCircle(x * w, y * w, r * w + line * 0.6);
    g.fillStyle(color, 1).fillCircle(x * w, y * w, r * w);
  };

  const id = key.replace(/^decal-/, '');
  // Everything below is drawn on a 0–1 canvas, then shrunk to the middle 80% (the padding)
  g.translateCanvas(w / 2, w / 2).scaleCanvas(0.8 / 0.96, 0.8 / 0.96).translateCanvas(-w / 2, -w / 2);
  // The badge: ink ring, white sticker edge, colored middle
  g.fillStyle(INK, 1).fillCircle(w / 2, w / 2, w * 0.48);
  g.fillStyle(0xffffff, 1).fillCircle(w / 2, w / 2, w * 0.48 - line);
  g.fillStyle(BADGE[id] ?? PALETTE.heroEnamel, 1).fillCircle(w / 2, w / 2, w * 0.48 - line * 1.9);

  switch (id) {
    case 'star':
      outlined(starPoints(5, 0.3, 0.13, 0.5, 0.52), PALETTE.supernovaGold);
      break;
    case 'zap':
      outlined([[0.5, 0.21], [0.34, 0.54], [0.48, 0.54], [0.42, 0.8], [0.68, 0.45], [0.54, 0.45], [0.64, 0.21]], 0xffe04f, 1.16);
      break;
    case 'gear': {
      // Teeth all around, then the round middle, then the hole
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tooth = (r: number, half: number): Pt[] =>
          [[-half, 0.2], [half, 0.2], [half, r], [-half, r]].map(([x, y]) => [0.5 + x * Math.cos(a) - y * Math.sin(a), 0.5 + x * Math.sin(a) + y * Math.cos(a)]);
        g.fillStyle(INK, 1).fillPoints(tooth(0.33, 0.075).map(([x, y]) => at(x, y)), true);
        g.fillStyle(0xd5dbe3, 1).fillPoints(tooth(0.3, 0.05).map(([x, y]) => at(x, y)), true);
      }
      circle(0.5, 0.5, 0.21, 0xd5dbe3);
      circle(0.5, 0.5, 0.08, BADGE.gear);
      break;
    }
    case 'stripes':
      // Two racing stripes, slanted so they look fast
      for (const [dx, color] of [[-0.1, 0xffffff], [0.1, 0xe8443a]] as const) {
        outlined([[0.38 + dx, 0.24], [0.52 + dx, 0.24], [0.62 + dx, 0.76], [0.48 + dx, 0.76]], color, 1.12);
      }
      break;
    case 'checker': {
      // A little 4 × 4 checkered flag
      const size = 0.4;
      const x0 = 0.5 - size / 2;
      g.fillStyle(INK, 1).fillRect(x0 * w - line * 0.6, x0 * w - line * 0.6, size * w + line * 1.2, size * w + line * 1.2);
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          g.fillStyle((row + col) % 2 ? INK : 0xffffff, 1).fillRect((x0 + (col * size) / 4) * w, (x0 + (row * size) / 4) * w, (size / 4) * w, (size / 4) * w);
        }
      }
      break;
    }
    case 'happy-bolt': {
      // The head of a bolt (a hexagon), smiling
      const hex: Pt[] = [0, 1, 2, 3, 4, 5].map((i) => [0.5 + Math.cos((i * Math.PI) / 3) * 0.27, 0.5 + Math.sin((i * Math.PI) / 3) * 0.27]);
      outlined(hex, 0xc4ccd8, 1.12);
      g.fillStyle(INK, 1).fillCircle(0.41 * w, 0.44 * w, w * 0.035).fillCircle(0.59 * w, 0.44 * w, w * 0.035);
      g.lineStyle(line * 0.7, INK, 1).beginPath().arc(0.5 * w, 0.5 * w, w * 0.12, 0.2 * Math.PI, 0.8 * Math.PI, false).strokePath();
      break;
    }
    case 'robo-pal': {
      // A friendly robot head with an antenna
      g.lineStyle(line * 0.7, INK, 1).lineBetween(0.5 * w, 0.32 * w, 0.5 * w, 0.2 * w);
      circle(0.5, 0.19, 0.045, PALETTE.heroPatch);
      outlined([[0.29, 0.32], [0.71, 0.32], [0.71, 0.7], [0.29, 0.7]], 0xd5dbe3, 1.1);
      circle(0.41, 0.46, 0.06, PALETTE.playerShot);
      circle(0.59, 0.46, 0.06, PALETTE.playerShot);
      g.lineStyle(line * 0.6, INK, 1).beginPath().arc(0.5 * w, 0.54 * w, w * 0.08, 0.15 * Math.PI, 0.85 * Math.PI, false).strokePath();
      break;
    }
    case 'spark':
      // The Spark: a long four-pointed twinkle with a hot white middle, and two little sparkles
      outlined(starPoints(4, 0.31, 0.1), PALETTE.supernovaGold, 1.12);
      g.fillStyle(0xffffff, 1).fillCircle(0.5 * w, 0.5 * w, w * 0.05);
      outlined(starPoints(4, 0.07, 0.025, 0.69, 0.31), 0xffffff, 1.3);
      outlined(starPoints(4, 0.055, 0.02, 0.31, 0.69), 0xffffff, 1.3);
      break;
    // --- Earned stickers (src/systems/milestones.ts) ---
    case 'bolt-jar': {
      // A glass jar with a red lid, full of bolts
      outlined([[0.32, 0.36], [0.68, 0.36], [0.68, 0.76], [0.32, 0.76]], 0xbfe6f2, 1.08);
      outlined([[0.3, 0.27], [0.7, 0.27], [0.7, 0.36], [0.3, 0.36]], 0xe8443a, 1.08);
      const hex = (cx: number, cy: number, r: number): Pt[] => [0, 1, 2, 3, 4, 5].map((i) => [cx + Math.cos((i * Math.PI) / 3) * r, cy + Math.sin((i * Math.PI) / 3) * r]);
      for (const [x, y] of [[0.42, 0.66], [0.58, 0.66], [0.5, 0.53], [0.4, 0.47], [0.6, 0.47]] as const) outlined(hex(x, y, 0.06), 0xc4ccd8, 1.25);
      break;
    }
    case 'wrench': {
      // A chunky wrench, slanted, with an open jaw at the top
      outlined([[0.3, 0.74], [0.38, 0.8], [0.62, 0.44], [0.54, 0.38]], 0xd5dbe3, 1.08);
      circle(0.62, 0.34, 0.15, 0xd5dbe3);
      g.fillStyle(BADGE.wrench, 1).fillPoints([at(0.6, 0.33), at(0.74, 0.19), at(0.8, 0.27), at(0.66, 0.39)], true);
      break;
    }
    case 'treasure-map': {
      // A little paper map with a dotted path to a red X
      outlined([[0.25, 0.3], [0.75, 0.26], [0.77, 0.72], [0.23, 0.74]], 0xf3dfa2, 1.06);
      g.fillStyle(0x8a6a3a, 1);
      for (const [x, y] of [[0.32, 0.64], [0.38, 0.58], [0.45, 0.55], [0.52, 0.5], [0.57, 0.44]] as const) g.fillCircle(x * w, y * w, w * 0.017);
      g.lineStyle(line * 0.9, 0xe8443a, 1).lineBetween(0.6 * w, 0.32 * w, 0.7 * w, 0.42 * w).lineBetween(0.7 * w, 0.32 * w, 0.6 * w, 0.42 * w);
      break;
    }
    case 'chip-reader': {
      // A Memory Chip: a square with little legs and a glowing label
      g.lineStyle(line * 0.6, INK, 1);
      for (let i = 0; i < 4; i++) {
        const t = 0.36 + i * 0.093;
        g.lineBetween(t * w, 0.26 * w, t * w, 0.74 * w).lineBetween(0.26 * w, t * w, 0.74 * w, t * w);
      }
      outlined([[0.32, 0.32], [0.68, 0.32], [0.68, 0.68], [0.32, 0.68]], 0x3a3550, 1.08);
      outlined([[0.39, 0.44], [0.61, 0.44], [0.61, 0.56], [0.39, 0.56]], 0x43edff, 1.12);
      break;
    }
    case 'close-call': {
      // A robot bullet zooming past, with whoosh lines behind it
      g.lineStyle(line * 0.8, 0xffffff, 1);
      for (const dy of [-0.07, 0, 0.07]) g.lineBetween(0.22 * w, (0.5 + dy) * w, (0.5 - Math.abs(dy)) * w, (0.5 + dy) * w);
      circle(0.6, 0.5, 0.12, 0xff428d);
      g.fillStyle(0xffffff, 0.9).fillCircle(0.57 * w, 0.46 * w, w * 0.035);
      break;
    }
    case 'not-a-scratch': {
      // A shiny shield with a green check
      outlined([[0.3, 0.28], [0.7, 0.28], [0.7, 0.5], [0.5, 0.76], [0.3, 0.5]], 0x8fd8ff, 1.1);
      g.lineStyle(line * 1.2, 0x2f9e44, 1).beginPath().moveTo(0.39 * w, 0.48 * w).lineTo(0.47 * w, 0.57 * w).lineTo(0.62 * w, 0.38 * w).strokePath();
      break;
    }
    case 'boss-buster':
      // A boss's gold crown, knocked crooked
      outlined([[0.27, 0.66], [0.3, 0.36], [0.4, 0.5], [0.5, 0.3], [0.6, 0.48], [0.72, 0.34], [0.73, 0.64]], PALETTE.supernovaGold, 1.1);
      g.lineStyle(line * 0.6, INK, 1).lineBetween(0.52 * w, 0.42 * w, 0.47 * w, 0.62 * w);
      break;
    case 'star-collector':
      // Three gold stars in a row, the middle one bigger
      outlined(starPoints(5, 0.12, 0.05, 0.27, 0.54), PALETTE.supernovaGold, 1.18);
      outlined(starPoints(5, 0.16, 0.07, 0.5, 0.48), PALETTE.supernovaGold, 1.15);
      outlined(starPoints(5, 0.12, 0.05, 0.73, 0.54), PALETTE.supernovaGold, 1.18);
      break;
  }
}

/** The colored middle of each badge. */
const BADGE: Record<string, number> = {
  star: 0x3b5bdb,
  zap: 0x7048e8,
  gear: 0x1f9e89,
  stripes: 0x2d3a8c,
  checker: 0xe8443a,
  'happy-bolt': 0x5aa9ff,
  'robo-pal': 0x77d98b,
  spark: 0x3a2f52,
  'bolt-jar': 0x2d3a8c,
  wrench: 0xe8443a,
  'treasure-map': 0x1f9e89,
  'chip-reader': 0x7048e8,
  'close-call': 0x16324f,
  'not-a-scratch': 0x3b5bdb,
  'boss-buster': 0x9a6cf0,
  'star-collector': 0x2d3a8c,
};

/** The corners of a star with `points` points, centered on (x, y). */
function starPoints(points: number, outer: number, inner: number, x = 0.5, y = 0.5): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  return pts;
}
