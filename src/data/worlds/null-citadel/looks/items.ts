/**
 * NULL CITADEL ITEMS, drawn by code: NUL-1's portraits for the ending, and
 * the pictures for the Citadel's shop items (Brass Bell, Cog Cannon, Cuckoo).
 *
 * NUL-1 is Emperor Null after his reboot: small, round and friendly, with a
 * soft violet eye and the old crown far too big for him.
 */
import { type G, INK, darken, lighten, v } from '../../../../game/drawKit';
import { PALETTE } from '../../../palette';
import { BRASS, BRASS_DARK, GOLD, GUN, VIOLET, VIOLET_DEEP, arc, cog, cogPoints, crown, litCircle, shape } from './kit';

/** NUL-1's portrait. `worried` = sorry and shy, looking down; otherwise happy. */
export function drawNul1(g: G, w: number, h: number, ink: number, worried: boolean): void {
  const c = w / 2;
  g.fillStyle(0x2a2040).fillCircle(c, c, c); // the round frame's background
  // A tiny feather duster held up at the side
  g.lineStyle(w * 0.02, 0x8a5a32).lineBetween(w * 0.78, h * 0.78, w * 0.84, h * 0.58);
  for (let k = 0; k < 5; k++) g.fillStyle(k % 2 ? 0xf0e2a8 : 0xffffff).fillEllipse(w * (0.8 + k * 0.02), h * (0.52 + (k % 2) * 0.04), w * 0.07, h * 0.05);
  // His small round body
  litCircle(g, c, h * 0.6, w * 0.27, ink, lighten(GUN, 10));
  // A soft, friendly eye: a big gentle violet ring with a sparkle
  const eyeY = worried ? h * 0.64 : h * 0.6;
  g.fillStyle(0x1a1028).fillCircle(c, eyeY, w * 0.13);
  g.lineStyle(w * 0.035, VIOLET).strokeCircle(c, eyeY, w * 0.09);
  g.fillStyle(0xffffff).fillCircle(c - w * 0.04, eyeY - w * 0.04, w * 0.025);
  // A little mouth: a smile, or a wobbly "sorry"
  g.lineStyle(ink * 0.8, INK);
  if (worried) g.strokePoints([v(c - w * 0.06, h * 0.8), v(c - w * 0.02, h * 0.78), v(c + w * 0.02, h * 0.8), v(c + w * 0.06, h * 0.78)], false);
  else arc(g, c, h * 0.76, w * 0.06, 0.3, Math.PI - 0.3);
  // The old crown, far too big, slipping down over one side
  crown(g, c + w * 0.05, h * 0.36, w * 0.42, ink, worried ? 0.35 : 0.2);
}

/** The Brass Bell shield's icon: a shiny bell with a violet ribbon and ring-ring lines. */
export function drawBrassBellIcon(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // The bell: a curved dome with a flared rim
  const bell = [v(cx - w * 0.3, h * 0.7), v(cx - w * 0.22, h * 0.6), v(cx - w * 0.18, h * 0.32), v(cx, h * 0.2), v(cx + w * 0.18, h * 0.32), v(cx + w * 0.22, h * 0.6), v(cx + w * 0.3, h * 0.7)];
  shape(g, bell, BRASS, ink);
  g.fillStyle(lighten(BRASS, 25), 0.9).fillEllipse(cx - w * 0.08, h * 0.4, w * 0.08, h * 0.2);
  g.fillStyle(BRASS_DARK).fillCircle(cx, h * 0.74, w * 0.06); // the clapper
  g.lineStyle(ink * 0.7, INK).strokeCircle(cx, h * 0.74, w * 0.06);
  // A violet ribbon bow on top
  shape(g, [v(cx, h * 0.2), v(cx - w * 0.12, h * 0.12), v(cx - w * 0.12, h * 0.24)], VIOLET, ink * 0.6);
  shape(g, [v(cx, h * 0.2), v(cx + w * 0.12, h * 0.12), v(cx + w * 0.12, h * 0.24)], VIOLET, ink * 0.6);
  // Ring-ring lines
  g.lineStyle(ink * 0.8, 0xffffff, 0.85);
  for (const s of [-1, 1]) {
    g.lineBetween(cx + s * w * 0.34, h * 0.4, cx + s * w * 0.44, h * 0.34);
    g.lineBetween(cx + s * w * 0.36, h * 0.52, cx + s * w * 0.46, h * 0.52);
  }
}

/** Cog Cannon shot: a small cyan cog with a white-hot middle (cyan, like every player shot). */
export function drawCogShot(g: G, w: number, h: number): void {
  const c = w / 2;
  g.fillStyle(INK).fillPoints(cogPoints(c, h / 2, w * 0.36, w * 0.5, 8), true);
  g.fillStyle(PALETTE.playerShot).fillPoints(cogPoints(c, h / 2, w * 0.28, w * 0.42, 8), true);
  g.fillStyle(0xffffff).fillCircle(c, h / 2, w * 0.14);
}

/** The Cog Cannon on the ship's nose: a short brass barrel pointing UP, with a little drum of cogs. */
export function drawCogMount(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(BRASS_DARK).fillRoundedRect(w * 0.4, h * 0.08, w * 0.2, h * 0.5, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.4, h * 0.08, w * 0.2, h * 0.5, w * 0.05);
  cog(g, w / 2, h * 0.66, w * 0.22, 9, ink, BRASS);
  g.fillStyle(PALETTE.playerShot).fillRect(w * 0.43, h * 0.06, w * 0.14, h * 0.05); // the muzzle's glow
}

/** The Cog Cannon's shop icon: a chunky gun with a drum of cogs, one cog loaded at the muzzle. */
export function drawCogCannonIcon(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(darken(VIOLET, 40)).fillRoundedRect(w * 0.26, h * 0.64, w * 0.48, h * 0.24, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.26, h * 0.64, w * 0.48, h * 0.24, w * 0.06);
  g.fillStyle(BRASS_DARK).fillRoundedRect(w * 0.42, h * 0.2, w * 0.16, h * 0.46, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.42, h * 0.2, w * 0.16, h * 0.46, w * 0.04);
  cog(g, w * 0.5, h * 0.62, w * 0.16, 10, ink, BRASS);
  // The loaded cog at the muzzle, glowing cyan
  g.fillStyle(PALETTE.playerShot, 0.3).fillCircle(w * 0.5, h * 0.14, w * 0.12);
  shape(g, cogPoints(w * 0.5, h * 0.14, w * 0.05, w * 0.08, 8), PALETTE.playerShot, ink * 0.5);
}

/** Cuckoo (Wingbot): the little robot bird from the Cuckoo Clock, now on your side, beak up. */
export function drawCuckooWing(g: G, w: number, h: number, ink: number, color: number): void {
  const cx = w / 2;
  // Wings out to the sides, flapping
  for (const s of [-1, 1]) shape(g, [v(cx + s * w * 0.12, h * 0.5), v(cx + s * w * 0.46, h * 0.36), v(cx + s * w * 0.38, h * 0.62), v(cx + s * w * 0.14, h * 0.7)], color, ink);
  // The body (gold, like the clock's bird), and a little tail at the back
  shape(g, [v(cx - w * 0.1, h * 0.84), v(cx, h * 0.96), v(cx + w * 0.1, h * 0.84)], darken(GOLD, 20), ink * 0.8);
  g.fillStyle(GOLD).fillEllipse(cx, h * 0.55, w * 0.32, h * 0.6);
  g.lineStyle(ink, INK).strokeEllipse(cx, h * 0.55, w * 0.32, h * 0.6);
  shape(g, [v(cx - w * 0.06, h * 0.26), v(cx + w * 0.06, h * 0.26), v(cx, h * 0.1)], 0xff9a3a, ink * 0.7); // the beak, pointing up
  g.fillStyle(INK).fillCircle(cx - w * 0.06, h * 0.34, w * 0.03).fillCircle(cx + w * 0.06, h * 0.34, w * 0.03);
  g.fillStyle(VIOLET_DEEP).fillRect(cx - w * 0.1, h * 0.62, w * 0.2, h * 0.04); // a little violet collar stripe
}
