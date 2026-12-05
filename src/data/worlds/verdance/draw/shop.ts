/**
 * VERDANCE SHOP PARTS, drawn by code: the Seed Spitter (a tail gun), the
 * Bark Shield (a shield core) and the Bumble Bot (a wingbot).
 *
 * These are the HERO's parts, so they use the hero's colors and cyan glows,
 * never Null's purple and never a ring eye.
 */
import { type G, INK, darken, v } from '../../../../game/drawKit';
import { PALETTE } from '../../../palette';
import { BARK, BARK_DARK, LEAF, LEAF_DARK, LEAF_LIGHT, TAU, leaf, polar, shape } from './kit';

const SEED = 0xe8c070; // a pale seed color
const CYAN = PALETTE.playerShot;

/** A seed pod with a wide muzzle at the bottom: shared by the icon and the mount. */
function seedPod(g: G, cx: number, cy: number, r: number, ink: number): void {
  // The muzzle, pointing down (backwards)
  shape(g, [v(cx - r * 0.45, cy + r * 0.5), v(cx + r * 0.45, cy + r * 0.5), v(cx + r * 0.62, cy + r * 1.35), v(cx - r * 0.62, cy + r * 1.35)], LEAF_DARK, ink);
  g.fillStyle(INK).fillEllipse(cx, cy + r * 1.35, r * 1.1, r * 0.3);
  // The round pod, with ridges like a pea pod
  g.fillStyle(LEAF).fillCircle(cx, cy, r);
  g.fillStyle(LEAF_LIGHT, 0.8).fillEllipse(cx - r * 0.3, cy - r * 0.35, r * 0.9, r * 0.55);
  g.lineStyle(ink * 0.5, LEAF_DARK);
  for (const s of [-1, 1]) g.lineBetween(cx + s * r * 0.35, cy - r * 0.8, cx + s * r * 0.35, cy + r * 0.8);
  g.lineStyle(ink, INK).strokeCircle(cx, cy, r);
}

/** Seed Spitter shop icon: the pod launcher with seeds spilling out of its muzzle. */
export function drawSeedSpitterIcon(g: G, w: number, h: number, ink: number): void {
  g.lineStyle(ink * 1.2, CYAN, 0.5).strokeCircle(w / 2, h * 0.5, w * 0.44);
  seedPod(g, w / 2, h * 0.34, w * 0.2, ink);
  for (const [x, y, a] of [[0.36, 0.84, 0.4], [0.52, 0.9, -0.3], [0.66, 0.82, 0.9]]) {
    g.fillStyle(SEED).fillEllipse(w * x, h * y, w * 0.08, w * 0.05);
    g.lineStyle(ink * 0.6, INK).strokeEllipse(w * x, h * y, w * 0.08, w * 0.05);
    leaf(g, w * x, h * y - w * 0.02, w * 0.04, w * 0.02, -Math.PI / 2 + a, LEAF_LIGHT, ink * 0.3);
  }
}

/** Seed Spitter on the ship: the pod, bolted on, muzzle pointing backwards (down). */
export function drawSeedSpitterMount(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(PALETTE.nullGunmetalLight).fillRoundedRect(w * 0.3, h * 0.08, w * 0.4, h * 0.16, w * 0.05); // the bolt-on bracket
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.3, h * 0.08, w * 0.4, h * 0.16, w * 0.05);
  seedPod(g, w / 2, h * 0.42, w * 0.24, ink);
  g.fillStyle(SEED).fillCircle(w * 0.46, h * 0.36, w * 0.05).fillCircle(w * 0.56, h * 0.44, w * 0.04);
}

/** Bark Shield shop icon: a dome made of rings of tree bark, with a glowing cyan edge. */
export function drawBarkShieldIcon(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.62;
  const r = w * 0.32;
  g.lineStyle(ink * 1.5, CYAN, 0.6).strokeCircle(cx, h * 0.55, w * 0.42);
  // The dome: bark rings, darker toward the edge
  g.fillStyle(BARK_DARK).slice(cx, cy, r, Math.PI, 0, false).fillPath();
  g.fillStyle(BARK).slice(cx, cy, r * 0.78, Math.PI, 0, false).fillPath();
  g.fillStyle(0xa87a4a).slice(cx, cy, r * 0.52, Math.PI, 0, false).fillPath();
  g.fillStyle(0xc89a62).slice(cx, cy, r * 0.26, Math.PI, 0, false).fillPath();
  g.lineStyle(ink, INK).beginPath().arc(cx, cy, r, Math.PI, 0, false).closePath().strokePath();
  // Bark cracks
  g.lineStyle(ink * 0.4, BARK_DARK);
  for (let k = 1; k < 5; k++) {
    const a = Math.PI + (k / 5) * Math.PI;
    const p = polar(cx, cy, r * 0.3, a);
    const q = polar(cx, cy, r * 0.95, a + 0.05);
    g.lineBetween(p.x, p.y, q.x, q.y);
  }
  // The glowing cyan rim and the base
  g.lineStyle(ink * 0.8, CYAN).beginPath().arc(cx, cy, r + ink, Math.PI + 0.1, TAU - 0.1, false).strokePath();
  g.fillStyle(darken(BARK, 30)).fillRoundedRect(w * 0.16, cy, w * 0.68, h * 0.14, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.16, cy, w * 0.68, h * 0.14, w * 0.04);
  leaf(g, w * 0.7, cy + h * 0.02, w * 0.1, w * 0.05, -0.5, LEAF, ink * 0.5); // a little sprout
}

/** Bumble Bot: a round little bee-shaped drone with stripes, see-through wings and a cyan eye. Nose up. */
export function drawBumbleBot(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // See-through wings
  for (const s of [-1, 1]) {
    g.fillStyle(0xe8fbff, 0.55).fillEllipse(cx + s * w * 0.26, h * 0.36, w * 0.34, h * 0.22);
    g.lineStyle(ink * 0.6, INK, 0.7).strokeEllipse(cx + s * w * 0.26, h * 0.36, w * 0.34, h * 0.22);
  }
  // A little stinger-dart at the back (the bottom)
  shape(g, [v(cx - w * 0.06, h * 0.82), v(cx + w * 0.06, h * 0.82), v(cx, h * 0.96)], PALETTE.nullGunmetalLight, ink * 0.7);
  // The round striped body
  g.fillStyle(PALETTE.heroEnamel).fillEllipse(cx, h * 0.56, w * 0.46, h * 0.56);
  g.fillStyle(PALETTE.outline);
  for (const y of [0.56, 0.7]) g.fillRect(cx - w * 0.21, h * y, w * 0.42, h * 0.06);
  g.fillStyle(0xffffff, 0.4).fillEllipse(cx - w * 0.08, h * 0.42, w * 0.12, h * 0.1);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.56, w * 0.46, h * 0.56);
  // The eye at the front, glowing cyan (a hero part, so no ring eye)
  g.fillStyle(PALETTE.outline).fillCircle(cx, h * 0.38, w * 0.1);
  g.fillStyle(CYAN).fillCircle(cx, h * 0.38, w * 0.06);
  // Two little antennae
  g.lineStyle(ink * 0.6, INK);
  for (const s of [-1, 1]) g.lineBetween(cx + s * w * 0.06, h * 0.3, cx + s * w * 0.14, h * 0.12);
  g.fillStyle(CYAN).fillCircle(cx - w * 0.14, h * 0.12, w * 0.03).fillCircle(cx + w * 0.14, h * 0.12, w * 0.03);
}
