/**
 * NULL CITADEL PROPS: the things along the edges of each level, drawn by code
 * and seen from above. Everything is neat, straight and polished.
 *
 * Props with 'sign' in their name glow (the scenery's `neon` colors), and
 * props with 'cog' in their name turn slowly (the scenery's `cogs`), so
 * those are drawn round, to look right at any angle.
 */
import { type Drawer, type G, INK, darken, lighten, v } from '../../../../game/drawKit';
import { BRASS, BRASS_DARK, GOLD, GUN, PAPER, STEEL, VIOLET, VIOLET_DEEP, cog, litBox, litCircle, shape } from './kit';

/** A filing cabinet: three drawers with handles and label tabs, one drawer open with folders. */
function drawCabinet(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.26, h * 0.12, w * 0.48, h * 0.76, STEEL, ink, w * 0.03);
  for (let i = 0; i < 3; i++) {
    const y = h * (0.2 + i * 0.22);
    g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.31, y, w * 0.38, h * 0.18);
    g.fillStyle(PAPER).fillRect(w * 0.44, y + h * 0.03, w * 0.12, h * 0.04); // the label tab
    g.fillStyle(darken(STEEL, 30)).fillRoundedRect(w * 0.42, y + h * 0.1, w * 0.16, h * 0.04, 3); // the handle
  }
  // The bottom drawer is open a little: neat folders in a row
  const colors = [VIOLET, 0x8fd0ff, GOLD, VIOLET];
  colors.forEach((c, i) => g.fillStyle(c).fillRect(w * (0.33 + i * 0.085), h * 0.86, w * 0.07, h * 0.06));
}

/** A potted plant trimmed into a PERFECT cube (Null tidied it). */
function drawPottedCube(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(0xc06a3a).fillCircle(w / 2, h / 2, w * 0.3); // the pot's rim, seen from above
  g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.3);
  litBox(g, w * 0.3, h * 0.3, w * 0.4, h * 0.4, 0x5aa848, ink, 2);
  g.lineStyle(ink * 0.5, darken(0x5aa848, 25));
  for (let i = 1; i < 4; i++) g.lineBetween(w * 0.3, h * (0.3 + i * 0.1), w * 0.7, h * (0.3 + i * 0.1));
}

/** A tidy sign: a big violet check mark in a box (the game makes it glow). */
function drawSignTidy(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.22, h * 0.22, w * 0.56, h * 0.56, 0x241c38, ink, w * 0.06);
  g.lineStyle(w * 0.07, VIOLET).strokePoints([v(w * 0.33, h * 0.5), v(w * 0.45, h * 0.63), v(w * 0.68, h * 0.36)], false);
  g.lineStyle(w * 0.025, 0xffffff, 0.8).strokePoints([v(w * 0.33, h * 0.5), v(w * 0.45, h * 0.63), v(w * 0.68, h * 0.36)], false);
}

/** A mop bucket on little wheels, the mop standing perfectly straight. */
function drawMopBucket(g: G, w: number, h: number, ink: number): void {
  for (const [x, y] of [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]]) g.fillStyle(INK).fillCircle(w * x, h * y, w * 0.05);
  g.fillStyle(0xf2c230).fillRoundedRect(w * 0.26, h * 0.26, w * 0.48, h * 0.48, w * 0.08);
  g.fillStyle(0x8fd0ff).fillRoundedRect(w * 0.32, h * 0.32, w * 0.36, h * 0.36, w * 0.06); // soapy water
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.26, h * 0.26, w * 0.48, h * 0.48, w * 0.08);
  g.fillStyle(0xf0e2a8).fillCircle(w * 0.5, h * 0.5, w * 0.13); // the mop's head
  g.lineStyle(ink * 0.5, INK).strokeCircle(w * 0.5, h * 0.5, w * 0.13);
  litCircle(g, w * 0.5, h * 0.5, w * 0.05, ink * 0.5, 0x8a5a32); // the handle, seen end-on
}

/** An office water cooler from above: a round blue bottle, and a neat stack of cups. */
function drawWaterCooler(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.28, h * 0.28, w * 0.44, h * 0.44, 0xe8e8f0, ink, w * 0.04);
  g.fillStyle(0x7ac8ff, 0.85).fillCircle(w * 0.5, h * 0.5, w * 0.17);
  g.fillStyle(0xffffff, 0.7).fillCircle(w * 0.45, h * 0.45, w * 0.06);
  g.lineStyle(ink * 0.8, INK).strokeCircle(w * 0.5, h * 0.5, w * 0.17);
  // A tower of cups at the side
  g.fillStyle(0xffffff).fillCircle(w * 0.8, h * 0.7, w * 0.06);
  g.lineStyle(ink * 0.5, INK).strokeCircle(w * 0.8, h * 0.7, w * 0.06).strokeCircle(w * 0.8, h * 0.7, w * 0.035);
}

/** A cardboard box with tape and a label that just says BOX (well, three lines of writing). */
function drawBox(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.24, h * 0.24, w * 0.52, h * 0.52, 0xc8955a, ink, 4);
  g.fillStyle(0xe8d0a0).fillRect(w * 0.45, h * 0.24, w * 0.1, h * 0.52); // the tape
  g.fillStyle(PAPER).fillRect(w * 0.3, h * 0.58, w * 0.13, h * 0.1); // the label
  g.lineStyle(ink * 0.4, INK);
  for (let i = 0; i < 3; i++) g.lineBetween(w * 0.32, h * (0.6 + i * 0.03), w * 0.41, h * (0.6 + i * 0.03));
}

/** A yellow factory robot arm from above, its claw holding a box. */
function drawRobotArm(g: G, w: number, h: number, ink: number): void {
  litCircle(g, w * 0.3, h * 0.7, w * 0.12, ink, darken(0xf2c230, 20)); // the base
  const arm = [v(w * 0.3, h * 0.7), v(w * 0.48, h * 0.42), v(w * 0.68, h * 0.34)];
  g.lineStyle(w * 0.1 + ink * 2, INK).strokePoints(arm, false);
  g.lineStyle(w * 0.1, 0xf2c230).strokePoints(arm, false);
  litCircle(g, w * 0.48, h * 0.42, w * 0.06, ink * 0.6, GUN); // the elbow
  // The claw, holding a small box
  g.fillStyle(0xc8955a).fillRect(w * 0.64, h * 0.18, w * 0.16, h * 0.16);
  g.lineStyle(ink * 0.6, INK).strokeRect(w * 0.64, h * 0.18, w * 0.16, h * 0.16);
  g.lineStyle(w * 0.03, GUN).lineBetween(w * 0.62, h * 0.32, w * 0.62, h * 0.2).lineBetween(w * 0.82, h * 0.32, w * 0.82, h * 0.2);
}

/** A brass cog (the game turns it). */
function drawCog(g: G, w: number, h: number, ink: number): void {
  cog(g, w / 2, h / 2, w * 0.3, 10, ink, BRASS);
}

/** A BIG brass cog with spokes (the game turns it). */
function drawCogBig(g: G, w: number, h: number, ink: number): void {
  cog(g, w / 2, h / 2, w * 0.44, 16, ink, BRASS_DARK, 0, 6);
}

/** An arrow sign made of a violet tube, pointing along the belts (the game makes it glow). */
function drawSignArrow(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.2, h * 0.3, w * 0.6, h * 0.4, 0x241c38, ink, w * 0.05);
  const arrow = [v(w * 0.3, h * 0.5), v(w * 0.66, h * 0.5), v(w * 0.56, h * 0.39), v(w * 0.66, h * 0.5), v(w * 0.56, h * 0.61)];
  g.lineStyle(w * 0.05, VIOLET).strokePoints(arrow, false);
  g.lineStyle(w * 0.018, 0xffffff, 0.8).strokePoints(arrow, false);
}

/** A brass pendulum from above: a long rod and a round weight. */
function drawPendulum(g: G, w: number, h: number, ink: number): void {
  g.lineStyle(w * 0.04 + ink * 2, INK).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.66);
  g.lineStyle(w * 0.04, BRASS_DARK).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.66);
  litCircle(g, w * 0.5, h * 0.7, w * 0.18, ink, BRASS);
  g.lineStyle(ink * 0.5, BRASS_DARK).strokeCircle(w * 0.5, h * 0.7, w * 0.11);
}

/** A big brass bell from above, with its clapper showing. */
function drawBell(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(BRASS_DARK).fillCircle(w / 2, h / 2, w * 0.34);
  g.fillStyle(BRASS).fillCircle(w / 2, h / 2, w * 0.27);
  g.fillStyle(lighten(BRASS, 25)).fillCircle(w * 0.44, h * 0.44, w * 0.1);
  g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.34);
  g.fillStyle(INK).fillCircle(w / 2, h / 2, w * 0.07); // the clapper
}

/** A long violet banner on a pole, with a gold crown stitched on it. */
function drawBanner(g: G, w: number, h: number, ink: number): void {
  g.lineStyle(w * 0.04, INK).lineBetween(w * 0.22, h * 0.14, w * 0.78, h * 0.14);
  g.lineStyle(w * 0.02, GOLD).lineBetween(w * 0.22, h * 0.14, w * 0.78, h * 0.14);
  shape(g, [v(w * 0.3, h * 0.16), v(w * 0.7, h * 0.16), v(w * 0.7, h * 0.86), v(w * 0.5, h * 0.76), v(w * 0.3, h * 0.86)], VIOLET_DEEP, ink);
  g.fillStyle(VIOLET, 0.5).fillRect(w * 0.33, h * 0.18, w * 0.05, h * 0.62);
  // The crown
  shape(g, [v(w * 0.4, h * 0.5), v(w * 0.4, h * 0.38), v(w * 0.45, h * 0.44), v(w * 0.5, h * 0.34), v(w * 0.55, h * 0.44), v(w * 0.6, h * 0.38), v(w * 0.6, h * 0.5)], GOLD, ink * 0.6);
}

/** A little statue of Emperor Null striking a grand pose, pointing at nothing in particular. */
function drawStatue(g: G, w: number, h: number, ink: number): void {
  litBox(g, w * 0.24, h * 0.24, w * 0.52, h * 0.52, lighten(STEEL, 20), ink, w * 0.04); // the plinth
  const stone = 0xd8d4e4;
  // The pointing arm
  g.lineStyle(w * 0.06 + ink * 2, INK).lineBetween(w * 0.5, h * 0.5, w * 0.82, h * 0.28);
  g.lineStyle(w * 0.06, stone).lineBetween(w * 0.5, h * 0.5, w * 0.82, h * 0.28);
  litCircle(g, w * 0.5, h * 0.5, w * 0.16, ink, stone);
  g.lineStyle(ink * 0.8, darken(stone, 30)).strokeCircle(w * 0.5, h * 0.5, w * 0.08); // a stone ring eye
  shape(g, [v(w * 0.4, h * 0.38), v(w * 0.42, h * 0.3), v(w * 0.46, h * 0.35), v(w * 0.5, h * 0.28), v(w * 0.54, h * 0.35), v(w * 0.58, h * 0.3), v(w * 0.6, h * 0.38)], GOLD, ink * 0.6);
}

/** Each prop's drawing, by its name (the asset key is "prop-null-citadel-" plus the name). */
export const NULL_CITADEL_PROPS: Record<string, Drawer> = {
  cabinet: drawCabinet,
  'potted-cube': drawPottedCube,
  'sign-tidy': drawSignTidy,
  'mop-bucket': drawMopBucket,
  'water-cooler': drawWaterCooler,
  box: drawBox,
  'robot-arm': drawRobotArm,
  cog: drawCog,
  'cog-big': drawCogBig,
  'sign-arrow': drawSignArrow,
  pendulum: drawPendulum,
  bell: drawBell,
  banner: drawBanner,
  statue: drawStatue,
};
