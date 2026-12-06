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
import { type Drawer, type G, INK, darken, hazard, lighten, seeded, v } from './drawKit';
import { WORLD_LOOKS } from '../data/worlds/looks';
import { drawDecal } from './placeholderDecals';
import { BOOST_LOOKS } from './boostLooks';

/** Picks a texture size: 2× the on-screen size for sprites, 1× for big backgrounds. */
function textureSize(a: ImageAsset): [number, number] {
  if (a.display === 'stretch') return a.size; // 9-slice borders are measured on the real size
  if (a.key.startsWith('decal-')) return a.size; // stickers are also shown big in the Paint Shop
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
  const draw =
    SPECIAL[a.key] ?? WORLD_LOOKS[a.key] ?? SPECIAL_PREFIX.find(([prefix]) => a.key.startsWith(prefix))?.[1] ?? SHAPES[a.placeholder.shape];
  draw(g, w, h, ink, a.placeholder.color, a.key);
  g.generateTexture(a.key, w, h);
  g.destroy();
}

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
  // --- New weapons -----------------------------------------------------------
  // Wrench Saw blade: wrenches arranged like spokes, their jaws make the teeth (the game spins it)
  'blade-wrench-saw': (g, w, h, ink) => drawWrenchBlade(g, w / 2, h / 2, w * 0.48, ink),
  // Boom Tube missile, nose up: white body, red nose, little fins, cyan flame
  'shot-player-missile': (g, w, h, ink) => {
    g.fillStyle(PALETTE.playerShot).fillTriangle(w * 0.3, h * 0.8, w * 0.7, h * 0.8, w / 2, h);
    g.fillStyle(0xffffff).fillTriangle(w * 0.4, h * 0.8, w * 0.6, h * 0.8, w / 2, h * 0.93);
    g.lineStyle(ink, INK);
    g.fillStyle(PALETTE.heroPatch).fillTriangle(w * 0.08, h * 0.82, w * 0.3, h * 0.55, w * 0.3, h * 0.78).strokeTriangle(w * 0.08, h * 0.82, w * 0.3, h * 0.55, w * 0.3, h * 0.78);
    g.fillTriangle(w * 0.92, h * 0.82, w * 0.7, h * 0.55, w * 0.7, h * 0.78).strokeTriangle(w * 0.92, h * 0.82, w * 0.7, h * 0.55, w * 0.7, h * 0.78);
    g.fillStyle(0xf2ece0).fillRoundedRect(w * 0.27, h * 0.18, w * 0.46, h * 0.62, w * 0.12).strokeRoundedRect(w * 0.27, h * 0.18, w * 0.46, h * 0.62, w * 0.12);
    g.fillStyle(PALETTE.heroPatch).fillTriangle(w * 0.27, h * 0.24, w * 0.73, h * 0.24, w / 2, h * 0.02).strokeTriangle(w * 0.27, h * 0.24, w * 0.73, h * 0.24, w / 2, h * 0.02);
    g.fillStyle(PALETTE.heroPatch).fillRect(w * 0.27, h * 0.46, w * 0.46, h * 0.07);
  },
  // Wishbone shot: a cyan chevron pointing up
  'shot-player-chevron': (g, w, h, ink) => {
    const shape = [v(w * 0.5, h * 0.04), v(w * 0.96, h * 0.72), v(w * 0.74, h * 0.96), v(w * 0.5, h * 0.58), v(w * 0.26, h * 0.96), v(w * 0.04, h * 0.72)];
    g.fillStyle(PALETTE.playerShot).fillPoints(shape, true);
    g.lineStyle(ink, INK).strokePoints(shape, true);
    g.lineStyle(Math.max(1, ink), 0xffffff).strokePoints([v(w * 0.2, h * 0.72), v(w * 0.5, h * 0.26), v(w * 0.8, h * 0.72)], false);
  },
  // Nail Gun nail, point up: silver shaft, flat head at the bottom, cyan glow
  'shot-player-nail': (g, w, h) => {
    g.fillStyle(PALETTE.playerShot, 0.55).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(0xdfe6ee).fillTriangle(w * 0.3, h * 0.2, w * 0.7, h * 0.2, w / 2, h * 0.02);
    g.fillRect(w * 0.3, h * 0.2, w * 0.4, h * 0.66);
    g.fillStyle(0xffffff).fillRect(w * 0.12, h * 0.84, w * 0.76, h * 0.1);
  },
  'icon-nose-wrench-saw': (g, w, h, ink) => {
    g.lineStyle(ink, INK).fillStyle(PALETTE.nullGunmetal).fillRoundedRect(w * 0.42, h * 0.5, w * 0.16, h * 0.42, w * 0.04).strokeRoundedRect(w * 0.42, h * 0.5, w * 0.16, h * 0.42, w * 0.04);
    drawWrenchBlade(g, w / 2, h * 0.42, w * 0.36, ink);
  },
  'icon-nose-boom-tube': (g, w, h, ink) => {
    g.lineStyle(ink, INK);
    // The missile peeking out of the top, then the tube in front of it
    g.fillStyle(0xf2ece0).fillRoundedRect(w * 0.38, h * 0.16, w * 0.24, h * 0.3, w * 0.06).strokeRoundedRect(w * 0.38, h * 0.16, w * 0.24, h * 0.3, w * 0.06);
    g.fillStyle(PALETTE.heroPatch).fillTriangle(w * 0.38, h * 0.2, w * 0.62, h * 0.2, w / 2, h * 0.06).strokeTriangle(w * 0.38, h * 0.2, w * 0.62, h * 0.2, w / 2, h * 0.06);
    g.fillStyle(0x7a8a99).fillRoundedRect(w * 0.26, h * 0.34, w * 0.48, h * 0.56, w * 0.08).strokeRoundedRect(w * 0.26, h * 0.34, w * 0.48, h * 0.56, w * 0.08);
    hazard(g, w * 0.26 + ink, h * 0.38, w * 0.48 - ink * 2, h * 0.08);
    g.lineStyle(ink, INK).strokeRect(w * 0.26 + ink, h * 0.38, w * 0.48 - ink * 2, h * 0.08);
  },
  'icon-nose-wishbone': (g, w, h, ink) => {
    // A Y: two barrels angled apart, joined at a base block
    for (const side of [-1, 1]) {
      const tip = v(w / 2 + side * w * 0.26, h * 0.12);
      g.lineStyle(w * 0.16, INK).lineBetween(w / 2, h * 0.62, tip.x, tip.y);
      g.lineStyle(w * 0.1, 0x9be27a).lineBetween(w / 2, h * 0.62, tip.x, tip.y);
      g.fillStyle(PALETTE.playerShot).fillCircle(tip.x, tip.y, w * 0.05);
    }
    g.fillStyle(darken(0x9be27a, 30)).fillRoundedRect(w * 0.3, h * 0.58, w * 0.4, h * 0.3, w * 0.08);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.3, h * 0.58, w * 0.4, h * 0.3, w * 0.08);
  },
  'icon-nose-nail-gun': (g, w, h, ink) => {
    g.lineStyle(ink, INK);
    g.fillStyle(0xb48cff).fillRoundedRect(w * 0.42, h * 0.1, w * 0.16, h * 0.5, w * 0.03).strokeRoundedRect(w * 0.42, h * 0.1, w * 0.16, h * 0.5, w * 0.03);
    g.fillStyle(darken(0xb48cff, 30)).fillRoundedRect(w * 0.28, h * 0.5, w * 0.44, h * 0.36, w * 0.08).strokeRoundedRect(w * 0.28, h * 0.5, w * 0.44, h * 0.36, w * 0.08);
    // The nail strip along the side
    g.fillStyle(0xdfe6ee).fillRect(w * 0.62, h * 0.2, w * 0.12, h * 0.42).strokeRect(w * 0.62, h * 0.2, w * 0.12, h * 0.42);
    g.lineStyle(Math.max(1, ink / 2), INK);
    for (let i = 1; i < 6; i++) g.lineBetween(w * 0.62, h * (0.2 + i * 0.07), w * 0.74, h * (0.2 + i * 0.07));
    g.fillStyle(PALETTE.playerShot).fillCircle(w / 2, h * 0.11, w * 0.05);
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
  ...BOOST_LOOKS, // the rare power-up pickups (src/game/boostLooks.ts)
};

/** Drawings shared by every key that starts with a prefix. */
const SPECIAL_PREFIX: [string, Drawer][] = [
  ['hull-', drawHullLook],
  ['wing-', drawWingbot],
  ['mount-', drawMount],
  ['decal-', drawDecal],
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

// ---------------------------------------------------------------------------
// The player's ships: a real starfighter shape that gets cooler with each look
// ---------------------------------------------------------------------------

/** Body shape for each hull. Numbers are fractions of the canvas. */
const HULL_SHAPES: Record<string, { body: number; nose: number; tail: number; root: number; tip: number; span: number; engines: number }> = {
  scrapper: { body: 0.1, nose: 0.12, tail: 0.84, root: 0.42, tip: 0.66, span: 0.36, engines: 1 },
  'dune-hopper': { body: 0.075, nose: 0.08, tail: 0.88, root: 0.46, tip: 0.8, span: 0.32, engines: 1 },
  'tin-turtle': { body: 0.17, nose: 0.18, tail: 0.84, root: 0.44, tip: 0.6, span: 0.34, engines: 2 },
  'rift-runner': { body: 0.08, nose: 0.1, tail: 0.9, root: 0.38, tip: 0.6, span: 0.4, engines: 2 }, // the true ending's legendary hull
  // One hull per world's shop (the depth pass)
  'snow-owl': { body: 0.12, nose: 0.13, tail: 0.84, root: 0.4, tip: 0.62, span: 0.4, engines: 1 }, // round, fluffy wings
  'tree-frog': { body: 0.13, nose: 0.15, tail: 0.82, root: 0.46, tip: 0.7, span: 0.38, engines: 2 }, // stubby jumper
  'reef-ray': { body: 0.09, nose: 0.1, tail: 0.92, root: 0.34, tip: 0.56, span: 0.44, engines: 1 }, // wide, flat ray wings
  'neon-moth': { body: 0.08, nose: 0.1, tail: 0.86, root: 0.32, tip: 0.72, span: 0.42, engines: 2 }, // big swept moth wings
  'brass-beetle': { body: 0.16, nose: 0.14, tail: 0.84, root: 0.42, tip: 0.6, span: 0.36, engines: 2 }, // a round shell
};

/** "hull-dune-hopper-3" → the Dune Hopper's look 3. */
function drawHullLook(g: G, w: number, h: number, ink: number, color: number, key: string): void {
  const m = key.match(/^hull-(.+)-(\d)$/);
  drawFighter(g, w, h, ink, color, m?.[1] ?? 'scrapper', Number(m?.[2] ?? 1));
}

function drawFighter(g: G, w: number, h: number, ink: number, color: number, hullId: string, look: number): void {
  const base = HULL_SHAPES[hullId] ?? HULL_SHAPES.scrapper;
  const L = look - 1; // 0–3
  const V = (x: number, y: number) => new Phaser.Math.Vector2(x * w, y * h);
  const cx = 0.5;
  const bw = base.body;
  const noseY = base.nose - L * 0.025; // the nose gets longer
  const span = Math.min(0.47, base.span + L * 0.035); // and the wings wider
  const tailY = base.tail;
  const engines = Math.min(3, base.engines + Math.floor(look / 2));
  const hiTech = look >= 3;
  const hero = look === 4;
  const bodyColor = hero ? 0xf2f0ea : color;
  const shade = darken(bodyColor, hero ? 10 : 14);
  const glowLine = 0x43edff;

  const poly = (pts: Phaser.Math.Vector2[], fill: number, stroke = true) => {
    g.fillStyle(fill, 1).fillPoints(pts, true);
    if (stroke) g.lineStyle(ink, INK, 1).strokePoints(pts, true);
  };
  const mirror = (pts: [number, number][]) => pts.map(([x, y]) => V(1 - x, y));

  // Wings (behind the body)
  const wing: [number, number][] = [
    [cx - bw, base.root],
    [cx - span, base.tip - (hiTech ? 0.04 : 0)],
    [cx - span + 0.05, base.tip + 0.07],
    [cx - bw, base.tip + 0.1],
  ];
  poly(wing.map(([x, y]) => V(x, y)), color);
  poly(mirror(wing), darken(color, 12));
  if (hero) {
    // White armor plates on the wings
    const plate: [number, number][] = [
      [cx - bw - 0.02, base.root + 0.06],
      [cx - span + 0.06, base.tip - 0.01],
      [cx - span + 0.08, base.tip + 0.04],
      [cx - bw - 0.02, base.tip + 0.06],
    ];
    poly(plate.map(([x, y]) => V(x, y)), 0xf2f0ea, false);
    poly(mirror(plate), 0xdcd8d0, false);
  } else if (look === 2) {
    const plate: [number, number][] = [
      [cx - bw - 0.03, base.root + 0.08],
      [cx - span + 0.1, base.tip],
      [cx - bw - 0.03, base.tip + 0.04],
    ];
    poly(plate.map(([x, y]) => V(x, y)), lighten(color, 14), false);
    poly(mirror(plate), lighten(color, 6), false);
  } else if (look === 1) {
    // Junk: a coral patch on one wing, a tan panel on the other
    const patch: [number, number][] = [
      [cx - bw - 0.04, base.root + 0.1],
      [cx - span + 0.12, base.tip - 0.02],
      [cx - span + 0.14, base.tip + 0.04],
      [cx - bw - 0.04, base.tip + 0.04],
    ];
    poly(patch.map(([x, y]) => V(x, y)), PALETTE.heroPatch);
    poly(mirror(patch), 0xf2d9a8);
  }
  if (hiTech) {
    // Glowing lines along the front edge of each wing
    g.lineStyle(ink * 0.9, glowLine, 1);
    for (const side of [-1, 1]) {
      g.lineBetween((cx + side * bw) * w, (base.root + 0.03) * h, (cx + side * (span - 0.02)) * w, (base.tip - 0.01) * h);
    }
  }
  if (look >= 2) {
    // Wingtip cannons, and on look 4 wingtip lights
    for (const side of [-1, 1]) {
      const x = cx + side * (span - 0.02);
      g.fillStyle(PALETTE.nullGunmetal, 1).fillRect((x - 0.012) * w, (base.tip - 0.12) * h, 0.024 * w, 0.12 * h);
      g.lineStyle(ink * 0.7, INK, 1).strokeRect((x - 0.012) * w, (base.tip - 0.12) * h, 0.024 * w, 0.12 * h);
      if (hero) g.fillStyle(glowLine, 1).fillCircle(x * w, (base.tip + 0.02) * h, 0.022 * w);
    }
  }

  // Tail fins (look 3+)
  if (hiTech) {
    const fin: [number, number][] = [
      [cx - bw, tailY - 0.16],
      [cx - bw - 0.09, tailY + 0.03],
      [cx - bw, tailY - 0.02],
    ];
    poly(fin.map(([x, y]) => V(x, y)), darken(color, 8));
    poly(mirror(fin), darken(color, 18));
  }

  // Engines
  const gap = 0.085;
  for (let i = 0; i < engines; i++) {
    const x = cx + (i - (engines - 1) / 2) * gap;
    const ew = hiTech ? 0.07 : 0.06;
    g.fillStyle(0x8a8296, 1).fillRoundedRect((x - ew / 2) * w, (tailY - 0.07) * h, ew * w, 0.12 * h, 0.015 * w);
    g.lineStyle(ink, INK, 1).strokeRoundedRect((x - ew / 2) * w, (tailY - 0.07) * h, ew * w, 0.12 * h, 0.015 * w);
    g.fillStyle(hiTech ? glowLine : 0x3a3346, 1).fillRect((x - ew / 3) * w, (tailY + 0.025) * h, (ew * 2 / 3) * w, 0.02 * h);
  }

  // The body
  const body: [number, number][] = [
    [cx, noseY],
    [cx + bw * 0.6, noseY + 0.13],
    [cx + bw, 0.38],
    [cx + bw, tailY - 0.04],
    [cx + bw * 0.7, tailY],
    [cx - bw * 0.7, tailY],
    [cx - bw, tailY - 0.04],
    [cx - bw, 0.38],
    [cx - bw * 0.6, noseY + 0.13],
  ];
  poly(body.map(([x, y]) => V(x, y)), bodyColor, false);
  // Flat shadow on the right half
  poly([V(cx, noseY), V(cx + bw * 0.6, noseY + 0.13), V(cx + bw, 0.38), V(cx + bw, tailY - 0.04), V(cx + bw * 0.7, tailY), V(cx, tailY)], shade, false);
  g.lineStyle(ink, INK, 1).strokePoints(body.map(([x, y]) => V(x, y)), true);

  if (hero) {
    // Gold racing stripe and a glowing power core
    g.fillStyle(PALETTE.supernovaGold, 1).fillRect((cx - 0.012) * w, (noseY + 0.08) * h, 0.024 * w, (tailY - noseY - 0.14) * h);
    g.fillStyle(glowLine, 1).fillCircle(cx * w, 0.55 * h, 0.035 * w);
    g.lineStyle(ink * 0.7, INK, 1).strokeCircle(cx * w, 0.55 * h, 0.035 * w);
    // Little canards by the nose
    poly([V(cx - bw * 0.8, 0.27), V(cx - bw - 0.07, 0.34), V(cx - bw * 0.8, 0.36)], color);
    poly([V(1 - cx + bw * 0.8, 0.27), V(1 - cx + bw + 0.07, 0.34), V(1 - cx + bw * 0.8, 0.36)], darken(color, 12));
  } else if (hiTech) {
    g.lineStyle(ink * 0.9, glowLine, 1).lineBetween(cx * w, 0.42 * h, cx * w, (tailY - 0.1) * h);
  } else if (look === 1) {
    // Tape and rivets
    g.fillStyle(0xe8dccb, 0.9).fillRect((cx - bw * 0.9) * w, 0.6 * h, bw * 1.2 * w, 0.03 * h);
    for (const y of [0.47, 0.53, 0.7]) g.fillStyle(0xf2d9a8, 1).fillCircle((cx - bw * 0.5) * w, y * h, 0.012 * w);
  } else {
    for (const y of [0.47, 0.53, 0.59, 0.65]) g.fillStyle(lighten(color, 20), 1).fillCircle((cx - bw * 0.55) * w, y * h, 0.01 * w);
  }

  // Canopy
  const canopyLen = hiTech ? 0.17 : 0.13;
  g.fillStyle(PALETTE.canopy, 1).fillEllipse(cx * w, (0.3 - L * 0.01) * h, bw * 1.25 * w, canopyLen * h);
  g.lineStyle(ink, INK, 1).strokeEllipse(cx * w, (0.3 - L * 0.01) * h, bw * 1.25 * w, canopyLen * h);
  g.fillStyle(0xffffff, 0.8).fillEllipse((cx - bw * 0.2) * w, (0.27 - L * 0.01) * h, bw * 0.35 * w, canopyLen * 0.35 * h);

  // Gun tip
  g.fillStyle(PALETTE.nullGunmetal, 1).fillRect((cx - 0.015) * w, (noseY - 0.03) * h, 0.03 * w, 0.05 * h);
  g.lineStyle(ink * 0.7, INK, 1).strokeRect((cx - 0.015) * w, (noseY - 0.03) * h, 0.03 * w, 0.05 * h);
}

/** Wingbots: little escort ships, not balls. */
function drawWingbot(g: G, w: number, h: number, ink: number, color: number, key: string): void {
  const V = (x: number, y: number) => new Phaser.Math.Vector2(x * w, y * h);
  g.lineStyle(ink, INK, 1);
  if (key.includes('saw-bot')) {
    // A little saw blade around a round body with one eye (the game spins it)
    drawWrenchBlade(g, w / 2, h / 2, w * 0.47, ink);
    g.fillStyle(color, 1).fillCircle(w / 2, h / 2, w * 0.2);
    g.lineStyle(ink, INK, 1).strokeCircle(w / 2, h / 2, w * 0.2);
    g.fillStyle(PALETTE.outline, 1).fillCircle(w / 2, h / 2, w * 0.09);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(w / 2, h / 2, w * 0.055);
    return;
  }
  if (key.includes('mini-boom')) {
    // A stubby pod with one fat missile on top
    g.fillStyle(0xf2ece0, 1).fillRoundedRect(0.4 * w, 0.08 * h, 0.2 * w, 0.42 * h, 0.08 * w).strokeRoundedRect(0.4 * w, 0.08 * h, 0.2 * w, 0.42 * h, 0.08 * w);
    g.fillStyle(PALETTE.heroPatch, 1).fillTriangle(0.4 * w, 0.16 * h, 0.6 * w, 0.16 * h, 0.5 * w, 0.02 * h);
    g.fillStyle(color, 1).fillRoundedRect(0.22 * w, 0.4 * h, 0.56 * w, 0.42 * h, 0.14 * w).strokeRoundedRect(0.22 * w, 0.4 * h, 0.56 * w, 0.42 * h, 0.14 * w);
    hazard(g, 0.26 * w, 0.62 * h, 0.48 * w, 0.08 * h);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(0.5 * w, 0.52 * h, 0.06 * w);
    return;
  }
  if (key.includes('wishbone')) {
    // A tiny drone with a Y-shaped twin barrel at the front
    for (const side of [-1, 1]) {
      g.lineStyle(0.1 * w, INK, 1).lineBetween(0.5 * w, 0.45 * h, (0.5 + side * 0.18) * w, 0.08 * h);
      g.lineStyle(0.06 * w, 0x9be27a, 1).lineBetween(0.5 * w, 0.45 * h, (0.5 + side * 0.18) * w, 0.08 * h);
    }
    const body = [V(0.5, 0.3), V(0.68, 0.56), V(0.9, 0.76), V(0.5, 0.92), V(0.1, 0.76), V(0.32, 0.56)];
    g.fillStyle(color, 1).fillPoints(body, true);
    g.lineStyle(ink, INK, 1).strokePoints(body, true);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(0.5 * w, 0.62 * h, 0.07 * w);
    return;
  }
  if (key.includes('rocket')) {
    // A pod with two rockets showing
    for (const x of [0.36, 0.64]) {
      g.fillStyle(0xe8dccb, 1).fillRoundedRect((x - 0.06) * w, 0.12 * h, 0.12 * w, 0.34 * h, 0.05 * w).strokeRoundedRect((x - 0.06) * w, 0.12 * h, 0.12 * w, 0.34 * h, 0.05 * w);
      g.fillStyle(PALETTE.heroPatch, 1).fillTriangle((x - 0.06) * w, 0.2 * h, (x + 0.06) * w, 0.2 * h, x * w, 0.06 * h);
    }
    g.fillStyle(color, 1).fillRoundedRect(0.24 * w, 0.36 * h, 0.52 * w, 0.44 * h, 0.12 * w).strokeRoundedRect(0.24 * w, 0.36 * h, 0.52 * w, 0.44 * h, 0.12 * w);
    g.fillStyle(darken(color, 15), 1).fillTriangle(0.24 * w, 0.66 * h, 0.12 * w, 0.88 * h, 0.3 * w, 0.8 * h);
    g.fillTriangle(0.76 * w, 0.66 * h, 0.88 * w, 0.88 * h, 0.7 * w, 0.8 * h);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(0.5 * w, 0.56 * h, 0.07 * w);
    return;
  }
  // Buzz Drone: a tiny delta fighter with a glowing eye
  const body = [V(0.5, 0.08), V(0.66, 0.5), V(0.9, 0.72), V(0.6, 0.78), V(0.5, 0.9), V(0.4, 0.78), V(0.1, 0.72), V(0.34, 0.5)];
  g.fillStyle(color, 1).fillPoints(body, true);
  g.fillStyle(darken(color, 14), 1).fillPoints([V(0.5, 0.08), V(0.66, 0.5), V(0.9, 0.72), V(0.6, 0.78), V(0.5, 0.9)], true);
  g.lineStyle(ink, INK, 1).strokePoints(body, true);
  g.fillStyle(PALETTE.outline, 1).fillCircle(0.5 * w, 0.48 * h, 0.1 * w);
  g.fillStyle(PALETTE.playerShot, 1).fillCircle(0.5 * w, 0.48 * h, 0.06 * w);
}

/** Guns bolted onto the ship. */
function drawMount(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const metal = PALETTE.nullGunmetalLight;
  g.lineStyle(ink, INK, 1);
  if (key.includes('wrench-saw')) {
    // A stubby arm pointing up, with the axle hub the blade spins on
    g.fillStyle(PALETTE.nullGunmetal, 1).fillRoundedRect(w * 0.4, h * 0.12, w * 0.2, h * 0.7, w * 0.05);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.4, h * 0.12, w * 0.2, h * 0.7, w * 0.05);
    g.fillStyle(metal, 1).fillCircle(w / 2, h * 0.14, w * 0.13).strokeCircle(w / 2, h * 0.14, w * 0.13);
    return;
  }
  if (key.includes('boom-tube')) {
    // One wide launch tube pointing up, with a dark opening and a hazard stripe
    g.fillStyle(0x7a8a99, 1).fillRoundedRect(w * 0.27, h * 0.08, w * 0.46, h * 0.74, w * 0.08);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.27, h * 0.08, w * 0.46, h * 0.74, w * 0.08);
    g.fillStyle(INK, 1).fillEllipse(w / 2, h * 0.14, w * 0.34, h * 0.1);
    hazard(g, w * 0.27 + ink, h * 0.24, w * 0.46 - ink * 2, h * 0.08);
    return;
  }
  if (key.includes('wishbone')) {
    // A Y-shaped fork: two short barrels angled out
    for (const side of [-1, 1]) {
      const a = Phaser.Math.DegToRad(side * 14);
      const bx = w / 2 + Math.sin(a) * w * 0.48;
      const by = h * 0.62 - Math.cos(a) * h * 0.5;
      g.lineStyle(w * 0.14, INK, 1).lineBetween(w / 2, h * 0.62, bx, by);
      g.lineStyle(w * 0.08, metal, 1).lineBetween(w / 2, h * 0.62, bx, by);
      g.fillStyle(PALETTE.playerShot, 1).fillCircle(bx, by, w * 0.045);
    }
    g.fillStyle(PALETTE.nullGunmetal, 1).fillRoundedRect(w * 0.32, h * 0.56, w * 0.36, h * 0.2, w * 0.06);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.32, h * 0.56, w * 0.36, h * 0.2, w * 0.06);
    return;
  }
  if (key.includes('nail-gun')) {
    // A short square barrel pointing up, with a strip of nails along one side
    g.fillStyle(metal, 1).fillRect(w * 0.41, h * 0.06, w * 0.18, h * 0.66);
    g.lineStyle(ink, INK, 1).strokeRect(w * 0.41, h * 0.06, w * 0.18, h * 0.66);
    g.fillStyle(0xdfe6ee, 1).fillRect(w * 0.6, h * 0.24, w * 0.1, h * 0.44);
    g.lineStyle(Math.max(1, ink / 2), INK, 1).strokeRect(w * 0.6, h * 0.24, w * 0.1, h * 0.44);
    g.fillStyle(PALETTE.playerShot, 1).fillCircle(w / 2, h * 0.08, w * 0.05);
    g.fillStyle(PALETTE.nullGunmetal, 1).fillRoundedRect(w * 0.3, h * 0.62, w * 0.4, h * 0.18, w * 0.05);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.3, h * 0.62, w * 0.4, h * 0.18, w * 0.05);
    return;
  }
  if (key.includes('scatter')) {
    // Three short barrels fanned out, on a base block
    for (const angle of [-22, 0, 22]) {
      const a = Phaser.Math.DegToRad(angle);
      const bx = w / 2 + Math.sin(a) * w * 0.3;
      const by = h * 0.55 - Math.cos(a) * h * 0.38;
      g.lineStyle(w * 0.13, INK, 1).lineBetween(w / 2, h * 0.55, bx, by);
      g.lineStyle(w * 0.08, metal, 1).lineBetween(w / 2, h * 0.55, bx, by);
      g.fillStyle(PALETTE.playerShot, 1).fillCircle(bx, by, w * 0.045);
    }
    g.fillStyle(PALETTE.nullGunmetal, 1).fillRoundedRect(w * 0.3, h * 0.48, w * 0.4, h * 0.22, w * 0.06);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.3, h * 0.48, w * 0.4, h * 0.22, w * 0.06);
    return;
  }
  if (key.includes('bolt')) {
    // Twin rails with a glowing core between them
    g.fillStyle(PALETTE.playerShot, 0.9).fillRoundedRect(w * 0.44, h * 0.1, w * 0.12, h * 0.6, w * 0.05);
    for (const x of [0.3, 0.6]) {
      g.fillStyle(metal, 1).fillRoundedRect(x * w, h * 0.04, w * 0.1, h * 0.72, w * 0.03);
      g.lineStyle(ink, INK, 1).strokeRoundedRect(x * w, h * 0.04, w * 0.1, h * 0.72, w * 0.03);
    }
    g.fillStyle(0xffffff, 1).fillRoundedRect(w * 0.47, h * 0.14, w * 0.06, h * 0.5, w * 0.03);
    g.fillStyle(PALETTE.nullGunmetal, 1).fillRoundedRect(w * 0.26, h * 0.62, w * 0.48, h * 0.18, w * 0.05);
    g.lineStyle(ink, INK, 1).strokeRoundedRect(w * 0.26, h * 0.62, w * 0.48, h * 0.18, w * 0.05);
    return;
  }
  // Tail turret: a round dome with a barrel pointing backwards (down)
  g.fillStyle(metal, 1).fillRect(w * 0.43, h * 0.5, w * 0.14, h * 0.44);
  g.strokeRect(w * 0.43, h * 0.5, w * 0.14, h * 0.44);
  g.fillStyle(PALETTE.nullGunmetal, 1).fillCircle(w / 2, h * 0.42, w * 0.28);
  g.strokeCircle(w / 2, h * 0.42, w * 0.28);
  g.fillStyle(PALETTE.playerShot, 1).fillCircle(w / 2, h * 0.42, w * 0.1);
}

/**
 * A Wrench Saw blade, seen from above: wrenches arranged like spokes, with
 * their open jaws making the teeth around the rim, and a bolt-head hub.
 * Used by the blade itself, its shop icon and the Saw Bot.
 */
function drawWrenchBlade(g: G, cx: number, cy: number, r: number, ink: number): void {
  const steel = PALETTE.nullGunmetalLight;
  g.fillStyle(PALETTE.nullGunmetal, 1).fillCircle(cx, cy, r * 0.72);
  g.lineStyle(ink, INK, 1).strokeCircle(cx, cy, r * 0.72);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const at = (d: number) => v(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
    const from = at(r * 0.2);
    const to = at(r * 0.78);
    // The handle, then the open jaw at the rim (a round head with a dark notch)
    g.lineStyle(r * 0.2, INK, 1).lineBetween(from.x, from.y, to.x, to.y);
    g.lineStyle(r * 0.12, steel, 1).lineBetween(from.x, from.y, to.x, to.y);
    const jaw = at(r * 0.83);
    g.fillStyle(steel, 1).fillCircle(jaw.x, jaw.y, r * 0.17);
    g.lineStyle(ink, INK, 1).strokeCircle(jaw.x, jaw.y, r * 0.17);
    const notch = at(r * 0.95);
    g.fillStyle(INK, 1).fillCircle(notch.x, notch.y, r * 0.08);
  }
  // A hex bolt head in the middle, and a glint (light comes from the top-left)
  const hex = Array.from({ length: 6 }, (_, i) => v(cx + Math.cos((i / 6) * Math.PI * 2) * r * 0.22, cy + Math.sin((i / 6) * Math.PI * 2) * r * 0.22));
  g.fillStyle(PALETTE.heroEnamel, 1).fillPoints(hex, true);
  g.lineStyle(ink, INK, 1).strokePoints(hex, true);
  g.fillStyle(0xffffff, 0.8).fillCircle(cx - r * 0.35, cy - r * 0.35, r * 0.06);
}
