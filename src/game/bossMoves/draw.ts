/**
 * DRAWING HELPERS for the signature moves: dotted warning lines, dotted
 * circles, and chains. All drawn by code, so there's no art to wait for.
 *
 * Warnings are caution YELLOW, safe places are GREEN. (Pink round discs are
 * only ever robot bullets, so nothing here is pink.)
 */
import type Phaser from 'phaser';
import { PALETTE } from '../../data/palette';

type G = Phaser.GameObjects.Graphics;

/** Caution yellow: "something is coming HERE". */
export const WARN_COLOR = 0xffd23f;
/** Safe green: "fly HERE". */
export const SAFE_COLOR = 0x7dffa6;
/** The dark ink line around everything. */
export const INK = PALETTE.outline;
/** A boss flashes this color while it winds up a move. */
export const WINDUP_TINT = 0xffe9a8;

/** A dotted line from (x1, y1) to (x2, y2). `march` slides the dots along, so they seem to move. */
export function dottedLine(g: G, x1: number, y1: number, x2: number, y2: number, color: number, march = 0, width = 5): void {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return;
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const dash = 14;
  const gap = 12;
  const step = dash + gap;
  for (let d = (march % step) - step; d < len; d += step) {
    const a = Math.max(0, d);
    const b = Math.min(len, d + dash);
    if (b <= a) continue;
    g.lineStyle(width + 4, INK, 0.55).lineBetween(x1 + dx * a, y1 + dy * a, x1 + dx * b, y1 + dy * b);
    g.lineStyle(width, color, 1).lineBetween(x1 + dx * a, y1 + dy * a, x1 + dx * b, y1 + dy * b);
  }
}

/** A dotted circle (where a mine will land, or where it will pop). */
export function dottedCircle(g: G, x: number, y: number, r: number, color: number, turn = 0): void {
  const parts = Math.max(8, Math.round(r / 6));
  for (let i = 0; i < parts; i++) {
    const a = turn + (i / parts) * Math.PI * 2;
    const b = a + (Math.PI / parts) * 1.1;
    g.lineStyle(7, INK, 0.5).beginPath().arc(x, y, r, a, b).strokePath();
    g.lineStyle(4, color, 1).beginPath().arc(x, y, r, a, b).strokePath();
  }
}

/** A downward arrow (a chevron), for "this comes DOWN here". */
export function chevron(g: G, x: number, y: number, size: number, color: number): void {
  g.lineStyle(size * 0.45, INK, 0.5).beginPath().moveTo(x - size, y - size * 0.6).lineTo(x, y + size * 0.4).lineTo(x + size, y - size * 0.6).strokePath();
  g.lineStyle(size * 0.3, color, 1).beginPath().moveTo(x - size, y - size * 0.6).lineTo(x, y + size * 0.4).lineTo(x + size, y - size * 0.6).strokePath();
}

/**
 * A steel chain from (x1, y1) to (x2, y2). The links take turns: a hollow
 * ring seen face-on, then a short bar seen edge-on. (Hollow rings, never
 * filled dots, so the chain can't be mistaken for robot bullets.)
 */
export function chain(g: G, x1: number, y1: number, x2: number, y2: number): void {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return;
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const links = Math.floor(len / 12);
  for (let i = 0; i <= links; i++) {
    const x = x1 + dx * i * 12;
    const y = y1 + dy * i * 12;
    if (i % 2 === 0) {
      // A ring, face-on
      g.lineStyle(6, INK, 1).strokeCircle(x, y, 6);
      g.lineStyle(3, PALETTE.nullGunmetalLight, 1).strokeCircle(x, y, 6);
    } else {
      // A bar, edge-on
      g.lineStyle(8, INK, 1).lineBetween(x - dx * 7, y - dy * 7, x + dx * 7, y + dy * 7);
      g.lineStyle(4, 0x8a8f96, 1).lineBetween(x - dx * 6, y - dy * 6, x + dx * 6, y + dy * 6);
    }
  }
}
