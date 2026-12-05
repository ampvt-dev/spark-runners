/**
 * JUNK DIMENSION ROBOTS: Null's old helper robots, rebuilt out of lost junk,
 * drawn by code.
 *
 * Every robot faces DOWN the screen (toward the player) and has Null's purple
 * ring eye, so kids can always tell what to shoot. Junk on the outside,
 * gunmetal robot on the inside.
 */
import { type G, type Point, INK, darken, lighten, v } from '../../../../game/drawKit';
import { GOLD, GUN, LEATHER, LIT, ORANGE, TAU, TEAL, polar, ringEye, shape, stripes } from './kit';

/** A thick robot limb: a dark ink line with a colored line on top. */
function limb(g: G, pts: Point[], width: number, ink: number, color: number = GUN): void {
  g.lineStyle(width + ink * 2, INK).strokePoints(pts, false);
  g.lineStyle(width, color).strokePoints(pts, false);
}

/** Sock Bot: a little gunmetal robot snug inside a striped odd sock, face peeking out the bottom. */
export function drawSock(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Two stubby thruster arms out the sides
  for (const s of [-1, 1]) limb(g, [v(cx + s * w * 0.2, h * 0.5), v(cx + s * w * 0.38, h * 0.56)], w * 0.05, ink * 0.7);
  // The sock: a long rounded bag, cuff at the top (it's sleeping in it, head first toward you)
  const sock = [v(cx - w * 0.2, h * 0.08), v(cx + w * 0.2, h * 0.08), v(cx + w * 0.22, h * 0.62), v(cx, h * 0.8), v(cx - w * 0.22, h * 0.62)];
  shape(g, sock, TEAL, 0);
  stripes(g, cx - w * 0.21, h * 0.18, w * 0.42, h * 0.36, [ORANGE, GOLD], 4);
  g.lineStyle(ink, INK).strokePoints(sock, true);
  g.fillStyle(lighten(TEAL, 30)).fillRect(cx - w * 0.2, h * 0.06, w * 0.4, h * 0.07); // the cuff
  g.lineStyle(ink * 0.7, INK).strokeRect(cx - w * 0.2, h * 0.06, w * 0.4, h * 0.07);
  // The robot's face, peeking out of the toe
  g.fillStyle(GUN).fillCircle(cx, h * 0.72, w * 0.15);
  g.fillStyle(LIT, 0.8).fillEllipse(cx - w * 0.05, h * 0.67, w * 0.14, h * 0.08);
  g.lineStyle(ink, INK).strokeCircle(cx, h * 0.72, w * 0.15);
  ringEye(g, cx, h * 0.74, w * 0.09);
}

/** Dust Bunny Bot: a fluffy grey ball of lint with two antenna "ears" and a ring eye. */
export function drawDustBunny(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.56;
  const fluff = 0xa8a0b8;
  // Antenna ears (sticking up, away from you)
  for (const s of [-1, 1]) {
    limb(g, [v(cx + s * w * 0.1, cy - h * 0.2), v(cx + s * w * 0.18, h * 0.08)], w * 0.03, ink * 0.6, LIT);
    g.fillStyle(GOLD).fillCircle(cx + s * w * 0.18, h * 0.08, w * 0.045);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx + s * w * 0.18, h * 0.08, w * 0.045);
  }
  // The fluff: a fuzzy outline with lots of little bumps
  const pts: Point[] = [];
  for (let i = 0; i < 28; i++) pts.push(polar(cx, cy, w * (i % 2 ? 0.27 : 0.32), (i / 28) * TAU));
  shape(g, pts, fluff, ink);
  g.fillStyle(lighten(fluff, 18), 0.8).fillEllipse(cx - w * 0.08, cy - h * 0.1, w * 0.28, h * 0.16);
  // A few loose hairs
  g.lineStyle(ink * 0.5, darken(fluff, 30));
  g.strokePoints([v(cx - w * 0.16, cy + h * 0.06), v(cx - w * 0.06, cy + h * 0.1)], false);
  g.strokePoints([v(cx + w * 0.08, cy + h * 0.14), v(cx + w * 0.18, cy + h * 0.08)], false);
  ringEye(g, cx, cy + h * 0.02, w * 0.1);
}

/** Wind-Up Bot: a boxy old toy robot with a big wind-up key in its back (at the top). */
export function drawWindup(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // The wind-up key, sticking out the back
  limb(g, [v(cx, h * 0.3), v(cx, h * 0.14)], w * 0.04, ink * 0.7, GOLD);
  for (const s of [-1, 1]) {
    g.fillStyle(GOLD).fillEllipse(cx + s * w * 0.08, h * 0.1, w * 0.13, h * 0.08);
    g.lineStyle(ink * 0.7, INK).strokeEllipse(cx + s * w * 0.08, h * 0.1, w * 0.13, h * 0.08);
  }
  // Arms out to the sides, with little claw hands
  for (const s of [-1, 1]) {
    limb(g, [v(cx + s * w * 0.24, h * 0.5), v(cx + s * w * 0.38, h * 0.62)], w * 0.06, ink * 0.7);
    g.fillStyle(ORANGE).fillCircle(cx + s * w * 0.38, h * 0.66, w * 0.05);
    g.lineStyle(ink * 0.7, INK).strokeCircle(cx + s * w * 0.38, h * 0.66, w * 0.05);
  }
  // The tin body: a rounded box, with rivets and a lit top
  g.fillStyle(GUN).fillRoundedRect(cx - w * 0.25, h * 0.28, w * 0.5, h * 0.52, w * 0.08);
  g.fillStyle(LIT, 0.8).fillRoundedRect(cx - w * 0.22, h * 0.31, w * 0.3, h * 0.14, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - w * 0.25, h * 0.28, w * 0.5, h * 0.52, w * 0.08);
  g.fillStyle(ORANGE).fillRect(cx - w * 0.25, h * 0.7, w * 0.5, h * 0.05); // a painted tin stripe
  for (const s of [-1, 1]) g.fillStyle(INK).fillCircle(cx + s * w * 0.19, h * 0.36, w * 0.02);
  ringEye(g, cx, h * 0.56, w * 0.11);
}

/** Boot Tank: a lone old boot rebuilt as a tank, treads on its sides, laces as antennas. */
export function drawBoot(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Treads down both sides
  for (const s of [-1, 1]) {
    const x = cx + s * w * 0.3;
    g.fillStyle(0x2a2238).fillRoundedRect(x - w * 0.07, h * 0.16, w * 0.14, h * 0.7, w * 0.04);
    g.lineStyle(ink, INK).strokeRoundedRect(x - w * 0.07, h * 0.16, w * 0.14, h * 0.7, w * 0.04);
    g.lineStyle(ink * 0.5, 0x5a5070);
    for (let k = 1; k < 10; k++) g.lineBetween(x - w * 0.06, h * (0.16 + k * 0.07), x + w * 0.06, h * (0.16 + k * 0.07));
  }
  // The boot, seen from above: the toe points down at you
  const boot = [v(cx - w * 0.18, h * 0.1), v(cx + w * 0.18, h * 0.1), v(cx + w * 0.2, h * 0.6), v(cx + w * 0.14, h * 0.86), v(cx, h * 0.92), v(cx - w * 0.14, h * 0.86), v(cx - w * 0.2, h * 0.6)];
  shape(g, boot, LEATHER, ink);
  g.fillStyle(lighten(LEATHER, 15), 0.8).fillEllipse(cx - w * 0.06, h * 0.4, w * 0.14, h * 0.3);
  // The opening at the top, with a gunmetal robot core inside
  g.fillStyle(GUN).fillEllipse(cx, h * 0.22, w * 0.28, h * 0.16);
  g.lineStyle(ink * 0.8, INK).strokeEllipse(cx, h * 0.22, w * 0.28, h * 0.16);
  // Laces, criss-crossing, with the two ends sticking up like antennas
  g.lineStyle(ink * 0.7, 0xf0e6d0);
  for (let k = 0; k < 3; k++) {
    const y = h * (0.36 + k * 0.08);
    g.lineBetween(cx - w * 0.1, y, cx + w * 0.1, y + h * 0.05);
    g.lineBetween(cx + w * 0.1, y, cx - w * 0.1, y + h * 0.05);
  }
  for (const s of [-1, 1]) limb(g, [v(cx + s * w * 0.06, h * 0.18), v(cx + s * w * 0.12, h * 0.02)], w * 0.015, ink * 0.5, 0xf0e6d0);
  ringEye(g, cx, h * 0.72, w * 0.08);
}
