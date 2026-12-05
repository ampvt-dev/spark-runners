/**
 * GROUND LOOKS: a kit for drawing GROUND TARGETS (heaps, turrets and little
 * bases) as code-drawn placeholders, until the designer's art arrives.
 *
 * Every world's looks use it with their own colors, plus a "touch" of their
 * own on top (snow blocks, a hedge, a clock face...). For example:
 *
 *   'ground-frostline-snow-fort': base(FROST_COLORS, snowBlocks),
 *
 * The rules, so ground targets always read the same way:
 *  - They sit flat ON the ground, seen from straight above, with a soft shadow.
 *  - Turrets and bases have Null's purple ring eye: a robot thing to shoot.
 *  - A heap has no eye: it's just junk, with bright bits that glint.
 *  - A turret's GUN is a separate picture: a round dome with its barrels
 *    pointing DOWN (the game turns it to aim at you).
 *  - No pink round dots, ever: those are only robot bullets.
 */
import { PALETTE } from '../data/palette';
import { type Drawer, type G, type Point, INK, darken, lighten, seeded, turnedRect, v } from './drawKit';

/** A world's colors for its ground targets. */
export interface GroundColors {
  main: number; // walls, and the turret's round collar
  trim: number; // the slab under a turret, and a base's roof
  junk: number[]; // the bits of scrap in a heap
}

/**
 * A world's own touch, drawn on top of a picture (before the ring eye, so the
 * eye always shows). `rand` gives the same random numbers every time.
 */
export type Touch = (g: G, w: number, h: number, ink: number, rand: () => number) => void;

const TAU = Math.PI * 2;
const GLINT = 0xfff6d8; // a bright glint on a bit of scrap

// ---------------------------------------------------------------------------
// Little helpers (the world looks use these too)
// ---------------------------------------------------------------------------

/** Fills a shape and outlines it in ink. */
export function shape(g: G, pts: Point[], color: number, ink: number): void {
  g.fillStyle(color).fillPoints(pts, true);
  g.lineStyle(ink, INK).strokePoints(pts, true);
}

/** Null's purple ring eye: it says "this is one of Null's, shoot it!" */
export function ringEye(g: G, cx: number, cy: number, r: number): void {
  g.fillStyle(INK).fillCircle(cx, cy, r);
  g.lineStyle(r * 0.38, PALETTE.nullRingEye).strokeCircle(cx, cy, r * 0.66);
}

/** A ball lit from the top left, outlined in ink. */
export function litBall(g: G, cx: number, cy: number, r: number, ink: number, color: number): void {
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(lighten(color, 25), 0.8).fillEllipse(cx - r * 0.3, cy - r * 0.35, r, r * 0.62);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
}

/** A soft shadow under something, so it looks like it sits on the ground. */
function groundShadow(g: G, cx: number, cy: number, rx: number, ry: number): void {
  g.fillStyle(0x000000, 0.25).fillEllipse(cx + rx * 0.06, cy + ry * 0.1, rx * 2, ry * 2);
}

/** A lumpy round outline, like a pile of things. */
function lump(rand: () => number, cx: number, cy: number, r: number, n = 12): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const reach = r * (0.82 + rand() * 0.18);
    pts.push(v(cx + Math.cos(a) * reach, cy + Math.sin(a) * reach * 0.86));
  }
  return pts;
}

/** A tiny four-pointed sparkle. */
export function glint(g: G, x: number, y: number, r: number): void {
  g.fillStyle(GLINT).fillPoints([v(x, y - r), v(x + r * 0.3, y), v(x, y + r), v(x - r * 0.3, y)], true);
  g.fillPoints([v(x - r, y), v(x, y - r * 0.3), v(x + r, y), v(x, y + r * 0.3)], true);
}

// ---------------------------------------------------------------------------
// The three kinds
// ---------------------------------------------------------------------------

/** HEAP: a lumpy pile with bits of scrap on it (panels, bolts, wheels) and a few glints. */
export function heap(colors: GroundColors, touch?: Touch): Drawer {
  return (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    const r = w * 0.4;
    groundShadow(g, cx, cy, r, r * 0.86);
    shape(g, lump(rand, cx, cy, r), darken(colors.junk[0], 12), ink);
    // The bits of scrap: panels, bolts and little wheels, piled up
    for (let i = 0; i < 10; i++) {
      const a = rand() * TAU;
      const d = rand() * r * 0.62;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d * 0.86;
      const color = colors.junk[i % colors.junk.length];
      if (i % 3 === 0) {
        shape(g, turnedRect(x, y, w * 0.2, w * 0.1, rand() * Math.PI), color, ink * 0.7); // a bent panel
      } else if (i % 3 === 1) {
        g.fillStyle(color).fillCircle(x, y, w * 0.05); // a bolt
        g.lineStyle(ink * 0.7, INK).strokeCircle(x, y, w * 0.05);
      } else {
        g.fillStyle(color).fillCircle(x, y, w * 0.075); // a little wheel, with a hole
        g.lineStyle(ink * 0.7, INK).strokeCircle(x, y, w * 0.075);
        g.fillStyle(INK).fillCircle(x, y, w * 0.025);
      }
    }
    touch?.(g, w, h, ink, rand);
    for (let i = 0; i < 3; i++) glint(g, cx + (rand() - 0.5) * r, cy + (rand() - 0.5) * r * 0.8, w * 0.05);
  };
}

/** TURRET BODY: a slab on the ground with a round collar in the middle, where the gun sits. */
export function turretBody(colors: GroundColors, touch?: Touch): Drawer {
  return (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    groundShadow(g, cx, cy, w * 0.4, h * 0.4);
    g.fillStyle(colors.trim).fillRoundedRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76, w * 0.12);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76, w * 0.12);
    // A bolt in each corner
    for (const [x, y] of [
      [0.22, 0.22],
      [0.78, 0.22],
      [0.22, 0.78],
      [0.78, 0.78],
    ]) {
      g.fillStyle(darken(colors.trim, 25)).fillCircle(w * x, h * y, w * 0.03);
    }
    touch?.(g, w, h, ink, rand);
    litBall(g, cx, cy, w * 0.27, ink, colors.main); // the collar
    g.fillStyle(darken(colors.main, 30)).fillCircle(cx, cy, w * 0.17); // where the gun sits
    ringEye(g, cx, h * 0.8, w * 0.075);
  };
}

/** TURRET GUN: a round dome with 1, 2 or 3 barrels pointing DOWN (the game turns it to aim). */
export function turretGun(colors: GroundColors, barrels: 1 | 2 | 3, touch?: Touch): Drawer {
  return (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h * 0.42;
    const length = h * 0.46;
    const width = w * 0.12;
    if (barrels === 3) {
      // A fan of three
      for (const turn of [-0.35, 0, 0.35]) {
        const mid = v(cx - Math.sin(turn) * length * 0.55, cy + Math.cos(turn) * length * 0.55);
        shape(g, turnedRect(mid.x, mid.y, width, length, turn), PALETTE.nullGunmetal, ink);
      }
    } else {
      const offsets = barrels === 2 ? [-w * 0.1, w * 0.1] : [0];
      for (const dx of offsets) {
        g.fillStyle(PALETTE.nullGunmetal).fillRect(cx + dx - width / 2, cy, width, length);
        g.lineStyle(ink, INK).strokeRect(cx + dx - width / 2, cy, width, length);
      }
    }
    litBall(g, cx, cy, w * 0.3, ink, colors.main);
    touch?.(g, w, h, ink, rand);
  };
}

/** BASE: a tough little bunker: thick walls, a roof, a gun slit at the front, and a big ring eye. */
export function base(colors: GroundColors, touch?: Touch): Drawer {
  return (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h / 2;
    groundShadow(g, cx, cy, w * 0.45, h * 0.45);
    // The walls, then the roof inside them
    g.fillStyle(colors.main).fillRoundedRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88, w * 0.14);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88, w * 0.14);
    g.fillStyle(colors.trim).fillRoundedRect(w * 0.2, h * 0.18, w * 0.6, h * 0.56, w * 0.08);
    g.lineStyle(ink * 0.8, INK).strokeRoundedRect(w * 0.2, h * 0.18, w * 0.6, h * 0.56, w * 0.08);
    // The gun slit at the front (the bottom), with a stubby barrel poking out
    g.fillStyle(INK).fillRoundedRect(cx - w * 0.17, h * 0.8, w * 0.34, h * 0.07, h * 0.03);
    g.fillStyle(PALETTE.nullGunmetal).fillRect(cx - w * 0.035, h * 0.82, w * 0.07, h * 0.14);
    g.lineStyle(ink * 0.8, INK).strokeRect(cx - w * 0.035, h * 0.82, w * 0.07, h * 0.14);
    touch?.(g, w, h, ink, rand);
    ringEye(g, cx, h * 0.46, w * 0.1);
  };
}

/** All four pictures for one world, keyed by their asset names (ground-<world>-<name>). */
export function groundLooks(
  world: string,
  names: { heap: string; turret: string; base: string },
  colors: GroundColors,
  touches: { heap?: Touch; turret?: Touch; gun?: Touch; base?: Touch; barrels: 1 | 2 | 3 },
): Record<string, Drawer> {
  const key = (name: string) => `ground-${world}-${name}`;
  return {
    [key(names.heap)]: heap(colors, touches.heap),
    [key(names.turret)]: turretBody(colors, touches.turret),
    [key(names.turret) + '-gun']: turretGun(colors, touches.barrels, touches.gun),
    [key(names.base)]: base(colors, touches.base),
  };
}
