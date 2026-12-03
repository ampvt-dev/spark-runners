/**
 * PLACEHOLDER ART
 *
 * Until the designer's PNGs arrive, every picture is a simple shape drawn here,
 * in the official palette. When a real file lands in public/assets, the game
 * uses it instead, and this code is skipped for that picture.
 *
 * Shapes are drawn at 2× their on-screen size so they look crisp.
 */
import Phaser from 'phaser';
import type { ImageAsset } from '../data/assets';
import { PALETTE } from '../data/palette';
import { RENDER_SCALE, GAME_W, GAME_H } from '../config/display';

type G = Phaser.GameObjects.Graphics;
const INK = PALETTE.outline;

/** A random-number generator that gives the same numbers for the same key, so placeholders don't change on reload. */
function seeded(key: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const lighten = (color: number, amount: number) =>
  Phaser.Display.Color.IntegerToColor(color).clone().lighten(amount).color;
const darken = (color: number, amount: number) =>
  Phaser.Display.Color.IntegerToColor(color).clone().darken(amount).color;

/** Picks a texture size: 2× the on-screen size for sprites, 1× for big backgrounds. */
function textureSize(a: ImageAsset): [number, number] {
  if (a.display === 'stretch') return a.size; // 9-slice borders are measured on the real size
  if (a.display === 'full-screen') return [GAME_W, GAME_H];
  const [w, h] = a.display;
  const scale = a.transparent ? RENDER_SCALE : 1;
  return [Math.round(w * scale), Math.round(h * scale)];
}

export function drawPlaceholder(scene: Phaser.Scene, a: ImageAsset): void {
  const [w, h] = textureSize(a);
  const g = scene.make.graphics({}, false);
  const ink = Math.max(2, Math.round(Math.min(w, h) / 40));
  const draw = SPECIAL[a.key] ?? SPECIAL_PREFIX.find(([prefix]) => a.key.startsWith(prefix))?.[1] ?? SHAPES[a.placeholder.shape];
  draw(g, w, h, ink, a.placeholder.color, a.key);
  g.generateTexture(a.key, w, h);
  g.destroy();
}

type Drawer = (g: G, w: number, h: number, ink: number, color: number, key: string) => void;

// ---------------------------------------------------------------------------
// Generic shapes (picked by `placeholder.shape` in the manifest)
// ---------------------------------------------------------------------------

const SHAPES: Record<ImageAsset['placeholder']['shape'], Drawer> = {
  ship: drawShip,
  robot: drawRobot,
  circle: (g, w, h, ink, color) => {
    const r = Math.min(w, h) * 0.4;
    g.fillStyle(color).fillCircle(w / 2, h / 2, r);
    g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, r);
  },
  diamond: (g, w, h, ink, color) => {
    const pts = [
      new Phaser.Math.Vector2(w / 2, h * 0.1),
      new Phaser.Math.Vector2(w * 0.9, h / 2),
      new Phaser.Math.Vector2(w / 2, h * 0.9),
      new Phaser.Math.Vector2(w * 0.1, h / 2),
    ];
    g.fillStyle(color).fillPoints(pts, true);
    g.lineStyle(ink, INK).strokePoints(pts, true);
  },
  rect: (g, w, h, ink, color) => {
    const r = Math.min(w, h) * 0.12;
    g.fillStyle(color).fillRoundedRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8, r);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8, r);
  },
  ring: (g, w, h, ink, color) => {
    g.lineStyle(Math.max(ink * 2, w * 0.08), color).strokeCircle(w / 2, h / 2, Math.min(w, h) * 0.38);
  },
  dash: (g, w, h, ink, color) => {
    g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(color).fillRoundedRect(ink, ink, w - ink * 2, h - ink * 2, (w - ink * 2) / 2);
  },
};

/** Hero ship: round amber pod, tapered nose on top, claw on the left, thruster on the right. */
function drawShip(g: G, w: number, h: number, ink: number, color: number): void {
  const cx = w / 2;
  const cy = h * 0.55;
  const r = w * 0.27;
  g.lineStyle(ink, INK);
  // Claw arm (left)
  g.fillStyle(PALETTE.heroPatch).fillRect(cx - r * 1.55, cy - r * 0.05, r * 0.7, r * 0.28);
  g.strokeRect(cx - r * 1.55, cy - r * 0.05, r * 0.7, r * 0.28);
  g.fillStyle(PALETTE.nullGunmetalLight).fillCircle(cx - r * 1.6, cy - r * 0.15, r * 0.22);
  g.strokeCircle(cx - r * 1.6, cy - r * 0.15, r * 0.22);
  // Thruster nozzle (right)
  g.fillStyle(0x8a8296).fillRoundedRect(cx + r * 0.6, cy + r * 0.05, r * 0.55, r * 0.85, r * 0.15);
  g.strokeRoundedRect(cx + r * 0.6, cy + r * 0.05, r * 0.55, r * 0.85, r * 0.15);
  // Nose
  g.fillStyle(color).fillTriangle(cx - r * 0.5, cy - r * 0.55, cx + r * 0.5, cy - r * 0.55, cx, cy - r * 1.55);
  g.strokeTriangle(cx - r * 0.5, cy - r * 0.55, cx + r * 0.5, cy - r * 0.55, cx, cy - r * 1.55);
  // Pod
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(darken(color, 12)).fillCircle(cx + r * 0.25, cy + r * 0.25, r * 0.6);
  g.fillStyle(color).fillCircle(cx - r * 0.12, cy - r * 0.12, r * 0.7);
  g.strokeCircle(cx, cy, r);
  // Patch
  g.fillStyle(PALETTE.heroPatch).fillRect(cx - r * 0.75, cy + r * 0.15, r * 0.55, r * 0.42);
  g.lineStyle(Math.max(1, ink / 2), INK).strokeRect(cx - r * 0.75, cy + r * 0.15, r * 0.55, r * 0.42);
  // Canopy
  g.fillStyle(PALETTE.canopy).fillEllipse(cx + r * 0.15, cy - r * 0.3, r * 0.9, r * 0.65);
  g.lineStyle(ink, INK).strokeEllipse(cx + r * 0.15, cy - r * 0.3, r * 0.9, r * 0.65);
  g.fillStyle(0xffffff, 0.8).fillCircle(cx - r * 0.05, cy - r * 0.42, r * 0.12);
}

/** Null robot: symmetric, angular, faces down, light top plane, one ring eye. */
function drawRobot(g: G, w: number, h: number, ink: number, color: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.36;
  const V = (x: number, y: number) => new Phaser.Math.Vector2(cx + x * r, cy + y * r);
  // Two fins pointing down (toward the player)
  g.lineStyle(ink, INK).fillStyle(darken(color, 10));
  for (const side of [-1, 1]) {
    const fin = [V(side * 0.55, 0.4), V(side * 1.05, 0.55), V(side * 0.75, 1.15)];
    g.fillPoints(fin, true).strokePoints(fin, true);
  }
  // Octagon body
  const body = [V(-0.45, -1), V(0.45, -1), V(1, -0.45), V(1, 0.45), V(0.45, 1), V(-0.45, 1), V(-1, 0.45), V(-1, -0.45)];
  g.fillStyle(color).fillPoints(body, true);
  // Light top plane on the upper-left faces
  const lit = [V(-0.45, -1), V(0.45, -1), V(0.2, -0.6), V(-0.6, -0.2), V(-1, -0.45)];
  g.fillStyle(PALETTE.nullGunmetalLight, 0.85).fillPoints(lit, true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // Ring eye
  g.fillStyle(INK).fillCircle(cx, cy + r * 0.15, r * 0.42);
  g.lineStyle(Math.max(ink, r * 0.16), PALETTE.nullRingEye).strokeCircle(cx, cy + r * 0.15, r * 0.28);
}

// ---------------------------------------------------------------------------
// Special drawings for specific keys
// ---------------------------------------------------------------------------

const SPECIAL: Record<string, Drawer> = {
  // Player shot: dark edge, cyan body, white core
  'shot-player-dash': (g, w, h) => {
    g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(PALETTE.playerShot).fillRoundedRect(w * 0.15, h * 0.04, w * 0.7, h * 0.92, w * 0.35);
    g.fillStyle(0xffffff).fillRoundedRect(w * 0.35, h * 0.12, w * 0.3, h * 0.76, w * 0.15);
  },
  // Enemy shot: dark ring, hot-pink rim, pink fill, white-hot center
  'shot-enemy-disc': (g, w, h) => {
    const c = w / 2;
    g.fillStyle(INK).fillCircle(c, h / 2, c);
    g.fillStyle(PALETTE.enemyShotRim).fillCircle(c, h / 2, c * 0.86);
    g.fillStyle(PALETTE.enemyShotFill).fillCircle(c, h / 2, c * 0.62);
    g.fillStyle(0xffffff).fillCircle(c, h / 2, c * 0.3);
  },
  // Thruster flame pointing down
  'fx-thruster': (g, w, h) => {
    g.fillStyle(PALETTE.heroEnamel).fillTriangle(w * 0.22, h * 0.05, w * 0.78, h * 0.05, w / 2, h * 0.98);
    g.fillStyle(PALETTE.playerShot).fillTriangle(w * 0.32, h * 0.05, w * 0.68, h * 0.05, w / 2, h * 0.7);
    g.fillStyle(0xffffff).fillTriangle(w * 0.42, h * 0.05, w * 0.58, h * 0.05, w / 2, h * 0.4);
  },
  // Comic explosion pop: 8-point star
  'fx-pop': (g, w, h) => {
    const pts: Phaser.Math.Vector2[] = [];
    for (let i = 0; i < 16; i++) {
      const r = (i % 2 === 0 ? 0.48 : 0.24) * w;
      const ang = (i / 16) * Math.PI * 2;
      pts.push(new Phaser.Math.Vector2(w / 2 + Math.cos(ang) * r, h / 2 + Math.sin(ang) * r));
    }
    g.fillStyle(0xffd75e).fillPoints(pts, true);
    g.fillStyle(0xffffff).fillCircle(w / 2, h / 2, w * 0.17);
  },
  'fx-spark': (g, w, h) => {
    g.fillStyle(0xffffff).fillTriangle(w / 2, 0, w * 0.62, h / 2, w * 0.38, h / 2);
    g.fillTriangle(w / 2, h, w * 0.62, h / 2, w * 0.38, h / 2);
    g.fillTriangle(0, h / 2, w / 2, h * 0.38, w / 2, h * 0.62);
    g.fillTriangle(w, h / 2, w / 2, h * 0.38, w / 2, h * 0.62);
  },
  'fx-debris-bolt': (g, w, h, ink) => {
    g.lineStyle(ink, INK).fillStyle(PALETTE.nullGunmetalLight);
    g.fillRect(w * 0.42, h * 0.3, w * 0.16, h * 0.6).strokeRect(w * 0.42, h * 0.3, w * 0.16, h * 0.6);
    g.fillStyle(PALETTE.nullGunmetal).fillRect(w * 0.25, h * 0.12, w * 0.5, h * 0.2).strokeRect(w * 0.25, h * 0.12, w * 0.5, h * 0.2);
  },
  'fx-debris-nut': (g, w, h, ink) => {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return new Phaser.Math.Vector2(w / 2 + Math.cos(a) * w * 0.4, h / 2 + Math.sin(a) * h * 0.4);
    });
    g.fillStyle(PALETTE.nullGunmetal).fillPoints(pts, true);
    g.lineStyle(ink, INK).strokePoints(pts, true);
    g.fillStyle(INK).fillCircle(w / 2, h / 2, w * 0.14);
  },
  'fx-debris-gear': (g, w, h, ink) => drawGear(g, w / 2, h / 2, w * 0.4, ink, PALETTE.nullGunmetalLight),
  'fx-debris-plate': (g, w, h, ink) => {
    const pts = [
      new Phaser.Math.Vector2(w * 0.15, h * 0.3),
      new Phaser.Math.Vector2(w * 0.8, h * 0.15),
      new Phaser.Math.Vector2(w * 0.85, h * 0.6),
      new Phaser.Math.Vector2(w * 0.25, h * 0.85),
    ];
    g.fillStyle(PALETTE.nullGunmetal).fillPoints(pts, true);
    g.lineStyle(ink, INK).strokePoints(pts, true);
  },
  'fx-debris-spring': (g, w, h, ink) => {
    g.lineStyle(ink * 1.5, PALETTE.nullGunmetalLight);
    const pts = Array.from({ length: 7 }, (_, i) => new Phaser.Math.Vector2(i % 2 ? w * 0.75 : w * 0.25, h * (0.1 + i * 0.13)));
    g.strokePoints(pts, false);
  },
  // Round touch button
  'ui-round-button': (g, w, h) => {
    const c = w / 2;
    g.fillStyle(INK, 0.9).fillCircle(c, c, c * 0.96);
    g.lineStyle(w * 0.07, PALETTE.heroEnamel).strokeCircle(c, c, c * 0.84);
    g.fillStyle(0x3a2f52, 0.9).fillCircle(c, c, c * 0.76);
  },
  'ui-round-button-pressed': (g, w, h) => {
    const c = w / 2;
    g.fillStyle(INK).fillCircle(c, c, c * 0.96);
    g.lineStyle(w * 0.07, darken(PALETTE.heroEnamel, 20)).strokeCircle(c, c, c * 0.8);
    g.fillStyle(0x2a2240).fillCircle(c, c, c * 0.72);
  },
  'icon-btn-pause': (g, w, h, ink) => {
    g.fillStyle(INK).fillRoundedRect(w * 0.24, h * 0.18, w * 0.2, h * 0.64, ink * 2).fillRoundedRect(w * 0.56, h * 0.18, w * 0.2, h * 0.64, ink * 2);
    g.fillStyle(0xffffff).fillRoundedRect(w * 0.28, h * 0.22, w * 0.12, h * 0.56, ink).fillRoundedRect(w * 0.6, h * 0.22, w * 0.12, h * 0.56, ink);
  },
  'icon-btn-spark': (g, w, h, ink) => {
    SPECIAL['fx-spark'](g, w, h, ink, 0, '');
    g.fillStyle(PALETTE.supernovaGold).fillCircle(w / 2, h / 2, w * 0.14);
  },
  'icon-tailmode-back': (g, w, h, ink) => drawArrow(g, w, h, ink, Math.PI / 2),
  'icon-tailmode-sides': (g, w, h, ink) => {
    drawArrow(g, w * 0.55, h, ink, Math.PI);
    g.translateCanvas(w * 0.45, 0);
    drawArrow(g, w * 0.55, h, ink, 0);
    g.translateCanvas(-w * 0.45, 0);
  },
};

/** Drawings shared by every key that starts with a prefix. */
const SPECIAL_PREFIX: [string, Drawer][] = [
  ['bg-', drawGround],
  ['prop-', drawProp],
  ['ui-panel', drawPanel],
  ['ui-card', drawPanel],
  ['ui-button', drawPanel],
];

/** A scrolling ground tile: dark lane in the middle, lighter edges, a few specks to show movement. */
function drawGround(g: G, w: number, h: number, _ink: number, color: number, key: string): void {
  const edge = lighten(color, 18);
  g.fillStyle(edge).fillRect(0, 0, w, h);
  // Soft steps from the edge color to the lane color
  const steps = 6;
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const c = Phaser.Display.Color.Interpolate.ColorWithColor(
      Phaser.Display.Color.IntegerToColor(edge),
      Phaser.Display.Color.IntegerToColor(color),
      steps,
      i + 1,
    );
    const inset = w * (0.08 + t * 0.12);
    g.fillStyle(Phaser.Display.Color.GetColor(c.r, c.g, c.b)).fillRect(inset, 0, w - inset * 2, h);
  }
  // Specks (kept away from the top and bottom so the tile repeats cleanly)
  const rand = seeded(key);
  for (let i = 0; i < 70; i++) {
    const r = 2 + rand() * 5;
    const x = rand() * w;
    const y = r + rand() * (h - r * 2);
    const nearEdge = x < w * 0.25 || x > w * 0.75;
    g.fillStyle(nearEdge ? darken(edge, 15) : darken(color, 12), 0.7).fillCircle(x, y, r);
  }
}

/** Edge scenery: tires, gears, or a scrap blob. */
function drawProp(g: G, w: number, h: number, ink: number, color: number, key: string): void {
  const rand = seeded(key);
  if (key.includes('tires')) {
    for (let i = 0; i < 3; i++) {
      const x = w * (0.32 + i * 0.18);
      const y = h * (0.35 + (i % 2) * 0.25);
      g.fillStyle(0x2b2530).fillCircle(x, y, w * 0.2);
      g.lineStyle(ink, INK).strokeCircle(x, y, w * 0.2);
      g.fillStyle(darken(color, 30)).fillCircle(x, y, w * 0.08);
    }
    return;
  }
  if (key.includes('gear')) {
    drawGear(g, w / 2, h / 2, w * 0.38, ink, darken(color, 10));
    return;
  }
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const r = w * (0.28 + rand() * 0.16);
    return new Phaser.Math.Vector2(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
  });
  g.fillStyle(key.includes('cracked') ? 0x5a4a42 : color).fillPoints(pts, true);
  g.lineStyle(ink, INK).strokePoints(pts, true);
  g.lineStyle(Math.max(1, ink / 2), darken(color, 25));
  for (let i = 0; i < 4; i++) {
    const y = h * (0.35 + i * 0.1);
    g.lineBetween(w * (0.3 + rand() * 0.1), y, w * (0.6 + rand() * 0.1), y + h * 0.03);
  }
}

/** A stretchable panel: dark middle, amber border. */
function drawPanel(g: G, w: number, h: number, _ink: number, _color: number, key: string): void {
  const r = Math.min(w, h) * 0.18;
  const border = Math.min(w, h) * 0.06;
  const pressed = key.endsWith('pressed');
  g.fillStyle(INK).fillRoundedRect(0, 0, w, h, r);
  g.fillStyle(pressed ? darken(PALETTE.heroEnamel, 25) : PALETTE.heroEnamel).fillRoundedRect(border, border, w - border * 2, h - border * 2, r * 0.8);
  g.fillStyle(pressed ? 0x2a2240 : 0x3a2f52).fillRoundedRect(border * 2, border * 2, w - border * 4, h - border * 4, r * 0.6);
}

function drawGear(g: G, cx: number, cy: number, r: number, ink: number, color: number): void {
  const pts: Phaser.Math.Vector2[] = [];
  const teeth = 10;
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : r * 0.78;
    pts.push(new Phaser.Math.Vector2(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr));
  }
  g.fillStyle(color).fillPoints(pts, true);
  g.lineStyle(ink, INK).strokePoints(pts, true);
  g.fillStyle(INK).fillCircle(cx, cy, r * 0.25);
}

/** A white arrow with a dark outline, pointing at `angle` (0 = right). */
function drawArrow(g: G, w: number, h: number, ink: number, angle: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const s = Math.min(w, h) * 0.4;
  const rot = (x: number, y: number) =>
    new Phaser.Math.Vector2(cx + x * Math.cos(angle) - y * Math.sin(angle), cy + x * Math.sin(angle) + y * Math.cos(angle));
  const shape = [rot(-s, -s * 0.25), rot(0, -s * 0.25), rot(0, -s * 0.7), rot(s, 0), rot(0, s * 0.7), rot(0, s * 0.25), rot(-s, s * 0.25)];
  g.fillStyle(0xffffff).fillPoints(shape, true);
  g.lineStyle(ink, INK).strokePoints(shape, true);
}
