/**
 * VERDANCE BOSSES, drawn by code: Big Snip (the mini-boss) and the Logger
 * Walker (the world boss, in three poses on the same canvas).
 *
 * The gun spots in ../bosses.ts must line up with these drawings. They are
 * measured from the middle in screen pixels, so we turn them into shares of
 * the canvas: Big Snip is 224 wide on screen, the Logger Walker 448.
 */
import { type G, INK, darken, lighten, v } from '../../../../game/drawKit';
import { GLOW_LIME, GUN, LEAF, LEAF_DARK, LEAF_LIGHT, LIT, STEEL, TAU, leaf, leafyCube, litCircle, polar, ringEye, shape, star } from './kit';

const BLADE = 0xd8e0e4; // shiny steel
const SPARK = 0xfff3a0;

/** Draws a thick arm or leg from a to b: an ink outline with a gunmetal middle. */
function limb(g: G, ax: number, ay: number, bx: number, by: number, thick: number, ink: number, color: number = GUN): void {
  g.lineStyle(thick + ink * 2, INK).lineBetween(ax, ay, bx, by);
  g.lineStyle(thick, color).lineBetween(ax, ay, bx, by);
  g.fillStyle(INK).fillCircle(ax, ay, thick / 2 + ink).fillCircle(bx, by, thick / 2 + ink);
  g.fillStyle(color).fillCircle(ax, ay, thick / 2).fillCircle(bx, by, thick / 2);
}

// ---------------------------------------------------------------------------
// Big Snip
// ---------------------------------------------------------------------------

/**
 * Big Snip: giant garden shears on a hovering robot body. The blade tips sit
 * where bosses.ts fires from: x ±40, y +90 of 224 (0.5 ± 0.18, 0.9).
 */
export function drawBigSnip(g: G, w: number, h: number, ink: number): void {
  const hub = v(w / 2, h * 0.42);
  // Hover thrusters on both sides
  for (const s of [-1, 1]) {
    litCircle(g, w * (0.5 + s * 0.34), h * 0.42, w * 0.08, ink, darken(GUN, 10));
    g.fillStyle(GLOW_LIME, 0.6).fillCircle(w * (0.5 + s * 0.34), h * 0.42, w * 0.04);
    limb(g, hub.x, hub.y, w * (0.5 + s * 0.34), h * 0.42, w * 0.05, ink);
  }
  // The handles, curling back at the top like arms, with green grips
  for (const s of [-1, 1]) {
    const elbow = v(w * (0.5 + s * 0.2), h * 0.24);
    const end = v(w * (0.5 + s * 0.3), h * 0.08);
    limb(g, hub.x, hub.y, elbow.x, elbow.y, w * 0.06, ink, darken(GUN, 5));
    limb(g, elbow.x, elbow.y, end.x, end.y, w * 0.07, ink, LEAF_DARK);
  }
  // The two blades, crossing at the hub, slightly open. Each tip is a gun spot.
  for (const s of [-1, 1]) {
    const tip = v(w * (0.5 + s * 0.18), h * 0.9);
    const blade = [v(hub.x - s * w * 0.07, hub.y - h * 0.04), v(hub.x - s * w * 0.02, hub.y + h * 0.05), tip, v(tip.x + s * w * 0.05, tip.y - h * 0.12), v(hub.x + s * w * 0.1, hub.y + h * 0.02)];
    shape(g, blade, BLADE, ink);
    g.lineStyle(ink * 0.5, STEEL).lineBetween(hub.x, hub.y + h * 0.06, tip.x + s * w * 0.02, tip.y - h * 0.08);
    shape(g, star(tip.x, tip.y, 4, w * 0.008, w * 0.03), 0xffffff, 0); // a glint at the tip
  }
  // The hinge hub with one big ring eye
  litCircle(g, hub.x, hub.y, w * 0.13, ink);
  g.lineStyle(ink * 0.5, lighten(GUN, 25)).strokeCircle(hub.x, hub.y, w * 0.1);
  ringEye(g, hub.x, hub.y, w * 0.08);
  // A leaf caught on one blade
  leaf(g, w * 0.4, h * 0.66, w * 0.08, w * 0.04, 2.2, LEAF, ink * 0.5);
}

// ---------------------------------------------------------------------------
// The Logger Walker
// ---------------------------------------------------------------------------

type LoggerPose = 'base' | 'attack' | 'damaged';

/** A round saw blade. Spinning ones get motion arcs and sawdust; a chipped one is missing teeth. */
function sawBlade(g: G, cx: number, cy: number, r: number, ink: number, spinning: boolean, chipped: boolean): void {
  const teeth = star(cx, cy, 16, r * 0.84, r);
  const kept = chipped ? teeth.filter((_, i) => i < 4 || i > 9) : teeth;
  shape(g, kept, BLADE, ink);
  g.lineStyle(ink * 0.5, STEEL).strokeCircle(cx, cy, r * 0.62);
  litCircle(g, cx, cy, r * 0.26, ink, darken(GUN, 5));
  if (spinning) {
    g.lineStyle(ink * 0.7, 0xffffff, 0.6);
    for (const start of [0.3, 2.4, 4.5]) {
      g.beginPath();
      g.arc(cx, cy, r * 1.15, start, start + 1.2);
      g.strokePath();
    }
    // Sawdust flying off
    for (let k = 0; k < 6; k++) {
      const p = polar(cx, cy, r * (1.25 + (k % 3) * 0.12), (k / 6) * TAU + 0.5);
      g.fillStyle(0xd8b47a).fillCircle(p.x, p.y, r * 0.06);
    }
  }
}

/**
 * The Logger Walker: a huge walking tree-trimmer. Three poses on one canvas.
 * The saws sit where bosses.ts aims from (x ±130, y +90 of 448: 0.5 ± 0.29,
 * 0.7), and the chipper chute at the front where phase 3 fires (y +150: 0.835).
 */
export function drawLoggerWalker(g: G, w: number, h: number, ink: number, pose: LoggerPose): void {
  const damaged = pose === 'damaged';
  const spinning = pose === 'attack';
  const cx = w / 2;

  // The legs and big stompy feet, behind the cab (one mid-step). Damaged: the right leg is bent.
  for (const s of [-1, 1]) {
    const hip = v(cx + s * w * 0.1, h * 0.4);
    const bent = damaged && s === 1;
    const knee = bent ? v(cx + w * 0.24, h * 0.26) : v(cx + s * w * 0.16, h * 0.26);
    const foot = bent ? v(cx + w * 0.18, h * 0.12) : v(cx + s * w * 0.15, s < 0 ? h * 0.12 : h * 0.16);
    limb(g, hip.x, hip.y, knee.x, knee.y, w * 0.05, ink, darken(GUN, 10));
    limb(g, knee.x, knee.y, foot.x, foot.y, w * 0.045, ink, darken(GUN, 10));
    g.fillStyle(darken(GUN, 20)).fillRoundedRect(foot.x - w * 0.07, foot.y - h * 0.05, w * 0.14, h * 0.09, w * 0.03);
    g.fillStyle(LIT, 0.7).fillRect(foot.x - w * 0.06, foot.y - h * 0.045, w * 0.12, h * 0.02);
    g.lineStyle(ink, INK).strokeRoundedRect(foot.x - w * 0.07, foot.y - h * 0.05, w * 0.14, h * 0.09, w * 0.03);
    if (bent) {
      // A wobbly spring at the knee, and sparks
      g.lineStyle(ink * 0.6, STEEL);
      for (let k = 0; k < 4; k++) g.strokeEllipse(knee.x, knee.y - h * 0.02 + k * h * 0.012, w * 0.06, h * 0.012);
      shape(g, star(knee.x + w * 0.05, knee.y - h * 0.03, 4, w * 0.008, w * 0.022), SPARK, ink * 0.4);
    }
  }

  // The arms, out to the saws
  for (const s of [-1, 1]) {
    const shoulder = v(cx + s * w * 0.15, h * 0.46);
    const elbow = v(cx + s * w * 0.26, h * 0.5);
    const saw = v(cx + s * w * 0.29, h * 0.7);
    limb(g, shoulder.x, shoulder.y, elbow.x, elbow.y, w * 0.05, ink);
    limb(g, elbow.x, elbow.y, saw.x, saw.y, w * 0.04, ink);
    sawBlade(g, saw.x, saw.y, w * 0.1, ink, spinning, damaged && s === -1);
  }

  // The chipper chute at the front, where tidied cubes come out
  shape(g, [v(cx - w * 0.08, h * 0.66), v(cx + w * 0.08, h * 0.66), v(cx + w * 0.06, h * 0.84), v(cx - w * 0.06, h * 0.84)], darken(GUN, 8), ink);
  g.fillStyle(0x10180f).fillRect(cx - w * 0.05, h * 0.8, w * 0.1, h * 0.04);
  g.lineStyle(ink * 0.6, INK).strokeRect(cx - w * 0.05, h * 0.8, w * 0.1, h * 0.04);

  // The cab: a big box with a hopper of leafy cubes on its back
  g.fillStyle(GUN).fillRoundedRect(cx - w * 0.17, h * 0.3, w * 0.34, h * 0.4, w * 0.04);
  g.fillStyle(LIT, 0.85).fillPoints([v(cx - w * 0.15, h * 0.32), v(cx + w * 0.1, h * 0.32), v(cx - w * 0.02, h * 0.42), v(cx - w * 0.15, h * 0.5)], true);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - w * 0.17, h * 0.3, w * 0.34, h * 0.4, w * 0.04);
  g.fillStyle(0x2a3a30).fillRect(cx - w * 0.12, h * 0.31, w * 0.24, h * 0.1);
  g.lineStyle(ink * 0.6, INK).strokeRect(cx - w * 0.12, h * 0.31, w * 0.24, h * 0.1);
  leafyCube(g, cx - w * 0.06, h * 0.355, w * 0.07, ink * 0.5);
  leafyCube(g, cx + w * 0.05, h * 0.36, w * 0.065, ink * 0.5);

  // Cab lights: on when it attacks
  for (const s of [-1, 1]) {
    const lamp = spinning ? GLOW_LIME : darken(LEAF_LIGHT, 30);
    if (spinning) g.fillStyle(GLOW_LIME, 0.3).fillCircle(cx + s * w * 0.12, h * 0.62, w * 0.04);
    g.fillStyle(lamp).fillCircle(cx + s * w * 0.12, h * 0.62, w * 0.022);
    g.lineStyle(ink * 0.6, INK).strokeCircle(cx + s * w * 0.12, h * 0.62, w * 0.022);
  }

  // One big ring eye in the middle of the cab
  litCircle(g, cx, h * 0.53, w * 0.08, ink);
  ringEye(g, cx, h * 0.53, w * 0.055);

  if (damaged) {
    // Dents, cracks and a few leaves stuck in its gears
    g.lineStyle(ink * 0.6, INK);
    g.strokePoints([v(cx - w * 0.15, h * 0.45), v(cx - w * 0.11, h * 0.49), v(cx - w * 0.13, h * 0.55)], false);
    g.strokePoints([v(cx + w * 0.1, h * 0.6), v(cx + w * 0.14, h * 0.64), v(cx + w * 0.11, h * 0.68)], false);
    g.fillStyle(darken(GUN, 25), 0.6).fillEllipse(cx + w * 0.1, h * 0.46, w * 0.05, h * 0.025);
    leaf(g, cx - w * 0.26, h * 0.5, w * 0.05, w * 0.025, 0.8, LEAF, ink * 0.4);
    leaf(g, cx + w * 0.16, h * 0.32, w * 0.05, w * 0.025, 2.6, LEAF_DARK, ink * 0.4);
    for (const [x, y, r] of [[0.3, 0.42, 0.02], [0.72, 0.56, 0.016], [0.44, 0.74, 0.018]]) shape(g, star(w * x, h * y, 4, w * r * 0.4, w * r), SPARK, ink * 0.4);
  }
}
