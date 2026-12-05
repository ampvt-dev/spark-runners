/**
 * CORAL DEEP ROBOTS: Null's helper robots for the ocean planet, drawn by code.
 *
 * Every robot faces DOWN the screen (toward the player) and has Null's purple
 * ring eye, so kids can always tell what to shoot. They are robot fish and
 * machines: no real sea creature is ever an enemy.
 */
import { type G, type Point, INK, darken, lighten, v } from '../../../../game/drawKit';
import { PALETTE } from '../../../palette';
import { CORAL_TEAL, CORAL_YELLOW, FOAM, GLOW, GUN, LIT, TAU, litCircle, polar, ringEye, shape, star } from './kit';

/** A curved stroke (part of a circle), drawn as one line. */
function arc(g: G, cx: number, cy: number, r: number, from: number, to: number): void {
  g.beginPath();
  g.arc(cx, cy, r, from, to);
  g.strokePath();
}

/** A thick robot limb: a dark ink line with a gunmetal line on top. */
function limb(g: G, pts: Point[], width: number, ink: number, color: number = GUN): void {
  g.lineStyle(width + ink * 2, INK).strokePoints(pts, false);
  g.lineStyle(width, color).strokePoints(pts, false);
}

/** Buffer Fish: a little robot fish with a spinning polishing pad on its nose. */
export function drawBuffer(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // The tail fin, at the top (it swims down, toward you)
  shape(g, [v(cx, h * 0.3), v(cx - w * 0.22, h * 0.05), v(cx, h * 0.14), v(cx + w * 0.22, h * 0.05)], darken(GUN, 12), ink);
  // Little side fins
  for (const s of [-1, 1]) shape(g, [v(cx + s * w * 0.2, h * 0.42), v(cx + s * w * 0.42, h * 0.36), v(cx + s * w * 0.24, h * 0.58)], CORAL_TEAL, ink * 0.8);
  // The body, lit from the top left
  g.fillStyle(GUN).fillEllipse(cx, h * 0.5, w * 0.48, h * 0.56);
  g.fillStyle(LIT, 0.85).fillEllipse(cx - w * 0.07, h * 0.4, w * 0.24, h * 0.26);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.5, w * 0.48, h * 0.56);
  ringEye(g, cx, h * 0.52, w * 0.11);
  // The polishing pad, with swirly lines to show it spinning
  g.fillStyle(FOAM).fillCircle(cx, h * 0.84, w * 0.12);
  g.lineStyle(ink * 0.8, INK).strokeCircle(cx, h * 0.84, w * 0.12);
  g.lineStyle(ink * 0.5, 0x8ab8c4);
  arc(g, cx, h * 0.84, w * 0.07, 0.3, 2.2);
  arc(g, cx, h * 0.84, w * 0.07, 3.4, 5.3);
}

/** Row Bot: a slim, neat robot fish with a ruler for a back fin. Always swims in a straight line. */
export function drawRowBot(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  shape(g, [v(cx, h * 0.28), v(cx - w * 0.17, h * 0.04), v(cx + w * 0.17, h * 0.04)], darken(GUN, 12), ink); // tail
  for (const s of [-1, 1]) shape(g, [v(cx + s * w * 0.14, h * 0.5), v(cx + s * w * 0.3, h * 0.58), v(cx + s * w * 0.15, h * 0.66)], CORAL_TEAL, ink * 0.8);
  const body = [v(cx, h * 0.96), v(cx - w * 0.17, h * 0.62), v(cx - w * 0.14, h * 0.3), v(cx, h * 0.2), v(cx + w * 0.14, h * 0.3), v(cx + w * 0.17, h * 0.62)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([body[1], body[2], body[3], v(cx, h * 0.6)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // The ruler fin down its back, with little measuring marks
  g.fillStyle(CORAL_YELLOW).fillRect(cx - w * 0.04, h * 0.26, w * 0.08, h * 0.36);
  g.lineStyle(ink * 0.5, INK);
  for (let k = 1; k < 7; k++) {
    const y = h * (0.26 + k * 0.05);
    const length = k % 2 ? w * 0.03 : w * 0.05; // short and long marks, like a real ruler
    g.lineBetween(cx - w * 0.04, y, cx - w * 0.04 + length, y);
  }
  g.lineStyle(ink * 0.7, INK).strokeRect(cx - w * 0.04, h * 0.26, w * 0.08, h * 0.36);
  ringEye(g, cx, h * 0.76, w * 0.08);
}

/** Jelly Drone: a robot jellyfish. Teal glass dome, feather-duster tentacles trailing behind (up). */
export function drawJelly(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.6;
  // Tentacles trailing up, each with a feather duster on the end
  for (let k = 0; k < 5; k++) {
    const x0 = cx + (k - 2) * w * 0.1;
    const pts: Point[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      pts.push(v(x0 + Math.sin(t * Math.PI * 2 + k) * w * 0.03, cy - h * 0.1 - t * h * 0.38));
    }
    limb(g, pts, w * 0.025, ink * 0.5, LIT);
    const end = pts[pts.length - 1];
    shape(g, star(end.x, end.y, 6, w * 0.025, w * 0.06, k), CORAL_YELLOW, ink * 0.5);
  }
  // The rim of the bell: little round bumps
  for (let k = 0; k < 12; k++) {
    const p = polar(cx, cy, w * 0.3, (k / 12) * TAU);
    g.fillStyle(darken(GUN, 10)).fillCircle(p.x, p.y, w * 0.05);
    g.lineStyle(ink * 0.6, INK).strokeCircle(p.x, p.y, w * 0.05);
  }
  // The bell: gunmetal under a see-through teal glass dome
  g.fillStyle(GUN).fillCircle(cx, cy, w * 0.3);
  g.fillStyle(CORAL_TEAL, 0.55).fillCircle(cx, cy, w * 0.27);
  g.fillStyle(FOAM, 0.5).fillEllipse(cx - w * 0.1, cy - h * 0.1, w * 0.18, h * 0.08); // shine on the glass
  g.lineStyle(ink, INK).strokeCircle(cx, cy, w * 0.3);
  litCircle(g, cx, cy, w * 0.12, ink * 0.8);
  ringEye(g, cx, cy, w * 0.085);
}

/** Puffer Bot: a round robot puffer fish, all puffed up with yellow spines. It POPS when scrapped. */
export function drawPuffer(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const R = w * 0.3;
  // Stubby spines all the way around
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * TAU;
    shape(g, [polar(cx, cy, R * 0.9, a - 0.13), polar(cx, cy, R * 1.42, a), polar(cx, cy, R * 0.9, a + 0.13)], CORAL_YELLOW, ink * 0.7);
  }
  // Tiny fins on the sides and a little tail at the top
  for (const s of [-1, 1]) shape(g, [v(cx + s * R * 0.9, cy - R * 0.1), v(cx + s * R * 1.3, cy - R * 0.5), v(cx + s * R * 1.2, cy + R * 0.2)], CORAL_TEAL, ink * 0.7);
  shape(g, [v(cx, cy - R * 0.9), v(cx - R * 0.35, cy - R * 1.35), v(cx + R * 0.35, cy - R * 1.35)], CORAL_TEAL, ink * 0.7);
  litCircle(g, cx, cy, R, ink);
  // Pressure marks: it's about to pop!
  g.lineStyle(ink * 0.6, lighten(GUN, 30));
  for (const a of [-2.5, -0.6, 2.4, 0.7]) {
    const p0 = polar(cx, cy, R * 0.62, a);
    const p1 = polar(cx, cy, R * 0.8, a);
    g.lineBetween(p0.x, p0.y, p1.x, p1.y);
  }
  ringEye(g, cx, cy, R * 0.4);
  g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy + R * 0.7, R * 0.1); // a little "o" mouth
}

/** Sweeper Sub: a submarine tank on treads with a wide vacuum brush in front. (The turret is a separate picture.) */
export function drawSub(g: G, w: number, h: number, ink: number): void {
  // Treads
  for (const x of [0.1, 0.72]) {
    g.fillStyle(0x2b2530).fillRoundedRect(w * x, h * 0.12, w * 0.18, h * 0.64, w * 0.04);
    g.fillStyle(0x4a4252);
    for (let y = h * 0.15; y < h * 0.73; y += h * 0.06) g.fillRect(w * x + 4, y, w * 0.18 - 8, h * 0.025);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x, h * 0.12, w * 0.18, h * 0.64, w * 0.04);
  }
  // The hull, with round portholes
  g.fillStyle(GUN).fillRoundedRect(w * 0.24, h * 0.1, w * 0.52, h * 0.68, w * 0.12);
  g.fillStyle(LIT, 0.85).fillRect(w * 0.3, h * 0.13, w * 0.4, h * 0.07);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.24, h * 0.1, w * 0.52, h * 0.68, w * 0.12);
  for (const x of [0.33, 0.67]) {
    g.fillStyle(GLOW, 0.8).fillCircle(w * x, h * 0.26, w * 0.035);
    g.lineStyle(ink * 0.6, INK).strokeCircle(w * x, h * 0.26, w * 0.035);
  }
  g.fillStyle(darken(GUN, 20)).fillCircle(w / 2, h * 0.5, w * 0.16); // where the turret sits (the middle)
  g.lineStyle(ink * 0.7, INK).strokeCircle(w / 2, h * 0.5, w * 0.16);
  ringEye(g, w / 2, h * 0.72, w * 0.055);
  // The vacuum brush across the front, with bristles
  g.fillStyle(CORAL_YELLOW).fillRoundedRect(w * 0.06, h * 0.79, w * 0.88, h * 0.08, h * 0.03);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.06, h * 0.79, w * 0.88, h * 0.08, h * 0.03);
  g.lineStyle(ink * 0.6, 0xc8c0b0);
  for (let k = 0; k < 15; k++) g.lineBetween(w * (0.09 + k * 0.059), h * 0.87, w * (0.09 + k * 0.059), h * 0.96);
}

/** Sweeper Sub turret: a round dome with a twin barrel. The code spins it to aim, so it's round. */
export function drawSubTurret(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.4, 0.54]) {
    g.fillStyle(darken(GUN, 15)).fillRect(w * x, h * 0.5, w * 0.07, h * 0.42);
    g.lineStyle(ink, INK).strokeRect(w * x, h * 0.5, w * 0.07, h * 0.42);
    g.fillStyle(CORAL_TEAL).fillRect(w * x, h * 0.86, w * 0.07, h * 0.06);
  }
  litCircle(g, w / 2, h / 2, w * 0.3, ink);
  ringEye(g, w / 2, h / 2, w * 0.13);
}

/** One big crab claw: two fingers with a notch between them, pointing down. `side` is -1 (left) or 1 (right). */
function claw(g: G, cx: number, cy: number, size: number, side: number, ink: number): void {
  const P = (x: number, y: number) => v(cx + x * size * side, cy + y * size);
  const pts = [P(-0.5, -0.5), P(0.5, -0.5), P(0.6, 0.2), P(0.45, 0.95), P(0.12, 0.3), P(-0.25, 0.9), P(-0.55, 0.2)];
  shape(g, pts, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([P(-0.5, -0.5), P(0.5, -0.5), P(0, 0)], true);
  g.lineStyle(ink, INK).strokePoints(pts, true);
}

/** Stacker Crab: a big armored robot crab with huge claws and a neat tower of pebbles on its back. */
export function drawCrab(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Three legs on each side
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      limb(g, [v(cx + s * w * 0.22, h * (0.34 + k * 0.1)), v(cx + s * w * 0.38, h * (0.26 + k * 0.12)), v(cx + s * w * 0.46, h * (0.36 + k * 0.14))], w * 0.04, ink);
    }
  }
  // The arms reaching forward to the big claws
  for (const s of [-1, 1]) {
    limb(g, [v(cx + s * w * 0.16, h * 0.6), v(cx + s * w * 0.26, h * 0.68), v(cx + s * w * 0.27, h * 0.76)], w * 0.06, ink);
    claw(g, cx + s * w * 0.27, h * 0.8, w * 0.14, s, ink);
  }
  // The shell
  g.fillStyle(GUN).fillEllipse(cx, h * 0.46, w * 0.56, h * 0.4);
  g.fillStyle(LIT, 0.85).fillEllipse(cx - w * 0.08, h * 0.38, w * 0.3, h * 0.16);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.46, w * 0.56, h * 0.4);
  g.fillStyle(CORAL_YELLOW).fillRect(cx - w * 0.26, h * 0.58, w * 0.52, h * 0.03); // a yellow trim stripe
  // The neat little pebble tower on its back (biggest at the bottom)
  const pebbles = [0x8a8a96, 0xa89a80, 0x6a7a88, 0x9a8ab0];
  for (let k = 0; k < 4; k++) {
    const y = h * (0.44 - k * 0.04);
    g.fillStyle(pebbles[k]).fillEllipse(cx, y, w * (0.2 - k * 0.04), h * (0.09 - k * 0.015));
    g.lineStyle(ink * 0.6, INK).strokeEllipse(cx, y, w * (0.2 - k * 0.04), h * (0.09 - k * 0.015));
  }
  // Two eyes on short stalks
  for (const s of [-1, 1]) {
    limb(g, [v(cx + s * w * 0.06, h * 0.62), v(cx + s * w * 0.08, h * 0.68)], w * 0.03, ink * 0.6);
    ringEye(g, cx + s * w * 0.08, h * 0.7, w * 0.045);
  }
}

/** Periscope Peeker (the secret): a round little spy sub with a periscope. Never shoots, but it's a robot: ring eye! */
export function drawPeeker(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  // Four little fins, evenly around, so it looks right going up or down
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * TAU + Math.PI / 4;
    shape(g, [polar(cx, cy, w * 0.26, a - 0.3), polar(cx, cy, w * 0.44, a), polar(cx, cy, w * 0.26, a + 0.3)], CORAL_TEAL, ink * 0.7);
  }
  litCircle(g, cx, cy, w * 0.32, ink, PALETTE.nullGunmetal);
  ringEye(g, cx, cy + h * 0.12, w * 0.1);
  // The periscope, sticking up from the middle, with a glinting lens
  g.fillStyle(darken(GUN, 20)).fillRect(cx - w * 0.04, cy - h * 0.2, w * 0.08, h * 0.16);
  g.lineStyle(ink * 0.7, INK).strokeRect(cx - w * 0.04, cy - h * 0.2, w * 0.08, h * 0.16);
  litCircle(g, cx, cy - h * 0.04, w * 0.07, ink * 0.7);
  g.fillStyle(GLOW).fillCircle(cx, cy - h * 0.2, w * 0.04);
  g.lineStyle(ink * 0.6, INK).strokeCircle(cx, cy - h * 0.2, w * 0.04);
}
