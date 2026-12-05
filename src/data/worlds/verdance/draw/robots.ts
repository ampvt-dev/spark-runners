/**
 * VERDANCE ROBOTS: Null's gardening gang, drawn by code until the real art
 * arrives. They face DOWN the screen, toward the player (except the Seed
 * Snatcher, which runs away UP the screen).
 *
 * Every robot is Null's gunmetal with a light top-left plane, and every one
 * has a purple ring eye, so you always know what to shoot.
 */
import { type G, INK, darken, v } from '../../../../game/drawKit';
import { GUN, LEAF, LEAF_DARK, LEAF_LIGHT, LIT, STEEL, leaf, leafyCube, litCircle, polar, ringEye, shape } from './kit';

const BLADE = 0xd8e0e4; // shiny steel for blades and teeth
const GOLD = 0xf2c84a; // the golden seed

/** Snipper: a flying pair of hedge clippers. Two blades in a V point down at you; the hinge is its eye. */
export function drawSnipper(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const hinge = h * 0.4;
  // The handles, curling back up at the top
  for (const s of [-1, 1]) {
    const handle = [v(cx + s * w * 0.06, hinge), v(cx + s * w * 0.36, h * 0.12), v(cx + s * w * 0.28, h * 0.06), v(cx - s * w * 0.02, hinge - h * 0.06)];
    shape(g, handle, LEAF_DARK, ink);
  }
  // The two blades, slightly open, pointing down
  for (const s of [-1, 1]) {
    const blade = [v(cx - s * w * 0.08, hinge), v(cx + s * w * 0.06, hinge - h * 0.04), v(cx + s * w * 0.2, h * 0.92), v(cx + s * w * 0.1, h * 0.9)];
    shape(g, blade, BLADE, ink);
    g.lineStyle(ink * 0.5, STEEL).lineBetween(cx + s * w * 0.03, hinge + h * 0.04, cx + s * w * 0.14, h * 0.86);
  }
  // The hinge: a gunmetal hub with the ring eye
  litCircle(g, cx, hinge, w * 0.17, ink);
  ringEye(g, cx, hinge, w * 0.1);
}

/** Leaf Blower: one big round nozzle pointing down at you, a motor pack on its back, two stubby fins. */
export function drawBlower(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Stubby fins
  for (const s of [-1, 1]) shape(g, [v(cx + s * w * 0.18, h * 0.3), v(cx + s * w * 0.44, h * 0.2), v(cx + s * w * 0.4, h * 0.46), v(cx + s * w * 0.2, h * 0.5)], darken(GUN, 10), ink);
  // The motor pack on its back (the top)
  g.fillStyle(LEAF_DARK).fillRoundedRect(w * 0.32, h * 0.06, w * 0.36, h * 0.2, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.32, h * 0.06, w * 0.36, h * 0.2, w * 0.05);
  g.fillStyle(LEAF_LIGHT).fillRect(w * 0.38, h * 0.11, w * 0.24, h * 0.04);
  // The body
  litCircle(g, cx, h * 0.4, w * 0.22, ink);
  ringEye(g, cx, h * 0.38, w * 0.1);
  // The nozzle: a tube widening into a round mouth at the bottom
  shape(g, [v(cx - w * 0.1, h * 0.56), v(cx + w * 0.1, h * 0.56), v(cx + w * 0.2, h * 0.84), v(cx - w * 0.2, h * 0.84)], GUN, ink);
  g.fillStyle(LIT, 0.8).fillRect(cx - w * 0.08, h * 0.58, w * 0.05, h * 0.22);
  g.fillStyle(0x1a2420).fillEllipse(cx, h * 0.86, w * 0.42, h * 0.12);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.86, w * 0.42, h * 0.12);
  // A little leaf getting blown away
  leaf(g, cx + w * 0.22, h * 0.94, w * 0.1, w * 0.05, 0.4, LEAF, ink * 0.5);
}

/** Mower: a ride-on lawn mower turned into a tank. Wheels, a wide mower deck at the front (bottom). */
export function drawMower(g: G, w: number, h: number, ink: number): void {
  // Neat stripes of cut grass behind it (the top)
  for (let k = 0; k < 3; k++) {
    g.fillStyle(k % 2 ? 0x6aaa52 : 0x4e8a3e, 0.8).fillRect(w * (0.2 + k * 0.2), 0, w * 0.2, h * 0.14);
  }
  // Four chunky wheels
  for (const [x, y] of [[0.14, 0.24], [0.86, 0.24], [0.14, 0.62], [0.86, 0.62]]) {
    g.fillStyle(0x2b2530).fillRoundedRect(w * x - w * 0.08, h * y - h * 0.09, w * 0.16, h * 0.18, w * 0.04);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.08, h * y - h * 0.09, w * 0.16, h * 0.18, w * 0.04);
    g.lineStyle(ink * 0.5, 0x4a4252);
    for (let k = -1; k <= 1; k++) g.lineBetween(w * x - w * 0.06, h * y + k * h * 0.05, w * x + w * 0.06, h * y + k * h * 0.05);
  }
  // The body (the turret sits in the plain middle)
  g.fillStyle(GUN).fillRoundedRect(w * 0.22, h * 0.12, w * 0.56, h * 0.6, w * 0.06);
  g.fillStyle(LIT, 0.85).fillRect(w * 0.25, h * 0.15, w * 0.5, h * 0.07);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.22, h * 0.12, w * 0.56, h * 0.6, w * 0.06);
  g.fillStyle(darken(GUN, 20)).fillCircle(w / 2, h * 0.42, w * 0.15);
  g.lineStyle(ink * 0.7, INK).strokeCircle(w / 2, h * 0.42, w * 0.15);
  ringEye(g, w / 2, h * 0.66, w * 0.05);
  // The mower deck: a wide green housing with a spinning blade showing through
  g.fillStyle(LEAF_DARK).fillRoundedRect(w * 0.06, h * 0.74, w * 0.88, h * 0.2, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.06, h * 0.74, w * 0.88, h * 0.2, w * 0.06);
  for (const x of [0.3, 0.7]) {
    g.fillStyle(0x1a2420).fillCircle(w * x, h * 0.84, w * 0.08);
    g.lineStyle(ink * 0.6, BLADE).lineBetween(w * x - w * 0.07, h * 0.84, w * x + w * 0.07, h * 0.84);
  }
}

/** Mower turret: a round dome with a short twin barrel. The code spins it to aim, so it's round. */
export function drawMowerTurret(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.4, 0.53]) {
    g.fillStyle(darken(GUN, 15)).fillRect(w * x, h * 0.5, w * 0.07, h * 0.38);
    g.lineStyle(ink, INK).strokeRect(w * x, h * 0.5, w * 0.07, h * 0.38);
    g.fillStyle(LEAF_LIGHT).fillRect(w * x, h * 0.83, w * 0.07, h * 0.05);
  }
  litCircle(g, w / 2, h / 2, w * 0.3, ink);
  ringEye(g, w / 2, h / 2, w * 0.13);
}

/** Hedge Trimmer: heavy and armored, with a long toothy trimmer bar across its front (the bottom). */
export function drawTrimmer(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Side thrusters
  for (const x of [0.12, 0.88]) {
    litCircle(g, w * x, h * 0.36, w * 0.09, ink, darken(GUN, 10));
    g.fillStyle(LEAF_LIGHT, 0.6).fillCircle(w * x, h * 0.36, w * 0.04);
  }
  // The trimmer bar: a long blade with teeth on both edges
  g.fillStyle(BLADE).fillRect(w * 0.06, h * 0.74, w * 0.88, h * 0.08);
  g.fillStyle(BLADE);
  for (let k = 0; k < 11; k++) {
    const x = w * (0.08 + k * 0.08);
    g.fillTriangle(x, h * 0.82, x + w * 0.04, h * 0.82, x + w * 0.02, h * 0.88);
    g.fillTriangle(x, h * 0.74, x + w * 0.04, h * 0.74, x + w * 0.02, h * 0.69);
  }
  g.lineStyle(ink, INK).strokeRect(w * 0.06, h * 0.74, w * 0.88, h * 0.08);
  // The armored body
  const body = [v(w * 0.3, h * 0.1), v(w * 0.7, h * 0.1), v(w * 0.82, h * 0.34), v(w * 0.74, h * 0.72), v(w * 0.26, h * 0.72), v(w * 0.18, h * 0.34)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([body[0], body[1], v(cx, h * 0.3), body[5]], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // Leaf clippings stuck on its armor
  leaf(g, w * 0.62, h * 0.16, w * 0.1, w * 0.05, 0.6, LEAF, ink * 0.4);
  leaf(g, w * 0.28, h * 0.56, w * 0.08, w * 0.04, 2.4, LEAF, ink * 0.4);
  leaf(g, w * 0.7, h * 0.6, w * 0.07, w * 0.035, 1.2, LEAF_LIGHT, ink * 0.4);
  ringEye(g, cx, h * 0.42, w * 0.1);
}

/** Cube Bot: a hedge trimmed into a perfect cube with a robot face peeking out. Faint seams show where it splits. */
export function drawCube(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const top = leafyCube(g, cx, cy, w * 0.78, ink);
  // Seams in a 2×2 grid: it's four Cubelets stuck together!
  const s = w * 0.39;
  g.lineStyle(ink * 0.5, LEAF_DARK, 0.9);
  g.lineBetween(cx, cy - s, cx, cy + s);
  g.lineBetween(cx - s, top.y, cx + s, top.y);
  // The gunmetal face plate with the ring eye
  g.fillStyle(GUN).fillRoundedRect(cx - w * 0.17, top.y - h * 0.13, w * 0.34, h * 0.26, w * 0.05);
  g.fillStyle(LIT, 0.85).fillRect(cx - w * 0.15, top.y - h * 0.11, w * 0.3, h * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - w * 0.17, top.y - h * 0.13, w * 0.34, h * 0.26, w * 0.05);
  ringEye(g, cx, top.y + h * 0.01, w * 0.09);
}

/** Cubelet: one quarter of a Cube Bot, a tiny leafy cube with a little ring eye. */
export function drawCubelet(g: G, w: number, h: number, ink: number): void {
  const top = leafyCube(g, w / 2, h / 2, w * 0.7, ink);
  g.fillStyle(GUN).fillCircle(w / 2, top.y, w * 0.16);
  g.lineStyle(ink * 0.8, INK).strokeCircle(w / 2, top.y, w * 0.16);
  ringEye(g, w / 2, top.y, w * 0.1);
}

/** Seed Snatcher (the secret): a quick little robot on legs with a golden seed. Faces UP: it's running away! */
export function drawSnatcher(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Little legs mid-run, splayed out to the sides
  g.lineStyle(w * 0.05, darken(GUN, 15));
  for (const [s, dy] of [[-1, -0.1], [1, 0.06], [-1, 0.18], [1, -0.16]]) {
    const hip = v(cx + s * w * 0.14, h * (0.5 + dy * 0.5));
    const foot = polar(hip.x, hip.y, w * 0.24, s < 0 ? Math.PI + dy * 2 : -dy * 2);
    g.lineBetween(hip.x, hip.y, foot.x, foot.y);
    g.fillStyle(INK).fillCircle(foot.x, foot.y, w * 0.035);
  }
  // Speed puffs behind it (below, since it runs up)
  for (const [x, y, r] of [[0.4, 0.88, 0.05], [0.58, 0.92, 0.04], [0.5, 0.97, 0.03]]) g.fillStyle(0xffffff, 0.6).fillCircle(w * x, h * y, w * r);
  // The body, pointing up the screen
  const body = [v(cx, h * 0.14), v(cx + w * 0.2, h * 0.36), v(cx + w * 0.18, h * 0.76), v(cx - w * 0.18, h * 0.76), v(cx - w * 0.2, h * 0.36)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.85).fillPoints([body[0], body[4], v(cx - w * 0.04, h * 0.5)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // The big golden seed it carries on its back, glowing
  g.fillStyle(GOLD, 0.3).fillCircle(cx, h * 0.46, w * 0.2);
  g.fillStyle(GOLD).fillEllipse(cx, h * 0.46, w * 0.22, h * 0.28);
  g.fillStyle(0xfff4c0).fillEllipse(cx - w * 0.04, h * 0.4, w * 0.07, h * 0.1);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.46, w * 0.22, h * 0.28);
  // A ring eye on the back of its head, looking back at you (at the bottom)
  ringEye(g, cx, h * 0.68, w * 0.07);
  // A little sprout on the seed, so it reads as a SEED
  leaf(g, cx, h * 0.33, w * 0.1, w * 0.05, -Math.PI / 2 - 0.5, LEAF, ink * 0.4);
  leaf(g, cx, h * 0.33, w * 0.1, w * 0.05, -Math.PI / 2 + 0.5, LEAF, ink * 0.4);
}
