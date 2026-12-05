/**
 * FAR RIFT EXTRAS, drawn by code:
 *   - Static Prime's story portraits (neutral, happy, worried)
 *   - Supernova's Hangar tier: the Star Shower cannon (icon, nose mount and
 *     its gold star shots), the Star Halo shield icon, and the Twinkle wingbot
 *
 * The parts are star-gold so they look special. The Star Shower's shots are
 * little STARS, never round discs (round pink discs are robot bullets).
 * (The legendary Rift Runner hull uses the ship drawer in
 * src/game/placeholders.ts, with its own body shape.)
 */
import { type G, INK, darken, lighten, seeded, v } from '../../../../game/drawKit';
import { GOLD, CYAN, GUN, LIT, RIFT, RIFT_WHITE, SCREEN, TAU, TV_CASE, arc, limb, ringEye, shape, snow, star } from './kit';

// ---------------------------------------------------------------------------
// Static Prime's portraits
// ---------------------------------------------------------------------------

/** Static Prime's face: an old TV with rabbit ears. Neutral = static, happy = clear screen and a smile, worried = droopy ears. */
export function drawStaticPortrait(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const mood = key.replace('portrait-static-prime-', '');
  const rand = seeded(key);
  const c = w / 2;
  g.fillStyle(0x1c1238).fillCircle(c, c, c); // the backdrop disc
  // Rabbit ears: perked up when happy, drooping when worried
  for (const s of [-1, 1]) {
    const tip = mood === 'worried' ? v(c + s * w * 0.44, h * 0.36) : mood === 'happy' ? v(c + s * w * 0.24, h * 0.06) : v(c + s * w * 0.36, h * 0.1);
    limb(g, [v(c, h * 0.26), tip], w * 0.015, ink * 0.6, LIT);
    g.fillStyle(LIT).fillCircle(tip.x, tip.y, w * 0.025);
  }
  // The cabinet
  g.fillStyle(TV_CASE).fillRoundedRect(w * 0.16, h * 0.26, w * 0.68, h * 0.56, w * 0.08);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.16, h * 0.26, w * 0.68, h * 0.56, w * 0.08);
  // The screen
  const sx = w * 0.24;
  const sy = h * 0.33;
  const sw = w * 0.52;
  const sh = h * 0.4;
  const clear = mood === 'happy';
  g.fillStyle(clear ? 0x6a7ae8 : SCREEN).fillRoundedRect(sx, sy, sw, sh, w * 0.04);
  if (!clear) snow(g, sx, sy, sw, sh, rand, 70, w * 0.012);
  if (mood === 'worried') {
    // Wobbly static lines
    g.lineStyle(ink * 0.6, RIFT_WHITE, 0.6);
    for (const y of [0.42, 0.52, 0.62]) {
      const pts = Array.from({ length: 9 }, (_, i) => v(sx + (sw * i) / 8, h * y + Math.sin(i * 1.7) * h * 0.012));
      g.strokePoints(pts, false);
    }
  }
  if (clear) {
    // A bright happy face on a clear screen: smiling eyes and a big grin
    g.lineStyle(ink * 1.2, RIFT_WHITE);
    arc(g, c - w * 0.1, h * 0.5, w * 0.05, Math.PI + 0.3, TAU - 0.3);
    arc(g, c + w * 0.1, h * 0.5, w * 0.05, Math.PI + 0.3, TAU - 0.3);
    arc(g, c, h * 0.55, w * 0.12, 0.3, Math.PI - 0.3);
  } else {
    ringEye(g, c, h * 0.53, w * 0.09);
  }
  g.fillStyle(0xffffff, 0.14).fillEllipse(sx + sw * 0.3, sy + sh * 0.2, sw * 0.4, sh * 0.16); // glass shine
  g.lineStyle(ink * 0.8, INK).strokeRoundedRect(sx, sy, sw, sh, w * 0.04);
  // Knobs along the bottom
  for (const x of [0.3, 0.7]) {
    g.fillStyle(darken(TV_CASE, 30)).fillCircle(w * x, h * 0.775, w * 0.025);
    g.lineStyle(ink * 0.5, INK).strokeCircle(w * x, h * 0.775, w * 0.025);
  }
}

// ---------------------------------------------------------------------------
// Supernova Hangar tier
// ---------------------------------------------------------------------------

/** A star-gold glow behind a shop picture, so Supernova parts look special. */
function goldGlow(g: G, w: number, h: number): void {
  g.fillStyle(GOLD, 0.18).fillCircle(w / 2, h / 2, w * 0.46);
}

/** The Star Shower's fan-shaped muzzle on a short barrel pointing up. */
function starShowerGun(g: G, cx: number, top: number, w: number, h: number, ink: number): void {
  // The fan-shaped muzzle, wide at the top
  shape(g, [v(cx - w * 0.3, top), v(cx + w * 0.3, top), v(cx + w * 0.1, top + h * 0.28), v(cx - w * 0.1, top + h * 0.28)], GOLD, ink);
  g.fillStyle(lighten(GOLD, 12), 0.9).fillRect(cx - w * 0.26, top + ink, w * 0.52, h * 0.05);
  g.fillStyle(INK).fillRect(cx - w * 0.24, top - ink * 0.2, w * 0.48, h * 0.03); // the wide opening
  // The barrel below it
  g.fillStyle(darken(GOLD, 22)).fillRoundedRect(cx - w * 0.1, top + h * 0.26, w * 0.2, h * 0.42, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(cx - w * 0.1, top + h * 0.26, w * 0.2, h * 0.42, w * 0.05);
  shape(g, star(cx, top + h * 0.48, 5, w * 0.04, w * 0.09, -Math.PI / 2), 0xffffff, ink * 0.5);
}

/** Shop icon for the Star Shower: the gold gun with little stars spilling out of it. */
export function drawStarShowerIcon(g: G, w: number, h: number, ink: number): void {
  goldGlow(g, w, h);
  starShowerGun(g, w / 2, h * 0.3, w, h, ink);
  g.fillStyle(GUN).fillRoundedRect(w * 0.28, h * 0.84, w * 0.44, h * 0.1, w * 0.04); // its base
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.28, h * 0.84, w * 0.44, h * 0.1, w * 0.04);
  for (const [x, y, r] of [
    [0.24, 0.16, 0.06],
    [0.5, 0.08, 0.07],
    [0.76, 0.16, 0.06],
  ]) {
    shape(g, star(w * x, h * y, 5, w * r * 0.45, w * r, -Math.PI / 2), GOLD, ink * 0.6);
  }
}

/** The Star Shower bolted on the nose: a short gold barrel pointing UP with a wide fan muzzle. */
export function drawStarShowerMount(g: G, w: number, h: number, ink: number): void {
  starShowerGun(g, w / 2, h * 0.08, w, h * 1.2, ink);
}

/** A Star Shower shot: a small 5-point gold star with a white core and a soft glow. */
export function drawStarShot(g: G, w: number, h: number): void {
  const c = w / 2;
  g.fillStyle(GOLD, 0.3).fillCircle(c, h / 2, c);
  const outer = star(c, h / 2, 5, w * 0.2, w * 0.48, -Math.PI / 2);
  g.fillStyle(INK).fillPoints(outer, true);
  g.fillStyle(GOLD).fillPoints(star(c, h / 2, 5, w * 0.15, w * 0.38, -Math.PI / 2), true);
  g.fillStyle(0xffffff).fillPoints(star(c, h / 2, 5, w * 0.07, w * 0.16, -Math.PI / 2), true);
}

/** Shop icon for the Star Halo: a glowing gold ring floating over a small shield generator. */
export function drawHaloIcon(g: G, w: number, h: number, ink: number): void {
  goldGlow(g, w, h);
  const c = w / 2;
  // The generator: a dome on a base
  g.fillStyle(GUN).fillRoundedRect(w * 0.26, h * 0.7, w * 0.48, h * 0.16, w * 0.05);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.26, h * 0.7, w * 0.48, h * 0.16, w * 0.05);
  g.fillStyle(LIT).fillEllipse(c, h * 0.7, w * 0.34, h * 0.24);
  g.lineStyle(ink, INK).strokeEllipse(c, h * 0.7, w * 0.34, h * 0.24);
  // The halo ring, and stars around it
  g.lineStyle(w * 0.07, INK).strokeEllipse(c, h * 0.34, w * 0.66, h * 0.3);
  g.lineStyle(w * 0.045, GOLD).strokeEllipse(c, h * 0.34, w * 0.66, h * 0.3);
  g.lineStyle(w * 0.015, 0xffffff, 0.8).strokeEllipse(c, h * 0.33, w * 0.6, h * 0.25);
  for (const [x, y] of [
    [0.12, 0.62],
    [0.88, 0.58],
    [0.5, 0.1],
  ]) {
    shape(g, star(w * x, h * y, 5, w * 0.025, w * 0.06, -Math.PI / 2), RIFT_WHITE, ink * 0.5);
  }
}

/** Twinkle (wingbot): a tiny five-point gold star robot with two cyan eyes and a twin barrel at its top point. */
export function drawTwinkle(g: G, w: number, h: number, ink: number): void {
  const c = w / 2;
  // The twin barrel at the top point
  for (const s of [-1, 1]) {
    g.fillStyle(GUN).fillRect(c + s * w * 0.06 - w * 0.03, h * 0.02, w * 0.06, h * 0.22);
    g.lineStyle(ink * 0.7, INK).strokeRect(c + s * w * 0.06 - w * 0.03, h * 0.02, w * 0.06, h * 0.22);
  }
  g.fillStyle(RIFT, 0.3).fillCircle(c, h * 0.56, w * 0.46); // a soft glow
  const body = star(c, h * 0.56, 5, w * 0.2, w * 0.44, -Math.PI / 2);
  shape(g, body, GOLD, ink);
  g.fillStyle(lighten(GOLD, 14), 0.9).fillPoints(star(c - w * 0.03, h * 0.52, 5, w * 0.08, w * 0.18, -Math.PI / 2), true);
  // Two little cyan eyes
  for (const s of [-1, 1]) {
    g.fillStyle(INK).fillCircle(c + s * w * 0.08, h * 0.56, w * 0.055);
    g.fillStyle(CYAN).fillCircle(c + s * w * 0.08, h * 0.56, w * 0.035);
  }
}
