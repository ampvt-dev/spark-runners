/**
 * FAR RIFT ROBOTS: the glitchy robots that listened to the crackly signal too
 * long, drawn by code.
 *
 * Every robot faces DOWN the screen (toward the player) and has the purple
 * ring eye, so kids can always tell what to shoot. Lots of old TVs and
 * aerials: spooky-silly, never scary.
 */
import { type G, INK, darken, lighten, seeded, v } from '../../../../game/drawKit';
import {
  CRYSTAL_LIGHT,
  GOLD,
  GUN,
  LIT,
  RIFT,
  RIFT_WHITE,
  SNOW,
  TAU,
  arc,
  glitchStripes,
  limb,
  litCircle,
  polar,
  ringEye,
  shape,
  tvSet,
} from './kit';

/** Little hover jets: two glowing blue-violet puffs (at the top, behind a robot flying down). */
function jets(g: G, cx: number, y: number, apart: number, size: number, ink: number): void {
  for (const s of [-1, 1]) {
    g.fillStyle(RIFT, 0.35).fillEllipse(cx + s * apart, y - size * 0.6, size * 1.1, size * 1.6);
    g.fillStyle(GUN).fillRect(cx + s * apart - size / 2, y - size / 2, size, size);
    g.lineStyle(ink * 0.7, INK).strokeRect(cx + s * apart - size / 2, y - size / 2, size, size);
  }
}

/** Blip: a little robot with an old TV for a head, one bent antenna, a ring eye through soft static. */
export function drawBlip(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const cx = w / 2;
  jets(g, cx, h * 0.18, w * 0.18, w * 0.1, ink);
  // One bent antenna (the other one fell off)
  limb(g, [v(cx + w * 0.08, h * 0.3), v(cx + w * 0.2, h * 0.12), v(cx + w * 0.3, h * 0.14)], w * 0.025, ink * 0.6, LIT);
  g.fillStyle(LIT).fillCircle(cx + w * 0.3, h * 0.14, w * 0.04);
  const screen = tvSet(g, cx, h * 0.56, w * 0.7, h * 0.56, ink, rand, GUN);
  ringEye(g, screen.x + screen.w / 2, screen.y + screen.h / 2, Math.min(screen.w, screen.h) * 0.3);
}

/** Scrambler: jumbled pixel blocks that never quite line up, a ring eye in the middle. */
export function drawScrambler(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const cx = w / 2;
  const s = w * 0.17;
  // A rough arrowhead of blocks pointing down, each row slid a little sideways
  const rows = [
    [-1, 0, 1],
    [-2, -1, 0, 1, 2],
    [-1, 0, 1],
    [0],
  ];
  rows.forEach((cols, r) => {
    const slide = r === 1 ? 0 : (rand() - 0.5) * s * 0.6; // a bad signal: rows slip sideways
    for (const c of cols) {
      const x = cx + c * s - s / 2 + slide;
      const y = h * 0.16 + r * s;
      const color = (c + r) % 2 ? GUN : darken(GUN, 12);
      g.fillStyle(color).fillRect(x, y, s, s);
      g.fillStyle(LIT, 0.7).fillRect(x, y, s, s * 0.3);
      g.lineStyle(ink * 0.8, INK).strokeRect(x, y, s, s);
    }
  });
  // A couple of loose glitch pixels
  g.fillStyle(CRYSTAL_LIGHT, 0.8).fillRect(cx - s * 2.6, h * 0.2, s * 0.4, s * 0.4).fillRect(cx + s * 2.3, h * 0.5, s * 0.4, s * 0.4);
  ringEye(g, cx, h * 0.16 + s * 1.5, s * 0.55);
}

/** Rabbit Ears: a squat tank on treads. Body only; the aerial turret is drawn on top by the game. */
export function drawRabbitEars(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // Two treads
  for (const s of [-1, 1]) {
    const x = cx + s * w * 0.3 - w * 0.09;
    g.fillStyle(darken(GUN, 25)).fillRoundedRect(x, h * 0.14, w * 0.18, h * 0.72, w * 0.05);
    g.lineStyle(ink, INK).strokeRoundedRect(x, h * 0.14, w * 0.18, h * 0.72, w * 0.05);
    g.lineStyle(ink * 0.5, INK, 0.7);
    for (let k = 1; k < 9; k++) g.lineBetween(x, h * (0.14 + k * 0.08), x + w * 0.18, h * (0.14 + k * 0.08));
  }
  // The body, like the base of an old TV aerial (plain in the middle for the turret)
  const body = [v(cx - w * 0.24, h * 0.22), v(cx + w * 0.24, h * 0.22), v(cx + w * 0.28, h * 0.74), v(cx, h * 0.84), v(cx - w * 0.28, h * 0.74)];
  shape(g, body, GUN, 0);
  g.fillStyle(LIT, 0.8).fillPoints([body[0], body[1], v(cx + w * 0.25, h * 0.36), v(cx - w * 0.25, h * 0.36)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // Little blinking lights along the front
  for (const s of [-1, 0, 1]) g.fillStyle(s ? RIFT : RIFT_WHITE).fillCircle(cx + s * w * 0.1, h * 0.76, w * 0.025);
}

/** Rabbit Ears turret: a round dome, two long antennas in a V, a short barrel pointing down. */
export function drawRabbitEarsTurret(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  // The barrel (pointing down, the way the game aims it)
  g.fillStyle(darken(GUN, 15)).fillRect(cx - w * 0.05, cy, w * 0.1, h * 0.42);
  g.lineStyle(ink, INK).strokeRect(cx - w * 0.05, cy, w * 0.1, h * 0.42);
  g.fillStyle(RIFT).fillRect(cx - w * 0.05, cy + h * 0.36, w * 0.1, h * 0.06);
  // The two rabbit ears, in a V toward the back
  for (const s of [-1, 1]) {
    limb(g, [v(cx + s * w * 0.06, cy - h * 0.1), v(cx + s * w * 0.36, cy - h * 0.44)], w * 0.03, ink * 0.6, LIT);
    g.fillStyle(LIT).fillCircle(cx + s * w * 0.36, cy - h * 0.44, w * 0.04);
    g.lineStyle(ink * 0.5, INK).strokeCircle(cx + s * w * 0.36, cy - h * 0.44, w * 0.04);
  }
  litCircle(g, cx, cy, w * 0.24, ink);
  ringEye(g, cx, cy, w * 0.1);
}

/** Echo Bot: a round satellite-dish robot with a ring eye in the middle and three emitters on the rim. */
export function drawEcho(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  const cy = h / 2;
  // Sound rings echoing out
  g.lineStyle(ink * 0.6, RIFT, 0.45);
  arc(g, cx, cy, w * 0.46, 0.3, 1.3);
  arc(g, cx, cy, w * 0.46, 2.4, 3.4);
  arc(g, cx, cy, w * 0.46, 4.5, 5.5);
  // The dish: a wide disc with rings like a satellite dish
  litCircle(g, cx, cy, w * 0.38, ink, LIT);
  g.lineStyle(ink * 0.5, darken(LIT, 25));
  arc(g, cx, cy, w * 0.29, 0, TAU);
  arc(g, cx, cy, w * 0.21, 0, TAU);
  // Three emitters on the rim (the shots come from them)
  for (let k = 0; k < 3; k++) {
    const p = polar(cx, cy, w * 0.38, Math.PI / 2 + (k * TAU) / 3);
    g.fillStyle(GUN).fillCircle(p.x, p.y, w * 0.07);
    g.lineStyle(ink * 0.8, INK).strokeCircle(p.x, p.y, w * 0.07);
    g.fillStyle(CRYSTAL_LIGHT).fillCircle(p.x, p.y, w * 0.03);
  }
  ringEye(g, cx, cy, w * 0.12);
}

/** Big Hum: a chunky old TV on hover jets, screen full of fuzzy static with a ring eye peeking through. */
export function drawHum(g: G, w: number, h: number, ink: number, _color: number, key: string): void {
  const rand = seeded(key);
  const cx = w / 2;
  jets(g, cx, h * 0.14, w * 0.26, w * 0.1, ink);
  // A little antenna on top
  limb(g, [v(cx - w * 0.1, h * 0.24), v(cx - w * 0.2, h * 0.06)], w * 0.02, ink * 0.6, LIT);
  g.fillStyle(LIT).fillCircle(cx - w * 0.2, h * 0.06, w * 0.03);
  const screen = tvSet(g, cx, h * 0.56, w * 0.86, h * 0.64, ink, rand);
  glitchStripes(g, screen.x, screen.y, screen.w, screen.h, rand, 4, 0.35);
  ringEye(g, screen.x + screen.w / 2, screen.y + screen.h * 0.55, Math.min(screen.w, screen.h) * 0.24);
  // Two shot holes under the screen, for its wide fans
  for (const s of [-1, 1]) {
    g.fillStyle(INK).fillCircle(cx + s * w * 0.24, h * 0.86, w * 0.04);
    g.lineStyle(ink * 0.4, SNOW, 0.8).strokeCircle(cx + s * w * 0.24, h * 0.86, w * 0.04);
  }
}

/** Spark Plug: a small, rounder, friendlier robot hugging a big glowing gold spark plug. Never shoots. */
export function drawSparkPlug(g: G, w: number, h: number, ink: number): void {
  const cx = w / 2;
  // The spark plug's glow
  g.fillStyle(GOLD, 0.25).fillCircle(cx, h * 0.55, w * 0.44);
  // The robot's round body, with a round, less grumpy ring eye
  litCircle(g, cx, h * 0.32, w * 0.24, ink);
  ringEye(g, cx, h * 0.28, w * 0.08);
  // The spark plug, held in front: a white ceramic top, a gold nut, a metal tip
  g.fillStyle(0xf4f0e6).fillRoundedRect(cx - w * 0.08, h * 0.42, w * 0.16, h * 0.2, w * 0.05);
  g.lineStyle(ink * 0.8, INK).strokeRoundedRect(cx - w * 0.08, h * 0.42, w * 0.16, h * 0.2, w * 0.05);
  const nut = [v(cx - w * 0.14, h * 0.62), v(cx + w * 0.14, h * 0.62), v(cx + w * 0.12, h * 0.71), v(cx - w * 0.12, h * 0.71)];
  shape(g, nut, GOLD, ink * 0.8);
  g.fillStyle(lighten(GOLD, 10)).fillRect(cx - w * 0.05, h * 0.71, w * 0.1, h * 0.1);
  g.lineStyle(ink * 0.7, INK).strokeRect(cx - w * 0.05, h * 0.71, w * 0.1, h * 0.1);
  // The spark at the tip: a little cross of gold light
  g.lineStyle(ink * 0.8, GOLD).lineBetween(cx, h * 0.83, cx, h * 0.96).lineBetween(cx - w * 0.07, h * 0.895, cx + w * 0.07, h * 0.895);
  g.fillStyle(0xffffff).fillRect(cx - w * 0.02, h * 0.875, w * 0.04, w * 0.04);
  // Two little arms hugging it
  for (const s of [-1, 1]) limb(g, [v(cx + s * w * 0.22, h * 0.4), v(cx + s * w * 0.18, h * 0.54), v(cx + s * w * 0.1, h * 0.54)], w * 0.04, ink * 0.6, GUN);
}
