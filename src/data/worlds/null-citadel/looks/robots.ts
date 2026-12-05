/**
 * NULL CITADEL ROBOTS: Emperor Null's office robots, drawn by code.
 *
 * Every robot faces DOWN the screen (toward the player) and has Null's violet
 * ring eye, so kids can always tell what to shoot. They're office things
 * that came to life: a duster bot, a stapler, a filing cabinet, a gear,
 * a cardboard box and an alarm clock. Silly, never scary.
 */
import { type G, INK, darken, lighten, v } from '../../../../game/drawKit';
import { BRASS, BRASS_DARK, GOLD, GUN, LIT, PAPER, STEEL, TAU, VIOLET, cog, limb, litBox, litCircle, polar, ringEye, shape } from './kit';

/** Tidy-Bot: a little round cleaning bot with a feather-duster tail and a bow tie. */
export function drawTidy(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // The feather duster trailing behind (up the screen)
  limb(g, [v(cx, h * 0.42), v(cx, h * 0.2)], w * 0.05, ink * 0.6, 0x8a5a32);
  for (let k = 0; k < 7; k++) {
    const p = polar(cx, h * 0.16, w * 0.1, Math.PI + (k / 6) * Math.PI);
    g.fillStyle(k % 2 ? 0xf0e2a8 : 0xffffff).fillEllipse(p.x, p.y, w * 0.12, h * 0.08);
  }
  // The round body, lit from the top left
  litCircle(g, cx, h * 0.56, w * 0.27, ink);
  ringEye(g, cx, h * 0.56, w * 0.11);
  // A neat violet bow tie at the front
  shape(g, [v(cx, h * 0.82), v(cx - w * 0.12, h * 0.76), v(cx - w * 0.12, h * 0.9)], VIOLET, ink * 0.6);
  shape(g, [v(cx, h * 0.82), v(cx + w * 0.12, h * 0.76), v(cx + w * 0.12, h * 0.9)], VIOLET, ink * 0.6);
  g.fillStyle(GOLD).fillCircle(cx, h * 0.83, w * 0.03);
}

/** Stapler: a flying office stapler, lid open like a beak, two jet nozzles at the back. */
export function drawStapler(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Jet nozzles at the back (top), with speed streaks
  for (const s of [-1, 1]) {
    g.fillStyle(darken(GUN, 20)).fillRect(cx + s * w * 0.12 - w * 0.05, h * 0.06, w * 0.1, h * 0.12);
    g.lineStyle(ink * 0.6, INK).strokeRect(cx + s * w * 0.12 - w * 0.05, h * 0.06, w * 0.1, h * 0.12);
    g.lineStyle(ink * 0.5, 0xffffff, 0.5).lineBetween(cx + s * w * 0.12, h * 0.02, cx + s * w * 0.12, h * 0.05);
  }
  // The base plate (dark), then the lid on top, pointing down at you
  shape(g, [v(cx - w * 0.2, h * 0.16), v(cx + w * 0.2, h * 0.16), v(cx + w * 0.17, h * 0.92), v(cx - w * 0.17, h * 0.92)], darken(GUN, 25), ink);
  const lid = [v(cx - w * 0.17, h * 0.18), v(cx + w * 0.17, h * 0.18), v(cx + w * 0.13, h * 0.8), v(cx, h * 0.86), v(cx - w * 0.13, h * 0.8)];
  shape(g, lid, VIOLET, 0);
  g.fillStyle(LIT, 0.7).fillPoints([lid[0], v(cx, h * 0.18), v(cx - w * 0.04, h * 0.6), lid[4]], true);
  g.lineStyle(ink, INK).strokePoints(lid, true);
  // A staple poking out of its mouth
  g.lineStyle(ink * 0.8, 0xd8d8e8).strokePoints([v(cx - w * 0.06, h * 0.9), v(cx - w * 0.06, h * 0.96), v(cx + w * 0.06, h * 0.96), v(cx + w * 0.06, h * 0.9)], false);
  ringEye(g, cx, h * 0.42, w * 0.08);
}

/** Cabinet Tank: a grey filing cabinet on tank treads. The turret sits on the plain middle drawer. */
export function drawCabinetTank(g: G, w: number, h: number, ink: number): void {
  // Treads
  for (const x of [0.08, 0.74]) {
    g.fillStyle(0x2b2530).fillRoundedRect(w * x, h * 0.1, w * 0.18, h * 0.8, w * 0.04);
    g.fillStyle(0x4a4252);
    for (let y = h * 0.13; y < h * 0.86; y += h * 0.06) g.fillRect(w * x + 4, y, w * 0.18 - 8, h * 0.025);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x, h * 0.1, w * 0.18, h * 0.8, w * 0.04);
  }
  // The cabinet body, with three drawers
  litBox(g, w * 0.22, h * 0.08, w * 0.56, h * 0.84, STEEL, ink, w * 0.04);
  for (let i = 0; i < 3; i++) {
    const y = h * (0.14 + i * 0.26);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.27, y, w * 0.46, h * 0.22);
    if (i === 1) continue; // the middle drawer stays plain: the turret goes there
    g.fillStyle(PAPER).fillRect(w * 0.43, y + h * 0.03, w * 0.14, h * 0.04); // a label tab
    g.fillStyle(darken(STEEL, 30)).fillRoundedRect(w * 0.41, y + h * 0.12, w * 0.18, h * 0.04, 3); // a handle
  }
  ringEye(g, w / 2, h * 0.8, w * 0.06);
}

/** Cabinet Tank's turret: a round desk-lamp dome with a short triple barrel (pointing down). */
export function drawCabinetTurret(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.36, 0.465, 0.57]) {
    g.fillStyle(darken(GUN, 15)).fillRect(w * x, h * 0.5, w * 0.07, h * 0.42);
    g.lineStyle(ink, INK).strokeRect(w * x, h * 0.5, w * 0.07, h * 0.42);
  }
  litCircle(g, w / 2, h / 2, w * 0.3, ink, VIOLET);
  g.fillStyle(lighten(GOLD, 20)).fillCircle(w / 2, h / 2, w * 0.1); // the lamp's bulb, warm and yellow
  g.lineStyle(ink * 0.6, INK).strokeCircle(w / 2, h / 2, w * 0.1);
}

/** Cog Spinner: a big brass gear with a ring eye in its hub and three little gun barrels. Round: the game spins it. */
export function drawCogSpinner(g: G, w: number, h: number, ink: number): void {
  const c = w / 2;
  // Three gun barrels, evenly spaced round the edge
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * TAU + Math.PI / 2;
    const p0 = polar(c, c, w * 0.3, a);
    const p1 = polar(c, c, w * 0.46, a);
    limb(g, [p0, p1], w * 0.06, ink * 0.6, darken(GUN, 10));
  }
  cog(g, c, c, w * 0.36, 12, ink, BRASS);
  litCircle(g, c, c, w * 0.16, ink * 0.8);
  ringEye(g, c, c, w * 0.1);
}

/** Belt Crawler: a cardboard-box robot on tiny treads, a ring eye peeking out of the flaps. */
export function drawCrawler(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  for (const x of [0.14, 0.72]) {
    g.fillStyle(0x2b2530).fillRoundedRect(w * x, h * 0.2, w * 0.14, h * 0.62, w * 0.04);
    g.lineStyle(ink * 0.7, INK).strokeRoundedRect(w * x, h * 0.2, w * 0.14, h * 0.62, w * 0.04);
  }
  litBox(g, w * 0.24, h * 0.18, w * 0.52, h * 0.66, 0xc8955a, ink, 4);
  g.fillStyle(0xe8d0a0).fillRect(cx - w * 0.05, h * 0.18, w * 0.1, h * 0.3); // tape
  // The front flaps are open a crack, and its eye peeks out
  g.fillStyle(darken(0xc8955a, 35)).fillRect(w * 0.3, h * 0.6, w * 0.4, h * 0.14);
  ringEye(g, cx, h * 0.67, w * 0.08);
  g.fillStyle(PAPER).fillRect(w * 0.3, h * 0.26, w * 0.12, h * 0.1); // its label
}

/** Alarm Clock: a big wind-up clock robot, two bells on top, a ring eye where the hands meet. */
export function drawAlarm(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h * 0.56;
  const R = w * 0.32;
  // Two bells on top (the back) and the striker between them
  for (const s of [-1, 1]) {
    g.fillStyle(BRASS_DARK).fillCircle(cx + s * R * 0.62, cy - R * 0.95, R * 0.36);
    g.fillStyle(BRASS).fillCircle(cx + s * R * 0.62, cy - R * 0.95, R * 0.28);
    g.lineStyle(ink, INK).strokeCircle(cx + s * R * 0.62, cy - R * 0.95, R * 0.36);
  }
  limb(g, [v(cx, cy - R * 0.8), v(cx, cy - R * 1.25)], w * 0.04, ink * 0.6, BRASS_DARK);
  // Little feet at the front
  for (const s of [-1, 1]) shape(g, [v(cx + s * R * 0.5, cy + R * 0.8), v(cx + s * R * 0.8, cy + R * 1.18), v(cx + s * R * 0.35, cy + R * 1.12)], BRASS_DARK, ink * 0.7);
  // The case and the face
  litCircle(g, cx, cy, R, ink, GUN);
  g.fillStyle(PAPER).fillCircle(cx, cy, R * 0.8);
  g.lineStyle(ink * 0.7, INK).strokeCircle(cx, cy, R * 0.8);
  // Twelve hour marks, perfectly spaced
  g.lineStyle(ink * 0.6, INK);
  for (let k = 0; k < 12; k++) {
    const p0 = polar(cx, cy, R * 0.66, (k / 12) * TAU);
    const p1 = polar(cx, cy, R * (k % 3 === 0 ? 0.5 : 0.58), (k / 12) * TAU);
    g.lineBetween(p0.x, p0.y, p1.x, p1.y);
  }
  // The hands, and the ring eye where they meet
  g.lineStyle(ink, INK).lineBetween(cx, cy, cx + R * 0.36, cy - R * 0.3).lineBetween(cx, cy, cx - R * 0.08, cy + R * 0.5);
  ringEye(g, cx, cy, R * 0.22);
}
