/**
 * NULL CITADEL BOSSES, drawn by code: the Cuckoo Clock (the mini-boss, with
 * its bird in and out) and Emperor Null (the final boss, one picture for each
 * of his five phases, all on the same canvas so they line up).
 *
 * The gun spots in ../bosses.ts are measured from the boss's middle. These
 * drawings put something at each spot, so shots come out of something you can see:
 *   Cuckoo Clock  x 0, y +100 of 224   → the pendulum weight at x 0.5, y 0.95
 *                 x ±70, y +40 of 224  → little side doors at x 0.5 ± 0.31, y 0.68
 *   Emperor Null  x ±130, y +80 of 448 → the mop and duster at x 0.5 ± 0.29, y 0.68
 *                 x ±90, y +120        → the clipper tips at x 0.5 ± 0.2, y 0.77
 *                 x ±100, y +100       → the helper hatches at x 0.5 ± 0.22, y 0.72
 *                 x 0, y +120 / +140   → his chin cannon at x 0.5, y 0.77 to 0.81
 * Emperor Null is grand and a bit silly (his crown is too big). Never scary.
 */
import { type G, type Point, INK, darken, lighten, seeded, v } from '../../../../game/drawKit';
import { BRASS, BRASS_DARK, GOLD, GUN, LIT, PAPER, TAU, VIOLET, VIOLET_DEEP, arc, crown, limb, litCircle, polar, ringEye, shape } from './kit';

const WOOD = 0x8a5a32; // the Cuckoo Clock's carved wood
const YARN = 0xf0e2a8; // mop strings

// ---------------------------------------------------------------------------
// The Cuckoo Clock
// ---------------------------------------------------------------------------

/** The Cuckoo Clock. With `bird` true, the little door is open and the bird pops out: CUCKOO! */
export function drawCuckooClock(g: G, w: number, h: number, ink: number, bird: boolean): void {
  const cx = w / 2;
  // The pendulum hanging below (its weight is the gun at the bottom middle)
  limb(g, [v(cx, h * 0.6), v(cx, h * 0.9)], w * 0.03, ink * 0.6, BRASS_DARK);
  litCircle(g, cx, h * 0.93, w * 0.06, ink, BRASS);
  // The pointy roof
  shape(g, [v(w * 0.14, h * 0.32), v(cx, h * 0.06), v(w * 0.86, h * 0.32)], darken(WOOD, 20), ink);
  // The house
  shape(g, [v(w * 0.2, h * 0.3), v(w * 0.8, h * 0.3), v(w * 0.8, h * 0.72), v(w * 0.2, h * 0.72)], WOOD, ink);
  g.fillStyle(lighten(WOOD, 18), 0.8).fillRect(w * 0.22, h * 0.31, w * 0.56, h * 0.04);
  // Little side doors (the side guns)
  for (const s of [-1, 1]) {
    g.fillStyle(darken(WOOD, 40)).fillRoundedRect(cx + s * w * 0.31 - w * 0.04, h * 0.62, w * 0.08, h * 0.1, 4);
    g.lineStyle(ink * 0.6, INK).strokeRoundedRect(cx + s * w * 0.31 - w * 0.04, h * 0.62, w * 0.08, h * 0.1, 4);
  }
  // The clock face, with the ring eye where the hands meet
  g.fillStyle(PAPER).fillCircle(cx, h * 0.52, w * 0.17);
  g.lineStyle(ink, INK).strokeCircle(cx, h * 0.52, w * 0.17);
  g.lineStyle(ink * 0.5, INK);
  for (let k = 0; k < 12; k++) {
    const p0 = polar(cx, h * 0.52, w * 0.15, (k / 12) * TAU);
    const p1 = polar(cx, h * 0.52, w * 0.12, (k / 12) * TAU);
    g.lineBetween(p0.x, p0.y, p1.x, p1.y);
  }
  ringEye(g, cx, h * 0.52, w * 0.06);
  // The little door above the face
  if (!bird) {
    g.fillStyle(darken(WOOD, 35)).fillRoundedRect(cx - w * 0.06, h * 0.22, w * 0.12, h * 0.1, 6);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(cx - w * 0.06, h * 0.22, w * 0.12, h * 0.1, 6);
    return;
  }
  // CUCKOO! The door swings open and a silly robot bird pops out on a spring
  g.fillStyle(INK).fillRoundedRect(cx - w * 0.06, h * 0.22, w * 0.12, h * 0.1, 6);
  g.lineStyle(ink * 0.6, GUN).strokePoints([v(cx, h * 0.27), v(cx - w * 0.03, h * 0.24), v(cx + w * 0.03, h * 0.21), v(cx, h * 0.18)], false);
  g.fillStyle(GOLD).fillEllipse(cx, h * 0.13, w * 0.16, h * 0.11); // the bird's body
  g.lineStyle(ink * 0.7, INK).strokeEllipse(cx, h * 0.13, w * 0.16, h * 0.11);
  shape(g, [v(cx - w * 0.03, h * 0.17), v(cx + w * 0.03, h * 0.17), v(cx, h * 0.23)], 0xff9a3a, ink * 0.5); // beak, wide open
  g.fillStyle(INK).fillCircle(cx - w * 0.035, h * 0.12, w * 0.012).fillCircle(cx + w * 0.035, h * 0.12, w * 0.012); // two dot eyes
  // "Cuckoo!" lines around it
  g.lineStyle(ink * 0.6, 0xffffff, 0.9);
  arc(g, cx, h * 0.13, w * 0.13, Math.PI * 1.1, Math.PI * 1.4);
  arc(g, cx, h * 0.13, w * 0.13, Math.PI * 1.6, Math.PI * 1.9);
}

// ---------------------------------------------------------------------------
// Emperor Null
// ---------------------------------------------------------------------------

/** Which of his five phases Emperor Null is in (each one borrows a trick from an old world). */
export type NullPhase = 'tidy' | 'snip' | 'helpers' | 'loud' | 'glitch';

/** Emperor Null: a gunmetal dome with a giant ring eye, a violet cape, a too-big crown, and phase gear. */
export function drawEmperorNull(g: G, w: number, h: number, ink: number, phase: NullPhase): void {
  const cx = w / 2;
  const cy = h * 0.47;
  const R = w * 0.25;

  // The violet cape, spreading out behind him (up the screen)
  shape(g, [v(cx - R * 0.9, cy - R * 0.4), v(cx - R * 1.7, h * 0.08), v(cx, h * 0.02), v(cx + R * 1.7, h * 0.08), v(cx + R * 0.9, cy - R * 0.4)], VIOLET_DEEP, ink);
  g.fillStyle(VIOLET, 0.35).fillPoints([v(cx - R * 1.2, h * 0.1), v(cx, h * 0.05), v(cx, cy - R * 0.6)], true);

  // Arms and phase gear go UNDER the body, so the shoulders look joined on
  drawPhaseArms(g, w, h, ink, phase, cx, cy, R);

  // The body: a big gunmetal dome, lit from the top left
  litCircle(g, cx, cy, R, ink);
  g.lineStyle(ink * 0.6, darken(GUN, 20)).strokeCircle(cx, cy, R * 0.78);
  // His chin cannon (the gun at the bottom middle)
  g.fillStyle(darken(GUN, 25)).fillRoundedRect(cx - w * 0.04, cy + R * 0.85, w * 0.08, h * 0.08, 6);
  g.lineStyle(ink * 0.7, INK).strokeRoundedRect(cx - w * 0.04, cy + R * 0.85, w * 0.08, h * 0.08, 6);
  // THE ring eye: huge
  ringEye(g, cx, cy, R * 0.45);
  g.fillStyle(0xffffff, 0.5).fillCircle(cx - R * 0.14, cy - R * 0.16, R * 0.08);

  // The crown: a bit too big for him. When he glitches, it slips sideways.
  const tilt = phase === 'glitch' ? 0.45 : 0;
  crown(g, cx + (phase === 'glitch' ? R * 0.3 : 0), cy - R * 0.95, R * 1.0, ink, tilt);

  if (phase === 'glitch') drawGlitch(g, w, h, ink, cx, cy, R);
}

/** The arms and gadgets for each phase. */
function drawPhaseArms(g: G, w: number, h: number, ink: number, phase: NullPhase, cx: number, cy: number, R: number): void {
  const armW = w * 0.035;
  if (phase === 'tidy' || phase === 'glitch') {
    // A mop on the left and a feather duster on the right, out at x ±0.29, y 0.68
    for (const s of [-1, 1]) {
      const hand = v(cx + s * w * 0.29, h * 0.68);
      const droop = phase === 'glitch' ? h * 0.04 : 0; // glitching: his arms go floppy
      limb(g, [v(cx + s * R * 0.8, cy), v(cx + s * w * 0.32, cy + h * 0.06 + droop), v(hand.x, hand.y + droop)], armW, ink);
      if (s < 0) {
        // Mop strings
        for (let k = 0; k < 9; k++) limb(g, [v(hand.x, hand.y + droop), polar(hand.x, hand.y + droop, w * 0.07, Math.PI * (0.15 + k * 0.09))], w * 0.012, ink * 0.3, YARN);
      } else {
        // Duster feathers
        for (let k = 0; k < 7; k++) {
          const p = polar(hand.x, hand.y + droop, w * 0.05, Math.PI * (0.1 + k * 0.13));
          g.fillStyle(k % 2 ? YARN : 0xffffff).fillEllipse(p.x, p.y, w * 0.05, h * 0.035);
        }
      }
    }
    return;
  }
  if (phase === 'snip') {
    // Giant hedge clippers in both hands, tips at x ±0.2, y 0.77
    for (const s of [-1, 1]) {
      const tip = v(cx + s * w * 0.2, h * 0.77);
      limb(g, [v(cx + s * R * 0.8, cy - R * 0.1), v(cx + s * w * 0.36, cy + h * 0.02), v(cx + s * w * 0.3, h * 0.6)], armW, ink);
      for (const k of [-1, 1]) shape(g, [v(cx + s * w * 0.3 + k * w * 0.012, h * 0.6), v(tip.x + k * w * 0.03, tip.y), v(tip.x, tip.y + h * 0.02)], 0xd8d8e8, ink * 0.6);
    }
    // Little cube-trimmed leaves floating around him (a Verdance joke)
    const rand = seeded('null-snip-leaves');
    for (let i = 0; i < 8; i++) {
      const p = polar(cx, cy, R * (1.25 + rand() * 0.4), rand() * TAU);
      const s = w * 0.025;
      g.fillStyle(0x5aa848).fillRect(p.x - s, p.y - s, s * 2, s * 2);
      g.lineStyle(ink * 0.4, INK).strokeRect(p.x - s, p.y - s, s * 2, s * 2);
    }
    return;
  }
  if (phase === 'helpers') {
    // Hatches open all round his edge (helpers come out of them), two at x ±0.22, y 0.72
    for (let k = 0; k < 6; k++) {
      const a = Math.PI * (0.15 + (k * 0.7) / 5);
      const p = polar(cx, cy, R * 1.02, a);
      g.fillStyle(INK).fillRoundedRect(p.x - w * 0.03, p.y - w * 0.02, w * 0.06, w * 0.04, 4);
      g.lineStyle(ink * 0.5, LIT).strokeRoundedRect(p.x - w * 0.03, p.y - w * 0.02, w * 0.06, w * 0.04, 4);
    }
    for (const s of [-1, 1]) limb(g, [v(cx + s * R * 0.8, cy), v(cx + s * w * 0.36, cy + h * 0.04), v(cx + s * w * 0.4, cy - h * 0.06)], armW, ink);
    // A big magnet on his front: it pulls you in
    g.lineStyle(w * 0.05 + ink * 2, INK);
    arc(g, cx, h * 0.84, w * 0.08, Math.PI, TAU);
    g.lineStyle(w * 0.05, 0xd04a4a);
    arc(g, cx, h * 0.84, w * 0.08, Math.PI, TAU);
    g.fillStyle(0xe8e8f0).fillRect(cx - w * 0.105, h * 0.84, w * 0.05, h * 0.03).fillRect(cx + w * 0.055, h * 0.84, w * 0.05, h * 0.03);
    return;
  }
  // 'loud': his VERY loud speaker, raised up on a pole, blasting rings of sound
  for (const s of [-1, 1]) limb(g, [v(cx + s * R * 0.8, cy), v(cx + s * w * 0.3, cy + h * 0.05), v(cx + s * w * 0.08, h * 0.84)], armW, ink);
  shape(g, [v(cx - w * 0.05, h * 0.82), v(cx + w * 0.05, h * 0.82), v(cx + w * 0.13, h * 0.95), v(cx - w * 0.13, h * 0.95)], VIOLET, ink);
  g.lineStyle(ink * 0.8, 0xffffff, 0.8);
  for (const r of [0.17, 0.23]) arc(g, cx, h * 0.84, w * r, Math.PI * 0.25, Math.PI * 0.75);
}

/** KZZT: static stripes across him and a spring poking out. Silly, not scary. */
function drawGlitch(g: G, w: number, h: number, ink: number, cx: number, cy: number, R: number): void {
  const rand = seeded('null-glitch');
  for (let i = 0; i < 7; i++) {
    const y = cy - R + rand() * R * 2;
    const x = cx - R * 1.1 + rand() * R * 0.4;
    g.fillStyle(i % 2 ? 0xffffff : 0x8fd0ff, 0.35).fillRect(x, y, R * (1.2 + rand() * 0.8), h * 0.008);
  }
  // A spring boinging out of his side
  const pts: Point[] = [];
  for (let k = 0; k <= 12; k++) pts.push(v(cx + R * 0.9 + k * w * 0.008, cy - R * 0.4 + Math.sin(k * 1.6) * w * 0.02));
  g.lineStyle(ink * 0.7, 0xd8d8e8).strokePoints(pts, false);
  // Little sparks (gold diamonds, never round)
  for (const [dx, dy] of [[-1.15, -0.2], [1.1, 0.5], [-0.6, 1.05]]) {
    const x = cx + dx * R;
    const y = cy + dy * R;
    shape(g, [v(x, y - w * 0.025), v(x + w * 0.012, y), v(x, y + w * 0.025), v(x - w * 0.012, y)], GOLD, ink * 0.3);
  }
}
