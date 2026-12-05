/**
 * FAR RIFT PROPS: the little things that float past along the edges of each
 * level (crystals, broken TVs, dishes, glitchy pixels, small tears in space),
 * drawn by code on a square canvas.
 *
 * Spooky-silly, never scary: the broken TVs are old and harmless, the tears
 * just fizz. And never pink round blobs (those are robot bullets).
 */
import { type Drawer, type G, INK, darken, seeded, v } from '../../../../game/drawKit';
import {
  CRYSTAL,
  CRYSTAL_LIGHT,
  GUN,
  LIT,
  RIFT,
  RIFT_WHITE,
  TAU,
  arc,
  crystal,
  glitchStripes,
  glowLine,
  limb,
  loadingDots,
  polar,
  shape,
  tvSet,
  zigzag,
} from './kit';

const SHADOW = 0x05030f; // the soft shadow props drop on the void below

/** A soft round shadow under a prop. */
function shadow(g: G, cx: number, cy: number, w: number, h: number): void {
  g.fillStyle(SHADOW, 0.35).fillEllipse(cx + w * 0.05, cy + h * 0.08, w, h);
}

export const FAR_RIFT_PROPS: Record<string, Drawer> = {
  /** A tall glowing rift crystal with two little ones at its foot. */
  crystal: (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h * 0.72;
    g.fillStyle(RIFT, 0.15).fillCircle(cx, h * 0.5, w * 0.36); // its glow
    shadow(g, cx, cy, w * 0.4, h * 0.14);
    crystal(g, cx - w * 0.14, cy, h * 0.22, w * 0.1, -Math.PI / 2 - 0.5, ink, darken(CRYSTAL, 10));
    crystal(g, cx + w * 0.14, cy, h * 0.26, w * 0.11, -Math.PI / 2 + 0.45, ink, darken(CRYSTAL, 10));
    crystal(g, cx, cy, h * 0.58, w * 0.2, -Math.PI / 2, ink);
  },

  /** A cluster of small floating crystal shards, catching the light. */
  shards: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    for (let i = 0; i < 7; i++) {
      const a = rand() * TAU;
      const p = polar(w / 2, h / 2, w * (0.08 + rand() * 0.26), a);
      const length = w * (0.1 + rand() * 0.1);
      shadow(g, p.x, p.y + h * 0.05, length * 0.6, length * 0.3);
      crystal(g, p.x, p.y, length, length * 0.45, rand() * TAU, ink * 0.8, i % 2 ? CRYSTAL : darken(CRYSTAL, 12));
    }
    // A few sparkles
    for (let i = 0; i < 5; i++) {
      const p = polar(w / 2, h / 2, w * (0.1 + rand() * 0.3), rand() * TAU);
      g.lineStyle(ink * 0.5, RIFT_WHITE, 0.9).lineBetween(p.x - w * 0.02, p.y, p.x + w * 0.02, p.y).lineBetween(p.x, p.y - w * 0.02, p.x, p.y + w * 0.02);
    }
  },

  /** A broken old TV drifting in space: static on the screen, one bent antenna. Silly, not spooky. */
  'old-tv': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h * 0.55;
    shadow(g, cx, cy + h * 0.12, w * 0.6, h * 0.16);
    // The bent antenna, behind the set
    limb(g, [v(cx - w * 0.05, cy - h * 0.2), v(cx - w * 0.14, cy - h * 0.36), v(cx - w * 0.04, cy - h * 0.42)], w * 0.015, ink * 0.6, LIT);
    limb(g, [v(cx + w * 0.05, cy - h * 0.2), v(cx + w * 0.2, cy - h * 0.38)], w * 0.015, ink * 0.6, LIT);
    g.fillStyle(LIT).fillCircle(cx - w * 0.04, cy - h * 0.42, w * 0.02).fillCircle(cx + w * 0.2, cy - h * 0.38, w * 0.02);
    const screen = tvSet(g, cx, cy, w * 0.6, h * 0.42, ink, rand);
    glitchStripes(g, screen.x, screen.y, screen.w, screen.h, rand, 3, 0.4);
    // A crack across the glass
    g.lineStyle(ink * 0.5, INK, 0.8).strokePoints([v(screen.x + screen.w * 0.6, screen.y), v(screen.x + screen.w * 0.5, screen.y + screen.h * 0.4), v(screen.x + screen.w * 0.7, screen.y + screen.h * 0.6)], false);
  },

  /** A small old satellite dish on a rock, pointing at the sky, a tiny blinking light. */
  dish: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    const cy = h * 0.6;
    // The rock
    const rock = Array.from({ length: 9 }, (_, i) => polar(cx, cy + h * 0.1, w * (0.22 + rand() * 0.06), (i / 9) * TAU)).map((p) => v(p.x, cy + h * 0.1 + (p.y - cy - h * 0.1) * 0.55));
    shadow(g, cx, cy + h * 0.14, w * 0.5, h * 0.14);
    shape(g, rock, 0x3a3060, ink);
    g.fillStyle(0x5a4c8a, 0.8).fillEllipse(cx - w * 0.05, cy + h * 0.05, w * 0.24, h * 0.08);
    // The stand and the dish, tilted up
    limb(g, [v(cx, cy + h * 0.06), v(cx + w * 0.03, cy - h * 0.12)], w * 0.03, ink * 0.6, GUN);
    g.fillStyle(LIT).fillEllipse(cx, cy - h * 0.2, w * 0.46, h * 0.28);
    g.fillStyle(darken(LIT, 18)).fillEllipse(cx + w * 0.02, cy - h * 0.18, w * 0.34, h * 0.18);
    g.lineStyle(ink, INK).strokeEllipse(cx, cy - h * 0.2, w * 0.46, h * 0.28);
    // The feed arm and its little blinking light
    limb(g, [v(cx + w * 0.02, cy - h * 0.18), v(cx + w * 0.02, cy - h * 0.38)], w * 0.012, ink * 0.5, GUN);
    g.fillStyle(RIFT_WHITE).fillCircle(cx + w * 0.02, cy - h * 0.4, w * 0.025);
    g.fillStyle(RIFT, 0.3).fillCircle(cx + w * 0.02, cy - h * 0.4, w * 0.06);
  },

  /** A floating clump of big square "pixels": a glitch made real. */
  pixels: (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const s = w * 0.11;
    const colors = [CRYSTAL, RIFT, CRYSTAL_LIGHT, RIFT_WHITE, darken(CRYSTAL, 15)];
    shadow(g, w / 2, h * 0.62, w * 0.5, h * 0.16);
    // A rough 5 × 5 blob of squares, a few slid sideways like a bad signal
    for (let row = 0; row < 5; row++) {
      const slide = rand() < 0.3 ? (rand() - 0.5) * s : 0;
      for (let col = 0; col < 5; col++) {
        const dx = col - 2;
        const dy = row - 2;
        if (dx * dx + dy * dy > 5 && rand() < 0.7) continue; // round off the corners
        const x = w / 2 + dx * s - s / 2 + slide;
        const y = h / 2 + dy * s - s / 2;
        g.fillStyle(colors[Math.floor(rand() * colors.length)]).fillRect(x, y, s, s);
        g.lineStyle(ink * 0.5, INK).strokeRect(x, y, s, s);
      }
    }
  },

  /** A small zig-zag tear in space, white-hot in the middle, with tiny sparks. */
  'mini-tear': (g, w, h, ink, _color, key) => {
    const rand = seeded(key);
    const cx = w / 2;
    g.fillStyle(RIFT, 0.12).fillEllipse(cx, h / 2, w * 0.5, h * 0.8);
    // The tear itself: a dark slit with glowing lips
    const pts = zigzag(cx, h * 0.14, h * 0.72, w * 0.06, 6, rand);
    const left = pts.map((p, i) => v(p.x - w * 0.05 * Math.sin((i / 6) * Math.PI), p.y));
    const right = pts.map((p, i) => v(p.x + w * 0.05 * Math.sin((i / 6) * Math.PI), p.y)).reverse();
    g.fillStyle(0x07041a).fillPoints([...left, ...right], true);
    glowLine(g, left, ink * 1.4);
    glowLine(g, right, ink * 1.4);
    // Sparks fizzing out
    for (let i = 0; i < 8; i++) {
      const p = pts[1 + Math.floor(rand() * 5)];
      const q = polar(p.x, p.y, w * (0.1 + rand() * 0.12), rand() * TAU);
      g.lineStyle(ink * 0.5, RIFT_WHITE, 0.9).lineBetween(p.x, p.y, q.x, q.y);
    }
  },

  /** Buffer Zone: a ring of 8 dots lying in space, half of them dim: "please wait". */
  'loading-ring': (g, w, h, ink) => {
    const cx = w / 2;
    const cy = h / 2;
    g.fillStyle(RIFT, 0.1).fillCircle(cx, cy, w * 0.4);
    g.lineStyle(ink * 0.5, RIFT, 0.4);
    arc(g, cx, cy, w * 0.28, 0, TAU);
    loadingDots(g, cx, cy, w * 0.28, w * 0.06, 8, ink, 4);
  },
};
