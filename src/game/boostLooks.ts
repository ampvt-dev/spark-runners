/**
 * BOOST LOOKS: code drawings for the three rare power-up pickups (until the
 * designer sends real pictures, if ever: these are fine as they are).
 *
 *   Full Blast     an orange badge with three white "power up" arrows
 *   Shimmer Shell  a bubble shield in shimmering stripes, with a star inside
 *   Zoom Juice     a green juice bottle with speed lines
 *
 * Each one sits on a soft halo of its own color, so it looks rarer than the
 * everyday pickups. src/game/placeholders.ts calls these by picture key.
 */
import Phaser from 'phaser';
import { BOOSTS } from '../data/boosts';
import { type Drawer, type G, INK, lighten, v } from './drawKit';

/** A soft glow behind the pickup, in its own color. */
function halo(g: G, w: number, h: number, color: number): void {
  const r = Math.min(w, h) / 2;
  for (let i = 0; i < 6; i++) g.fillStyle(color, 0.06 + i * 0.03).fillCircle(w / 2, h / 2, r * (1 - i * 0.07));
}

/** Full Blast: a round orange badge with three white arrows stacked up. */
const fullBlast: Drawer = (g, w, h, ink) => {
  const color = BOOSTS['full-blast'].color;
  halo(g, w, h, color);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.34;
  g.fillStyle(color).fillCircle(cx, cy, r);
  g.fillStyle(lighten(color, 18)).fillCircle(cx - r * 0.15, cy - r * 0.15, r * 0.7);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
  // Three arrows pointing up: more power!
  for (let i = 0; i < 3; i++) {
    const y = cy + r * 0.45 - i * r * 0.42;
    const arrow = [v(cx - r * 0.5, y), v(cx, y - r * 0.38), v(cx + r * 0.5, y), v(cx + r * 0.5, y + r * 0.16), v(cx, y - r * 0.2), v(cx - r * 0.5, y + r * 0.16)];
    g.fillStyle(0xffffff).fillPoints(arrow, true);
    g.lineStyle(Math.max(1, ink / 2), INK).strokePoints(arrow, true);
  }
};

/** Shimmer Shell: a bubble with stripes of color and a star in the middle. */
const shimmerShell: Drawer = (g, w, h, ink) => {
  const color = BOOSTS['shimmer-shell'].color;
  halo(g, w, h, color);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.35;
  g.fillStyle(color, 0.55).fillCircle(cx, cy, r);
  // Shimmering stripes, from the outside in
  const stripes = [0xff8fd8, 0x8ff8ff, 0xffd277];
  stripes.forEach((stripe, i) => g.lineStyle(Math.max(2, r * 0.12), stripe, 1).strokeCircle(cx, cy, r * (0.92 - i * 0.16)));
  // A little star
  const star: Phaser.Math.Vector2[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const k = i % 2 === 0 ? r * 0.36 : r * 0.15;
    star.push(v(cx + Math.cos(a) * k, cy + Math.sin(a) * k));
  }
  g.fillStyle(0xffffff).fillPoints(star, true);
  g.lineStyle(Math.max(1, ink / 2), INK).strokePoints(star, true);
  // The bubble's edge and a shiny spot
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
  g.fillStyle(0xffffff, 0.9).fillEllipse(cx - r * 0.45, cy - r * 0.5, r * 0.35, r * 0.2);
};

/** Zoom Juice: a green bottle with a cap, a white arrow on it, and speed lines. */
const zoomJuice: Drawer = (g, w, h, ink) => {
  const color = BOOSTS['zoom-juice'].color;
  halo(g, w, h, color);
  const cx = w / 2 + w * 0.06;
  const bw = w * 0.34;
  const bh = h * 0.44;
  const top = h * 0.36;
  // Speed lines behind it
  g.lineStyle(Math.max(2, ink), 0xffffff, 0.9);
  for (let i = 0; i < 3; i++) {
    const y = top + bh * (0.25 + i * 0.25);
    g.lineBetween(w * 0.1, y, cx - bw / 2 - w * 0.04, y);
  }
  // Neck and cap
  g.fillStyle(lighten(color, 20)).fillRect(cx - bw * 0.22, top - h * 0.1, bw * 0.44, h * 0.12);
  g.lineStyle(ink, INK).strokeRect(cx - bw * 0.22, top - h * 0.1, bw * 0.44, h * 0.12);
  g.fillStyle(0xe46a53).fillRoundedRect(cx - bw * 0.3, top - h * 0.17, bw * 0.6, h * 0.08, 3);
  g.strokeRoundedRect(cx - bw * 0.3, top - h * 0.17, bw * 0.6, h * 0.08, 3);
  // The bottle
  g.fillStyle(color).fillRoundedRect(cx - bw / 2, top, bw, bh, bw * 0.25);
  g.fillStyle(lighten(color, 22)).fillRoundedRect(cx - bw * 0.36, top + bh * 0.08, bw * 0.2, bh * 0.75, bw * 0.1);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - bw / 2, top, bw, bh, bw * 0.25);
  // A white arrow pointing up: zoom!
  const ay = top + bh * 0.5;
  const arrow = [v(cx, ay - bh * 0.3), v(cx + bw * 0.3, ay), v(cx + bw * 0.1, ay), v(cx + bw * 0.1, ay + bh * 0.3), v(cx - bw * 0.1, ay + bh * 0.3), v(cx - bw * 0.1, ay), v(cx - bw * 0.3, ay)];
  g.fillStyle(0xffffff).fillPoints(arrow, true);
  g.lineStyle(Math.max(1, ink / 2), INK).strokePoints(arrow, true);
};

/** The drawings, by picture key. */
export const BOOST_LOOKS: Record<string, Drawer> = {
  'pickup-full-blast': fullBlast,
  'pickup-shimmer-shell': shimmerShell,
  'pickup-zoom-juice': zoomJuice,
};
