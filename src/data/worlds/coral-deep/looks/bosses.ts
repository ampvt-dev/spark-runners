/**
 * CORAL DEEP BOSSES, drawn by code: Octo-Mop (the mini-boss) and the
 * Tide Dredger (the world boss, in three poses on the same canvas).
 *
 * The gun spots in ../bosses.ts are measured from the boss's middle. These
 * drawings put a gun hole at each of those spots, so shots come out of
 * something you can see:
 *   Octo-Mop      x ±70, y +80 of 224  → x 0.5 ± 0.31 of the width, y 0.857 of the height
 *   Tide Dredger  x ±130, y +110 of 448 → claw scoops at x 0.5 ± 0.29, y 0.745
 *                 x 0, y +150 of 448    → the big nozzle at x 0.5, y 0.835
 * Silly cleaning machines, never scary.
 */
import { type G, type Point, HAZARD_BLACK, HAZARD_YELLOW, INK, darken, lighten, seeded, v } from '../../../../game/drawKit';
import { CORAL_TEAL, CORAL_YELLOW, FOAM, GLOW, GUN, KELP_LIGHT, LIT, TAU, WOOD, bubble, litCircle, lump, polar, ringEye, shape, star } from './kit';

const YARN = 0xf0e2a8; // the pale yellow mop strings

/** A curved stroke (part of a circle), drawn as one line. */
function arc(g: G, cx: number, cy: number, r: number, from: number, to: number): void {
  g.beginPath();
  g.arc(cx, cy, r, from, to);
  g.strokePath();
}

/** A thick robot limb: a dark ink line with a colored line on top. */
function limb(g: G, pts: Point[], width: number, ink: number, color: number = GUN): void {
  g.lineStyle(width + ink * 2, INK).strokePoints(pts, false);
  g.lineStyle(width, color).strokePoints(pts, false);
}

/** A swirly arm from the middle (cx, cy) out to the point (tx, ty), bending like a whirlpool. */
function swirlArm(cx: number, cy: number, startR: number, tx: number, ty: number): Point[] {
  const endA = Math.atan2(ty - cy, tx - cx);
  const endR = Math.hypot(tx - cx, ty - cy);
  const bend = 0.6; // how far the arm curls around (in radians)
  const pts: Point[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    pts.push(polar(cx, cy, startR + (endR - startR) * t, endA - bend * (1 - t)));
  }
  return pts;
}

// ---------------------------------------------------------------------------
// Octo-Mop
// ---------------------------------------------------------------------------

/** Octo-Mop: a round robot head with eight swirling arms. Six end in mops, two end in squirt nozzles. */
export function drawOctoMop(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const cx = w / 2;
  const cy = h * 0.45;
  const R = w * 0.19;

  // A teal whirlpool behind it, from all that scrubbing
  g.lineStyle(ink * 0.6, CORAL_TEAL, 0.5);
  for (const r of [0.24, 0.31, 0.38]) {
    arc(g, cx, cy, w * r, 0.4 + r * 4, 1.9 + r * 4);
    arc(g, cx, cy, w * r, 3.5 + r * 4, 5.0 + r * 4);
  }

  // Six mop arms, all the way around (but not where the nozzles are)
  for (const deg of [-155, -100, -45, 10, 90, 170]) {
    const a = (deg * Math.PI) / 180;
    const end = polar(cx, cy, w * 0.35, a);
    limb(g, swirlArm(cx, cy, R * 0.9, end.x, end.y), w * 0.05, ink);
    // The fluffy mop head, with a few strings
    shape(g, lump(rand, end.x, end.y, w * 0.075, 1, 12), YARN, ink);
    g.lineStyle(ink * 0.5, darken(YARN, 25));
    for (let k = 0; k < 4; k++) {
      const s = polar(end.x, end.y, w * 0.02, a + k * 1.6);
      const e = polar(end.x, end.y, w * 0.065, a + k * 1.6 + 0.3);
      g.lineBetween(s.x, s.y, e.x, e.y);
    }
  }

  // Two nozzle arms, ending exactly where ../bosses.ts fires from
  for (const s of [-1, 1]) {
    const gx = w * (0.5 + s * 0.31);
    const gy = h * 0.857;
    limb(g, swirlArm(cx, cy, R * 0.9, gx, gy), w * 0.05, ink);
    litCircle(g, gx, gy, w * 0.05, ink);
    g.fillStyle(CORAL_TEAL).fillCircle(gx, gy, w * 0.03);
    g.fillStyle(INK).fillCircle(gx, gy, w * 0.016); // the gun hole
  }

  // The head, with a yellow cleaning headband and one big ring eye
  litCircle(g, cx, cy, R, ink);
  g.fillStyle(CORAL_YELLOW).fillRect(cx - R * 0.86, cy - R * 0.55, R * 1.72, R * 0.22);
  g.lineStyle(ink * 0.6, INK).strokeRect(cx - R * 0.86, cy - R * 0.55, R * 1.72, R * 0.22);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, R);
  ringEye(g, cx, cy + R * 0.15, R * 0.5);
  // Soap bubbles floating off
  for (const [x, y, r] of [[0.66, 0.2, 0.03], [0.72, 0.13, 0.022], [0.3, 0.16, 0.025]]) bubble(g, w * x, h * y, w * r, 0.8);
}

// ---------------------------------------------------------------------------
// Tide Dredger
// ---------------------------------------------------------------------------

type DredgerPose = 'base' | 'attack' | 'damaged';

/** A claw scoop on the end of an arm: a bucket with teeth, gun hole in the middle. */
function scoop(g: G, x: number, y: number, size: number, ink: number, bent: boolean): void {
  const tilt = bent ? 0.35 : 0; // the damaged pose has one bent claw
  const P = (dx: number, dy: number) => v(x + (dx * Math.cos(tilt) - dy * Math.sin(tilt)) * size, y + (dx * Math.sin(tilt) + dy * Math.cos(tilt)) * size);
  const bucket = [P(-0.8, -0.7), P(0.8, -0.7), P(1, 0.5), P(0.6, 0.9), P(0.3, 0.6), P(0, 0.95), P(-0.3, 0.6), P(-0.6, 0.9), P(-1, 0.5)];
  shape(g, bucket, darken(GUN, 8), 0);
  g.fillStyle(LIT, 0.85).fillPoints([P(-0.8, -0.7), P(0.8, -0.7), P(0, -0.2)], true);
  g.lineStyle(ink, INK).strokePoints(bucket, true);
  g.fillStyle(HAZARD_YELLOW).fillPoints([P(-0.8, -0.7), P(0.8, -0.7), P(0.82, -0.5), P(-0.82, -0.5)], true);
  g.fillStyle(INK).fillCircle(x, y, size * 0.28); // the gun hole
  g.fillStyle(CORAL_TEAL).fillCircle(x, y, size * 0.12);
}

/**
 * Tide Dredger: a huge dredging machine with a round suction nozzle at the
 * front (the bottom), two claw scoops on arms, pipes and a smokestack.
 * Three poses on the same canvas: base, attack (nozzle open, a teal whirlpool
 * inside) and damaged (clogged with seaweed and an old boot, leaky pipes).
 */
export function drawDredger(g: G, w: number, h: number, ink: number, pose: DredgerPose): void {
  const P = (x: number, y: number) => v(w * x, h * y);
  const damaged = pose === 'damaged';

  // Two side floats, with warning stripes at the front
  for (const x of [0.08, 0.78]) {
    g.fillStyle(darken(GUN, 12)).fillRoundedRect(w * x, h * 0.16, w * 0.14, h * 0.56, w * 0.05);
    g.fillStyle(HAZARD_YELLOW).fillRect(w * x, h * 0.64, w * 0.14, h * 0.05);
    g.fillStyle(HAZARD_BLACK);
    for (let k = 0; k < 3; k++) g.fillRect(w * (x + 0.015 + k * 0.045), h * 0.64, w * 0.02, h * 0.05);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x, h * 0.16, w * 0.14, h * 0.56, w * 0.05);
  }

  // The arms reaching forward to the claw scoops
  for (const s of [-1, 1]) {
    limb(g, [P(0.5 + s * 0.2, 0.56), P(0.5 + s * 0.27, 0.64), P(0.5 + s * 0.29, 0.7)], w * 0.035, ink);
  }

  // The main hull
  const hull = [P(0.26, 0.08), P(0.74, 0.08), P(0.8, 0.3), P(0.78, 0.68), P(0.64, 0.78), P(0.36, 0.78), P(0.22, 0.68), P(0.2, 0.3)];
  shape(g, hull, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([hull[0], hull[1], P(0.5, 0.24), hull[7]], true);
  g.lineStyle(ink, INK).strokePoints(hull, true);

  // Two big pipes running from the nozzle to the back, with bolted rings
  for (const s of [-1, 1]) {
    const pipe = [P(0.5 + s * 0.08, 0.76), P(0.5 + s * 0.12, 0.5), P(0.5 + s * 0.12, 0.12)];
    limb(g, pipe, w * 0.04, ink * 0.8, lighten(GUN, 12));
    for (const y of [0.2, 0.4, 0.6]) {
      g.fillStyle(darken(GUN, 15)).fillRect(w * (0.5 + s * 0.12 - 0.03), h * y, w * 0.06, h * 0.02);
      g.lineStyle(ink * 0.5, INK).strokeRect(w * (0.5 + s * 0.12 - 0.03), h * y, w * 0.06, h * 0.02);
    }
  }

  // The smokestack at the back. Underwater, it puffs bubbles instead of smoke!
  litCircle(g, w * 0.7, h * 0.16, w * 0.045, ink * 0.8);
  g.fillStyle(INK).fillCircle(w * 0.7, h * 0.16, w * 0.025);
  for (const [x, y, r] of [[0.73, 0.1, 0.022], [0.76, 0.05, 0.017], [0.8, 0.02, 0.012]]) bubble(g, w * x, h * y, w * r, 0.85);

  // The cockpit dome and Null's ring eye
  litCircle(g, w * 0.5, h * 0.35, w * 0.1, ink);
  g.fillStyle(CORAL_TEAL, 0.35).fillCircle(w * 0.5, h * 0.35, w * 0.085);
  ringEye(g, w * 0.5, h * 0.35, w * 0.06);

  // The claw scoops (the right one is bent when damaged)
  for (const s of [-1, 1]) scoop(g, w * (0.5 + s * 0.29), h * 0.745, w * 0.06, ink, damaged && s === 1);

  // The big round suction nozzle at the front
  const nx = w * 0.5;
  const ny = h * 0.835;
  const nr = w * 0.11;
  g.fillStyle(darken(GUN, 10)).fillCircle(nx, ny, nr * 1.2);
  g.lineStyle(ink, INK).strokeCircle(nx, ny, nr * 1.2);
  g.fillStyle(0x0a1a2a).fillCircle(nx, ny, nr);
  if (pose === 'attack') {
    // Grate swung open to one side, and a swirling teal whirlpool inside
    g.fillStyle(GLOW, 0.25).fillCircle(nx, ny, nr);
    g.lineStyle(ink * 0.7, GLOW, 0.9);
    for (let k = 0; k < 4; k++) arc(g, nx, ny, nr * (0.3 + k * 0.17), k * 1.4, k * 1.4 + 3.6);
    g.fillStyle(FOAM).fillCircle(nx, ny, nr * 0.12);
    shape(g, [P(0.62, 0.79), P(0.66, 0.8), P(0.66, 0.88), P(0.62, 0.89)], lighten(GUN, 10), ink * 0.7);
  } else {
    // The grate: crossing bars
    g.lineStyle(ink * 0.7, lighten(GUN, 20));
    for (let k = -2; k <= 2; k++) {
      const off = k * nr * 0.36;
      const half = Math.sqrt(nr * nr - off * off);
      g.lineBetween(nx + off, ny - half, nx + off, ny + half);
      g.lineBetween(nx - half, ny + off, nx + half, ny + off);
    }
  }
  g.fillStyle(INK).fillCircle(nx, ny, nr * 0.14); // the gun hole in the middle
  g.lineStyle(ink, INK).strokeCircle(nx, ny, nr);

  if (damaged) {
    // Seaweed and an old boot stuck in the nozzle
    g.lineStyle(ink * 0.9, KELP_LIGHT);
    g.strokePoints([P(0.46, 0.8), P(0.43, 0.86), P(0.46, 0.9), P(0.42, 0.95)], false);
    g.strokePoints([P(0.55, 0.83), P(0.58, 0.88), P(0.55, 0.93)], false);
    shape(g, [P(0.49, 0.85), P(0.53, 0.85), P(0.53, 0.89), P(0.57, 0.89), P(0.57, 0.92), P(0.49, 0.92)], WOOD, ink * 0.6);
    // Cracks, dents, and water spraying from a leaky pipe
    g.lineStyle(ink * 0.6, INK);
    g.strokePoints([P(0.3, 0.2), P(0.34, 0.26), P(0.31, 0.32), P(0.36, 0.38)], false);
    g.strokePoints([P(0.7, 0.5), P(0.66, 0.56), P(0.7, 0.62)], false);
    g.fillStyle(darken(GUN, 25), 0.6).fillEllipse(w * 0.32, h * 0.6, w * 0.07, h * 0.035).fillEllipse(w * 0.68, h * 0.32, w * 0.06, h * 0.03);
    g.lineStyle(ink * 0.5, FOAM, 0.9);
    for (let k = 0; k < 5; k++) {
      const end = polar(w * 0.38, h * 0.45, w * 0.1, Math.PI + (k - 2) * 0.25);
      g.lineBetween(w * 0.38, h * 0.45, end.x, end.y);
    }
    for (const [x, y, r] of [[0.25, 0.42, 0.03], [0.6, 0.66, 0.025], [0.82, 0.28, 0.03]]) shape(g, star(w * x, h * y, 4, w * r * 0.4, w * r, TAU / 8), 0xfff3a0, ink * 0.4);
  }
}
