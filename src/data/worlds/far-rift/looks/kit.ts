/**
 * FAR RIFT DRAWING KIT: the colors and little helpers that the Far Rift's
 * code-drawn pictures share (grounds, props, robots, bosses and portraits).
 *
 * The Far Rift is a crackling tear in space: deep violet void, blue-violet
 * crystals, grey "TV snow" static and old TV sets. Never pink round blobs,
 * because pink round discs mean a robot's bullet.
 *
 * The everyday helpers (mix, shape, ringEye...) are the same ones Coral Deep
 * uses, so they're borrowed from its kit instead of written twice.
 */
import { type G, type Point, INK, darken, v } from '../../../../game/drawKit';
import { PALETTE } from '../../../palette';
import { TAU, mix, polar, shape } from '../../coral-deep/looks/kit';

export { GUN, LIT, TAU, edgeBand, laneGround, litCircle, mix, nearEdge, polar, ringEye, shape, star } from '../../coral-deep/looks/kit';

// --- Far Rift colors -------------------------------------------------------------------
export const VOID = 0x1a1238; // the deep violet void: the calm middle lane
export const VOID_EDGE = 0x3a2a6a; // lighter violet at the edges
export const RIFT = 0x8897ff; // the rift's blue-violet glow
export const RIFT_WHITE = 0xf4f0ff; // the white-hot middle of a crack
export const CRYSTAL = 0x6a78e8; // rift crystal
export const CRYSTAL_LIGHT = 0xc8d0ff; // a crystal's shiny face
export const SNOW = 0xb8b0d0; // grey-lavender TV snow
export const TV_CASE = 0x7a5a48; // old wooden TV cabinets
export const TV_CASE_LIGHT = 0xa88468;
export const SCREEN = 0x2a2848; // a TV screen, switched on but only showing static
export const GOLD = PALETTE.supernovaGold; // Supernova star-gold
export const CYAN = PALETTE.playerShot; // little friendly lights (Twinkle's eyes)

// --- Little helpers --------------------------------------------------------------------

/** A curved stroke (part of a circle), drawn as one line. */
export function arc(g: G, cx: number, cy: number, r: number, from: number, to: number): void {
  g.beginPath();
  g.arc(cx, cy, r, from, to);
  g.strokePath();
}

/** A thick robot limb (or antenna): a dark ink line with a colored line on top. */
export function limb(g: G, pts: Point[], width: number, ink: number, color: number): void {
  g.lineStyle(width + ink * 2, INK).strokePoints(pts, false);
  g.lineStyle(width, color).strokePoints(pts, false);
}

/** TV snow: little grey-lavender specks inside a box (x, y, w, h). */
export function snow(g: G, x: number, y: number, w: number, h: number, rand: () => number, count: number, size: number, alpha = 0.7): void {
  for (let i = 0; i < count; i++) {
    const s = size * (0.5 + rand());
    g.fillStyle(rand() < 0.5 ? SNOW : RIFT_WHITE, alpha * (0.4 + rand() * 0.6)).fillRect(x + rand() * (w - s), y + rand() * (h - s), s, s);
  }
}

/** A few sideways "bad signal" stripes across a box. */
export function glitchStripes(g: G, x: number, y: number, w: number, h: number, rand: () => number, count: number, alpha = 0.5): void {
  for (let i = 0; i < count; i++) {
    const sy = y + rand() * h;
    const sx = x + rand() * w * 0.4;
    g.fillStyle(i % 2 ? RIFT : SNOW, alpha).fillRect(sx, sy, w * (0.3 + rand() * 0.5), Math.max(1, h * 0.03));
  }
}

/**
 * An old TV set, seen from above-ish: a wooden cabinet with a rounded screen.
 * `staticRand` fills the screen with snow (or leave it out for a dark screen).
 * Gives back the screen's box, so a ring eye or a picture can go on it.
 */
export function tvSet(
  g: G,
  cx: number,
  cy: number,
  w: number,
  h: number,
  ink: number,
  staticRand?: () => number,
  caseColor: number = TV_CASE,
): { x: number; y: number; w: number; h: number } {
  const r = Math.min(w, h) * 0.14;
  g.fillStyle(caseColor).fillRoundedRect(cx - w / 2, cy - h / 2, w, h, r);
  g.fillStyle(mix(caseColor, 0xffffff, 0.25), 0.9).fillRoundedRect(cx - w / 2 + ink, cy - h / 2 + ink, w - ink * 2, h * 0.2, r * 0.6); // light top edge
  g.lineStyle(ink, INK).strokeRoundedRect(cx - w / 2, cy - h / 2, w, h, r);
  // The screen takes the left three quarters; knobs go on the right
  const screen = { x: cx - w * 0.42, y: cy - h * 0.36, w: w * 0.62, h: h * 0.72 };
  g.fillStyle(SCREEN).fillRoundedRect(screen.x, screen.y, screen.w, screen.h, r * 0.8);
  if (staticRand) snow(g, screen.x + ink, screen.y + ink, screen.w - ink * 2, screen.h - ink * 2, staticRand, 40, Math.max(2, w * 0.025));
  g.fillStyle(0xffffff, 0.16).fillEllipse(screen.x + screen.w * 0.3, screen.y + screen.h * 0.25, screen.w * 0.4, screen.h * 0.22); // glass shine
  g.lineStyle(ink * 0.8, INK).strokeRoundedRect(screen.x, screen.y, screen.w, screen.h, r * 0.8);
  // Two knobs and a little speaker grille
  const kx = cx + w * 0.33;
  for (const ky of [cy - h * 0.22, cy]) {
    g.fillStyle(darken(caseColor, 25)).fillCircle(kx, ky, w * 0.055);
    g.lineStyle(ink * 0.6, INK).strokeCircle(kx, ky, w * 0.055);
    g.lineBetween(kx, ky, kx + w * 0.03, ky - w * 0.03);
  }
  g.lineStyle(ink * 0.5, darken(caseColor, 35));
  for (let k = 0; k < 3; k++) g.lineBetween(kx - w * 0.06, cy + h * (0.18 + k * 0.08), kx + w * 0.06, cy + h * (0.18 + k * 0.08));
  return screen;
}

/** A sharp rift crystal pointing in direction `a` (straight up is -PI/2). */
export function crystal(g: G, cx: number, cy: number, length: number, width: number, a: number, ink: number, color: number = CRYSTAL): void {
  const tip = polar(cx, cy, length, a);
  const left = polar(cx, cy, width / 2, a - Math.PI / 2);
  const right = polar(cx, cy, width / 2, a + Math.PI / 2);
  const shoulderL = polar(left.x, left.y, length * 0.7, a);
  const shoulderR = polar(right.x, right.y, length * 0.7, a);
  const base = polar(cx, cy, width * 0.3, a + Math.PI);
  shape(g, [base, left, shoulderL, tip, shoulderR, right], color, ink);
  // The shiny face down one side, and a white-hot core
  g.fillStyle(CRYSTAL_LIGHT, 0.75).fillPoints([v(cx, cy), left, shoulderL, tip], true);
  g.lineStyle(Math.max(1, ink * 0.6), RIFT_WHITE, 0.8).lineBetween(cx, cy, tip.x, tip.y);
}

/** A zig-zag crack of light from (x, y) going down `length`. Pick the random numbers before wrapY so copies match. */
export function zigzag(x: number, y: number, length: number, jag: number, steps: number, rand: () => number): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => v(x + (i === 0 || i === steps ? 0 : (rand() - 0.5) * jag * 2), y + (length * i) / steps));
}

/** Draws a crack: a wide soft glow, a violet line, then a thin white-hot middle. */
export function glowLine(g: G, pts: Point[], width: number, alpha = 1): void {
  g.lineStyle(width * 3, RIFT, 0.18 * alpha).strokePoints(pts, false);
  g.lineStyle(width * 1.4, RIFT, 0.7 * alpha).strokePoints(pts, false);
  g.lineStyle(width * 0.5, RIFT_WHITE, alpha).strokePoints(pts, false);
}

/** A ring of `n` dots, getting brighter round the circle, like a "please wait" sign. */
export function loadingDots(g: G, cx: number, cy: number, r: number, dotR: number, n: number, ink: number, lit = n): void {
  for (let i = 0; i < n; i++) {
    const p = polar(cx, cy, r, -Math.PI / 2 + (i / n) * TAU);
    const on = i < lit;
    g.fillStyle(on ? mix(RIFT, RIFT_WHITE, i / n) : darken(RIFT, 40), on ? 1 : 0.6).fillCircle(p.x, p.y, dotR);
    if (ink > 0) g.lineStyle(ink * 0.6, INK).strokeCircle(p.x, p.y, dotR);
  }
}
