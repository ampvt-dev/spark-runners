/**
 * FAR RIFT BOSSES, drawn by code: the Loading Wheel (mini-boss) and
 * Static Prime (the final boss, one look per phase on the same canvas).
 *
 * The gun spots in ../bosses.ts are measured from the boss's middle. These
 * drawings put something you can see at each of those spots:
 *   Loading Wheel  x ±60, y +60 of 224   → gun pods at x 0.5 ± 0.27, y 0.77
 *   Static Prime   x ±120, y +40 of 448  → speaker cones at x 0.5 ± 0.27, y 0.59
 *                  x 0, y +140 of 448    → the mouth slot at x 0.5, y 0.81
 * Static Prime is a grumpy old telly: spooky-SILLY, never a monster.
 * (Its crackly shield bubble in phase 4 is drawn by the game, not here.)
 */
import { type G, INK, darken, seeded, v } from '../../../../game/drawKit';
import {
  CRYSTAL,
  CRYSTAL_LIGHT,
  GOLD,
  GUN,
  LIT,
  RIFT,
  RIFT_WHITE,
  SCREEN,
  SNOW,
  TAU,
  TV_CASE,
  TV_CASE_LIGHT,
  arc,
  glitchStripes,
  glowLine,
  limb,
  litCircle,
  loadingDots,
  polar,
  ringEye,
  snow,
  zigzag,
} from './kit';

// ---------------------------------------------------------------------------
// Loading Wheel
// ---------------------------------------------------------------------------

/** Loading Wheel: a giant "please wait" wheel of 8 glowing dots around a hub with one big ring eye. */
export function drawLoadingWheel(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  // A soft glow and the faint track the dots sit on
  g.fillStyle(RIFT, 0.12).fillCircle(cx, cy, w * 0.48);
  g.lineStyle(ink * 0.8, RIFT, 0.35);
  arc(g, cx, cy, w * 0.42, 0, TAU);
  // Struts out to the two gun pods, low on the hub
  for (const s of [-1, 1]) limb(g, [v(cx, cy), v(cx + s * w * 0.27, h * 0.77)], w * 0.05, ink, GUN);
  // The hub and its eye
  litCircle(g, cx, cy, w * 0.27, ink);
  g.lineStyle(ink * 0.6, darken(GUN, 20));
  arc(g, cx, cy, w * 0.2, 0, TAU);
  ringEye(g, cx, cy, w * 0.11);
  // The gun pods
  for (const s of [-1, 1]) {
    litCircle(g, cx + s * w * 0.27, h * 0.77, w * 0.06, ink);
    g.fillStyle(INK).fillCircle(cx + s * w * 0.27, h * 0.77 + w * 0.02, w * 0.025);
  }
  // The 8 loading dots, getting brighter round the circle
  loadingDots(g, cx, cy, w * 0.42, w * 0.05, 8, ink, 8);
}

// ---------------------------------------------------------------------------
// Static Prime
// ---------------------------------------------------------------------------

/** Static Prime's four looks: tuning in, channel surfing, full volume, spark shield. */
export type StaticPhase = 1 | 2 | 3 | 4;

/** Test-card bars for "channel surfing" (no pink: pink means robot bullets). */
const BARS = [0xf4f0ff, GOLD, 0x3fd8c0, RIFT, CRYSTAL, 0x9a6ae0, 0x2a2848];

/** A speaker cone: rings round a dark middle (shots come out of the middle). `open` adds sound rings. */
function speaker(g: G, x: number, y: number, r: number, ink: number, open: boolean): void {
  if (open) {
    g.lineStyle(ink * 0.7, RIFT_WHITE, 0.6);
    for (const k of [1.5, 1.9, 2.3]) {
      arc(g, x, y, r * k, 1.9, 4.4); // sound rings on the left...
      arc(g, x, y, r * k, -1.2, 1.2); // ...and on the right
    }
  }
  g.fillStyle(darken(GUN, 20)).fillCircle(x, y, r);
  g.lineStyle(ink * 0.8, INK).strokeCircle(x, y, r);
  g.lineStyle(ink * 0.4, LIT, 0.8);
  arc(g, x, y, r * 0.7, 0, TAU);
  g.fillStyle(INK).fillCircle(x, y, r * 0.38);
}

/** Static Prime: a huge old TV-set robot with rabbit-ear antennas and a screen full of static. */
export function drawStaticPrime(g: G, w: number, h: number, ink: number, phase: StaticPhase, key: string): void {
  const rand = seeded(key);
  const cx = w / 2;

  // Little hover jets peeking out behind (it flies down, toward you)
  for (const s of [-1, 1]) {
    g.fillStyle(RIFT, 0.3).fillEllipse(cx + s * w * 0.24, h * 0.17, w * 0.1, h * 0.12);
    g.fillStyle(GUN).fillRect(cx + s * w * 0.24 - w * 0.04, h * 0.17, w * 0.08, h * 0.06);
    g.lineStyle(ink * 0.6, INK).strokeRect(cx + s * w * 0.24 - w * 0.04, h * 0.17, w * 0.08, h * 0.06);
  }

  // The two long rabbit-ear antennas (perked up and sparking in phase 2)
  for (const s of [-1, 1]) {
    const tip = v(cx + s * w * 0.4, h * 0.04);
    limb(g, [v(cx + s * w * 0.04, h * 0.24), tip], w * 0.016, ink * 0.6, LIT);
    g.fillStyle(LIT).fillCircle(tip.x, tip.y, w * 0.022);
    g.lineStyle(ink * 0.5, INK).strokeCircle(tip.x, tip.y, w * 0.022);
    if (phase === 2) {
      g.lineStyle(ink * 0.6, RIFT_WHITE);
      for (let k = 0; k < 5; k++) {
        const q = polar(tip.x, tip.y, w * 0.05, (k * TAU) / 5);
        g.lineBetween(tip.x, tip.y, q.x, q.y);
      }
    }
  }
  g.fillStyle(GUN).fillCircle(cx, h * 0.23, w * 0.04); // where the antennas join
  g.lineStyle(ink * 0.6, INK).strokeCircle(cx, h * 0.23, w * 0.04);

  // The cabinet: big, wooden and a bit wonky
  const top = h * 0.22;
  const bottom = h * 0.87;
  const left = w * 0.12;
  const right = w * 0.88;
  const r = w * 0.08;
  g.fillStyle(0x000000, 0.3).fillRoundedRect(left + w * 0.02, top + h * 0.03, right - left, bottom - top, r); // shadow
  g.fillStyle(TV_CASE).fillRoundedRect(left, top, right - left, bottom - top, r);
  g.fillStyle(TV_CASE_LIGHT, 0.9).fillRoundedRect(left + ink, top + ink, right - left - ink * 2, h * 0.08, r * 0.6); // light top edge
  // Wood grain
  g.lineStyle(ink * 0.4, darken(TV_CASE, 18), 0.7);
  for (let k = 0; k < 6; k++) g.lineBetween(left + w * 0.03, top + h * (0.12 + k * 0.09), left + w * 0.1, top + h * (0.14 + k * 0.09));
  g.lineStyle(ink, INK).strokeRoundedRect(left, top, right - left, bottom - top, r);

  // The screen
  const sx = w * 0.32;
  const sy = h * 0.28;
  const sw = w * 0.36;
  const sh = h * 0.42;
  g.fillStyle(phase === 4 ? 0xe8e4f4 : SCREEN).fillRoundedRect(sx, sy, sw, sh, w * 0.04);
  if (phase === 2) {
    // Channel surfing: test-card bars, with a band of static across them
    BARS.forEach((color, i) => g.fillStyle(color).fillRect(sx + (sw / BARS.length) * i, sy + sh * 0.08, sw / BARS.length + 1, sh * 0.62));
    snow(g, sx, sy + sh * 0.72, sw, sh * 0.24, rand, 40, w * 0.008);
  } else if (phase === 4) {
    // Almost white with static
    snow(g, sx, sy, sw, sh, rand, 160, w * 0.01, 0.9);
  } else {
    // Soft violet static
    g.fillStyle(RIFT, 0.18).fillRect(sx, sy, sw, sh);
    snow(g, sx, sy, sw, sh, rand, 110, w * 0.009);
    glitchStripes(g, sx, sy, sw, sh, rand, 4, 0.3);
  }
  g.fillStyle(0xffffff, 0.14).fillEllipse(sx + sw * 0.3, sy + sh * 0.2, sw * 0.4, sh * 0.16); // glass shine
  g.lineStyle(ink, INK).strokeRoundedRect(sx, sy, sw, sh, w * 0.04);
  // The giant ring eye glowing through the static
  g.fillStyle(0xc59bf0, 0.18).fillCircle(cx, sy + sh / 2, w * 0.13);
  ringEye(g, cx, sy + sh / 2, w * 0.09);

  // Speaker cones either side of the screen (the gun spots), and knobs above them
  for (const s of [-1, 1]) {
    speaker(g, cx + s * w * 0.27, h * 0.59, w * 0.07, ink, phase === 3);
    const kx = cx + s * w * 0.27;
    g.fillStyle(darken(TV_CASE, 30)).fillCircle(kx, h * 0.35, w * 0.04);
    g.lineStyle(ink * 0.6, INK).strokeCircle(kx, h * 0.35, w * 0.04);
    g.lineBetween(kx, h * 0.35, kx + s * w * 0.025, h * 0.33);
  }

  // The mouth slot under the screen (the middle gun spot): a speaker grille
  g.fillStyle(INK).fillRoundedRect(cx - w * 0.1, h * 0.79, w * 0.2, h * 0.045, w * 0.02);
  g.lineStyle(ink * 0.4, SNOW, 0.6);
  for (let k = 1; k < 6; k++) g.lineBetween(cx - w * 0.1 + k * w * 0.033, h * 0.795, cx - w * 0.1 + k * w * 0.033, h * 0.83);

  // Full volume: dents, and shake lines at the sides
  if (phase >= 3) {
    g.lineStyle(ink * 0.7, darken(TV_CASE, 40));
    g.strokePoints([v(w * 0.78, h * 0.72), v(w * 0.82, h * 0.76), v(w * 0.79, h * 0.8)], false);
    g.strokePoints([v(w * 0.18, h * 0.26), v(w * 0.22, h * 0.29)], false);
    g.lineStyle(ink * 0.7, RIFT_WHITE, 0.7);
    for (const s of [-1, 1]) {
      for (const y of [0.45, 0.55, 0.65]) g.lineBetween(cx + s * w * 0.42, h * y, cx + s * w * 0.47, h * (y - 0.02));
    }
  }
  // Spark shield phase: cracks of light at the edges of the cabinet
  if (phase === 4) {
    for (const s of [-1, 1]) glowLine(g, zigzag(cx + s * w * 0.37, h * 0.3, h * 0.5, w * 0.03, 6, rand), ink * 0.8);
    g.lineStyle(ink * 0.6, CRYSTAL_LIGHT, 0.8).strokeRoundedRect(left - ink, top - ink, right - left + ink * 2, bottom - top + ink * 2, r);
  }
}
