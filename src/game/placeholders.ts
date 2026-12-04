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
  // Small see-through sprites are drawn at 2× for sharpness; big background layers at 1× (they're huge)
  const scale = a.transparent && !a.file.includes('/backgrounds/') ? RENDER_SCALE : 1;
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
  // Scatter Pipe pellet: a round cyan pellet
  'shot-player-pellet': (g, w, h) => {
    g.fillStyle(INK).fillCircle(w / 2, h / 2, w / 2);
    g.fillStyle(PALETTE.playerShot).fillCircle(w / 2, h / 2, w * 0.38);
    g.fillStyle(0xffffff).fillCircle(w / 2, h / 2, w * 0.18);
  },
  // Bolt Driver bolt: long and thick
  'shot-player-bolt': (g, w, h) => {
    g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(PALETTE.playerShot).fillRoundedRect(w * 0.12, h * 0.03, w * 0.76, h * 0.94, w * 0.38);
    g.fillStyle(0xffffff).fillRoundedRect(w * 0.34, h * 0.08, w * 0.32, h * 0.84, w * 0.16);
  },
  // Cloud shadow: a soft blob made of overlapping circles (the game tints it dark)
  'fx-cloud': (g, w, h, _ink, _color, key) => {
    const rand = seeded(key);
    for (let layer = 0; layer < 4; layer++) {
      g.fillStyle(0xffffff, 0.22);
      for (let i = 0; i < 7; i++) {
        const r = w * (0.12 + rand() * 0.1) * (1 - layer * 0.15);
        g.fillCircle(w * (0.25 + rand() * 0.5), h * (0.3 + rand() * 0.4), r);
      }
    }
  },
  'bg-rustfall-mid': (g, w, h, ink, color, key) => drawEdgeLayer(g, w, h, ink, color, key, 0.2, 'dunes'),
  'bg-rustfall-canyon': (g, w, h, ink, color, key) => drawEdgeLayer(g, w, h, ink, color, key, 0.22, 'cliffs'),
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
  ['slot-', drawPartIcon],
  ['icon-nose-', drawPartIcon],
  ['icon-tail-', drawPartIcon],
  ['icon-shield-', drawPartIcon],
  ['icon-power-', drawPartIcon],
  ['portrait-hero-', drawHero],
  ['portrait-droid-', drawDroid],
  ['portrait-kestrel-', drawKestrel],
  ['portrait-null-', drawNull],
  ['portrait-scrapjaw-', drawScrapjaw],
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

/**
 * A see-through scenery layer: bumpy dunes or rock walls along both edges,
 * clear in the middle. The bumps repeat exactly every tile, so it scrolls forever.
 */
function drawEdgeLayer(g: G, w: number, h: number, ink: number, color: number, key: string, depth: number, style: 'dunes' | 'cliffs'): void {
  const rand = seeded(key);
  const bands = style === 'cliffs' ? 3 : 2;
  // Random wave sizes, using whole numbers of waves per tile so the top and bottom line up
  const waves = Array.from({ length: 3 }, (_, i) => ({ count: [2, 5, 9][i], amp: [0.05, 0.025, 0.012][i] * w, phase: rand() * Math.PI * 2 }));
  const wobble = (y: number, side: number) =>
    waves.reduce((sum, wv) => sum + wv.amp * Math.sin((y / h) * Math.PI * 2 * wv.count + wv.phase + side * 1.7), 0);

  for (const side of [0, 1]) {
    for (let band = 0; band < bands; band++) {
      // Outer bands are darker; each band reaches a bit less far into the middle
      const reach = w * depth * (1 - band * 0.28);
      const shade = style === 'cliffs' ? darken(color, 18 - band * 9) : lighten(color, band * 8);
      const pts: Phaser.Math.Vector2[] = [];
      const step = h / 48;
      for (let y = 0; y <= h + 0.1; y += step) {
        const edge = reach + wobble(y, side + band * 3);
        pts.push(new Phaser.Math.Vector2(side === 0 ? edge : w - edge, y));
      }
      const outer = side === 0 ? 0 : w;
      const poly = [new Phaser.Math.Vector2(outer, 0), ...pts, new Phaser.Math.Vector2(outer, h)];
      g.fillStyle(shade, 1).fillPoints(poly, true);
      g.lineStyle(ink, INK, 0.8).strokePoints(pts, false);
    }
  }
  // Half-buried scrap bits (kept off the tile's top and bottom edges)
  for (let i = 0; i < 18; i++) {
    const side = i % 2;
    const x = side === 0 ? rand() * w * depth * 0.7 : w - rand() * w * depth * 0.7;
    const y = 30 + rand() * (h - 60);
    const r = 6 + rand() * 12;
    g.fillStyle(rand() < 0.5 ? PALETTE.nullGunmetal : darken(color, 30), 1).fillRoundedRect(x - r, y - r * 0.6, r * 2, r * 1.2, 4);
    g.lineStyle(ink * 0.6, INK, 0.8).strokeRoundedRect(x - r, y - r * 0.6, r * 2, r * 1.2, 4);
  }
}

/** A hero avatar: round helmet and visor, in one of six colors. */
const HERO_COLORS = [PALETTE.heroEnamel, 0x5fb3ff, 0x9be27a, 0xff9fbd, 0xffd277, 0xb48cff];
function drawHero(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const n = Number(key.match(/hero-(\d)/)?.[1] ?? 1);
  const color = HERO_COLORS[(n - 1) % HERO_COLORS.length];
  const c = w / 2;
  g.fillStyle(PALETTE.canopy).fillCircle(c, c, c);
  g.fillStyle(INK).fillCircle(c, h * 0.55, w * 0.38);
  g.fillStyle(color).fillCircle(c, h * 0.55, w * 0.38 - ink); // helmet
  g.fillStyle(0xf2c9a0).fillRoundedRect(w * 0.3, h * 0.48, w * 0.4, h * 0.3, w * 0.1); // face
  g.fillStyle(INK).fillRoundedRect(w * 0.26, h * 0.34, w * 0.48, h * 0.16, w * 0.06); // goggles strap
  g.fillStyle(PALETTE.playerShot).fillCircle(w * 0.4, h * 0.42, w * 0.07).fillCircle(w * 0.6, h * 0.42, w * 0.07);
  g.fillStyle(INK).fillCircle(w * 0.42, h * 0.6, w * 0.025).fillCircle(w * 0.58, h * 0.6, w * 0.025); // eyes
  g.lineStyle(ink, INK).beginPath().arc(c, h * 0.66, w * 0.07, 0.2, Math.PI - 0.2).strokePath(); // smile
  g.fillStyle(darken(color, 25)).fillRect(w * 0.47, h * 0.18, w * 0.06, h * 0.12); // helmet stripe
}

/** The droid sidekick: a round head with big eyes. Mood changes the eyes and mouth. */
function drawDroid(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const mood = key.replace('portrait-droid-', '');
  const c = w / 2;
  g.fillStyle(PALETTE.canopy).fillCircle(c, c, c);
  g.lineStyle(ink, INK).lineBetween(c, h * 0.08, c, h * 0.24); // antenna
  g.fillStyle(mood === 'panic' ? PALETTE.heroPatch : PALETTE.supernovaGold).fillCircle(c, h * 0.08, w * 0.05);
  g.fillStyle(INK).fillRoundedRect(w * 0.18, h * 0.22, w * 0.64, h * 0.6, w * 0.2);
  g.fillStyle(PALETTE.nullGunmetalLight).fillRoundedRect(w * 0.18 + ink, h * 0.22 + ink, w * 0.64 - ink * 2, h * 0.6 - ink * 2, w * 0.18);
  g.fillStyle(0x1a2a33).fillRoundedRect(w * 0.26, h * 0.32, w * 0.48, h * 0.26, w * 0.1); // face screen
  const eyeR = mood === 'panic' ? w * 0.08 : w * 0.06;
  const eyeY = mood === 'worried' ? h * 0.47 : h * 0.44;
  g.fillStyle(PALETTE.playerShot).fillCircle(w * 0.39, eyeY, eyeR).fillCircle(w * 0.61, eyeY, eyeR);
  g.lineStyle(ink, PALETTE.playerShot);
  if (mood === 'happy') g.beginPath().arc(c, h * 0.62, w * 0.1, 0.3, Math.PI - 0.3).strokePath();
  else if (mood === 'neutral') g.lineBetween(w * 0.42, h * 0.68, w * 0.58, h * 0.68);
  else g.beginPath().arc(c, h * 0.74, w * 0.08, Math.PI + 0.4, -0.4).strokePath(); // worried or panic: frown
}

/**
 * Shop and slot icons: a simple picture of the part type.
 * Each part gets its own color (picked from its name) so they're easy to tell apart.
 */
const PART_COLORS = [PALETTE.heroEnamel, 0x5fb3ff, 0x9be27a, 0xff9fbd, 0xb48cff, PALETTE.playerShot];
function drawPartIcon(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const slotIcon = key.startsWith('slot-');
  const color = slotIcon ? PALETTE.nullGunmetalLight : PART_COLORS[Math.floor(seeded(key)() * PART_COLORS.length)];
  const c = w / 2;
  g.lineStyle(ink, INK);
  if (key.includes('hull')) {
    drawShip(g, w * 0.8, h * 0.8, ink, color);
    return;
  }
  if (key.includes('nose')) {
    // A cannon barrel pointing up
    g.fillStyle(color).fillRoundedRect(w * 0.38, h * 0.12, w * 0.24, h * 0.56, w * 0.06).strokeRoundedRect(w * 0.38, h * 0.12, w * 0.24, h * 0.56, w * 0.06);
    g.fillStyle(darken(color, 25)).fillRoundedRect(w * 0.26, h * 0.6, w * 0.48, h * 0.28, w * 0.08).strokeRoundedRect(w * 0.26, h * 0.6, w * 0.48, h * 0.28, w * 0.08);
    g.fillStyle(PALETTE.playerShot).fillCircle(c, h * 0.14, w * 0.07);
    return;
  }
  if (key.includes('tail')) {
    // A round turret with a barrel pointing down
    g.fillStyle(darken(color, 20)).fillRoundedRect(w * 0.42, h * 0.45, w * 0.16, h * 0.45, w * 0.05).strokeRoundedRect(w * 0.42, h * 0.45, w * 0.16, h * 0.45, w * 0.05);
    g.fillStyle(color).fillCircle(c, h * 0.4, w * 0.26).strokeCircle(c, h * 0.4, w * 0.26);
    g.fillStyle(0xffffff, 0.5).fillCircle(w * 0.42, h * 0.32, w * 0.07);
    return;
  }
  if (key.includes('shield')) {
    // A dome on a base, with a glow ring
    g.lineStyle(ink * 1.5, PALETTE.playerShot, 0.6).strokeCircle(c, h * 0.55, w * 0.42);
    g.lineStyle(ink, INK);
    g.fillStyle(color).slice(c, h * 0.62, w * 0.3, Math.PI, 0, false).fillPath();
    g.beginPath().arc(c, h * 0.62, w * 0.3, Math.PI, 0, false).closePath().strokePath();
    g.fillStyle(darken(color, 30)).fillRoundedRect(w * 0.16, h * 0.62, w * 0.68, h * 0.14, w * 0.04).strokeRoundedRect(w * 0.16, h * 0.62, w * 0.68, h * 0.14, w * 0.04);
    return;
  }
  if (key.includes('power')) {
    // A glowing battery cylinder with a lightning bolt
    g.fillStyle(color).fillRoundedRect(w * 0.28, h * 0.18, w * 0.44, h * 0.68, w * 0.1).strokeRoundedRect(w * 0.28, h * 0.18, w * 0.44, h * 0.68, w * 0.1);
    g.fillStyle(darken(color, 30)).fillRect(w * 0.4, h * 0.1, w * 0.2, h * 0.08).strokeRect(w * 0.4, h * 0.1, w * 0.2, h * 0.08);
    g.fillStyle(0xffffff).fillTriangle(w * 0.54, h * 0.28, w * 0.38, h * 0.56, w * 0.52, h * 0.52);
    g.fillTriangle(w * 0.46, h * 0.76, w * 0.62, h * 0.48, w * 0.48, h * 0.52);
    return;
  }
  // Wingbot slots: a little drone with an arrow showing which side
  g.fillStyle(color).fillCircle(c, h * 0.32, w * 0.2).strokeCircle(c, h * 0.32, w * 0.2);
  g.fillStyle(PALETTE.playerShot).fillCircle(c, h * 0.3, w * 0.07);
  g.translateCanvas(0, h * 0.5);
  drawArrow(g, w, h * 0.5, ink, key.includes('left') ? Math.PI : 0);
  g.translateCanvas(0, -h * 0.5);
}

/** Old Kestrel: grey hair, goggles up on the forehead, a big bushy mustache. */
function drawKestrel(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const mood = key.replace('portrait-kestrel-', '');
  const c = w / 2;
  g.fillStyle(0x6b4f3a).fillCircle(c, c, c); // warm workshop background
  g.fillStyle(0x7a5a3a).fillCircle(c, h * 1.05, w * 0.33); // jacket
  g.fillStyle(INK).fillCircle(c, h * 0.5, w * 0.3);
  g.fillStyle(0xe8b48a).fillCircle(c, h * 0.5, w * 0.3 - ink); // face
  g.fillStyle(0xd9d9d9).fillEllipse(c, h * 0.26, w * 0.56, h * 0.18); // grey hair
  g.fillStyle(INK).fillRoundedRect(w * 0.26, h * 0.27, w * 0.48, h * 0.1, w * 0.04); // goggles strap
  g.fillStyle(PALETTE.supernovaGold).fillCircle(w * 0.4, h * 0.32, w * 0.07).fillCircle(w * 0.6, h * 0.32, w * 0.07);
  const browY = mood === 'worried' ? h * 0.42 : h * 0.44;
  g.lineStyle(ink * 1.4, 0xd9d9d9);
  if (mood === 'worried') {
    g.lineBetween(w * 0.34, browY + h * 0.02, w * 0.44, browY).lineBetween(w * 0.56, browY, w * 0.66, browY + h * 0.02);
  } else {
    g.lineBetween(w * 0.34, browY, w * 0.44, browY + h * 0.02).lineBetween(w * 0.56, browY + h * 0.02, w * 0.66, browY);
  }
  g.fillStyle(INK).fillCircle(w * 0.4, h * 0.5, w * 0.025).fillCircle(w * 0.6, h * 0.5, w * 0.025); // eyes
  g.fillStyle(0xd9d9d9).fillEllipse(w * 0.42, h * 0.62, w * 0.2, h * 0.08).fillEllipse(w * 0.58, h * 0.62, w * 0.2, h * 0.08); // mustache
  if (mood === 'happy') g.lineStyle(ink, INK).beginPath().arc(c, h * 0.66, w * 0.06, 0.3, Math.PI - 0.3).strokePath();
}

/** Emperor Null: a sleek dark robot head with one huge ring eye. Smug = narrowed, annoyed = glitchy. */
function drawNull(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const mood = key.replace('portrait-null-', '');
  const c = w / 2;
  g.fillStyle(0x1a1028).fillCircle(c, c, c);
  g.fillStyle(INK).fillRoundedRect(w * 0.16, h * 0.16, w * 0.68, h * 0.7, w * 0.22);
  g.fillStyle(PALETTE.nullGunmetal).fillRoundedRect(w * 0.16 + ink, h * 0.16 + ink, w * 0.68 - ink * 2, h * 0.7 - ink * 2, w * 0.2);
  g.fillStyle(PALETTE.nullGunmetalLight).fillRect(w * 0.47, h * 0.17, w * 0.06, h * 0.12); // crest
  // The ring eye
  g.fillStyle(INK).fillCircle(c, h * 0.5, w * 0.22);
  g.lineStyle(w * 0.05, PALETTE.enemyShotRim).strokeCircle(c, h * 0.5, w * 0.16);
  g.fillStyle(PALETTE.enemyShotFill).fillCircle(c, h * 0.5, w * 0.07);
  if (mood === 'happy') {
    // Smug: the eye half closed
    g.fillStyle(PALETTE.nullGunmetal).fillRect(w * 0.26, h * 0.27, w * 0.48, h * 0.17);
    g.lineStyle(ink, INK).lineBetween(w * 0.28, h * 0.44, w * 0.72, h * 0.44);
  }
  if (mood === 'worried') {
    // Glitching: little offset stripes
    const rand = seeded(key);
    for (let i = 0; i < 6; i++) g.fillStyle(i % 2 ? PALETTE.playerShot : PALETTE.enemyShotRim, 0.7).fillRect(w * (0.15 + rand() * 0.4), h * (0.25 + rand() * 0.5), w * (0.1 + rand() * 0.25), h * 0.025);
  }
  g.fillStyle(INK).fillRoundedRect(w * 0.36, h * 0.75, w * 0.28, h * 0.05, w * 0.02); // mouth grille
}

/** Scrapjaw: a huge junk robot that's mostly jaw, with big square teeth. */
function drawScrapjaw(g: G, w: number, h: number, ink: number): void {
  const c = w / 2;
  g.fillStyle(0x3a2420).fillCircle(c, c, c);
  g.lineStyle(ink, INK);
  g.fillStyle(0x8a5a3a).fillRoundedRect(w * 0.2, h * 0.2, w * 0.6, h * 0.32, w * 0.08).strokeRoundedRect(w * 0.2, h * 0.2, w * 0.6, h * 0.32, w * 0.08); // head
  g.fillStyle(PALETTE.heroPatch).fillCircle(w * 0.38, h * 0.34, w * 0.06).fillCircle(w * 0.62, h * 0.34, w * 0.06); // eyes
  g.fillStyle(0x6a4430).fillRoundedRect(w * 0.14, h * 0.52, w * 0.72, h * 0.3, w * 0.1).strokeRoundedRect(w * 0.14, h * 0.52, w * 0.72, h * 0.3, w * 0.1); // jaw
  g.fillStyle(0xf2ead8);
  for (let i = 0; i < 5; i++) {
    const x = w * (0.22 + i * 0.115);
    g.fillRect(x, h * 0.5, w * 0.08, h * 0.08).strokeRect(x, h * 0.5, w * 0.08, h * 0.08);
  }
  g.fillStyle(PALETTE.nullGunmetalLight).fillCircle(w * 0.2, h * 0.67, w * 0.04).fillCircle(w * 0.8, h * 0.67, w * 0.04); // bolts
}
