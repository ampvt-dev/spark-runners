/**
 * HUD PANELS: the metal around the playfield.
 *
 *  - The cockpit dashboard along the bottom (the designer's 'ui-cockpit'
 *    picture if it exists, otherwise drawn by code).
 *  - On a phone: the band above the field that holds the top strip, and the
 *    "drag pad" between the field and the gauges (see src/systems/hudLayout.ts).
 *
 * These are only pictures. The gauges, buttons and words on top of them are
 * made by src/ui/Hud.ts. Nothing here is new art: it's all drawn in code
 * (or the cockpit picture the iPad already uses), so phones need no extra memory.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt, artScale, hasRealArt } from '../game/art';
import { DASH_H, type LevelLayout } from '../systems/hudLayout';
import { addText } from './widgets';

export const HUD_COLORS = {
  ink: PALETTE.outline,
  metal: 0x2e2640,
  metalLight: 0x4a3f63,
  recess: 0x1b1527,
  amber: PALETTE.heroEnamel,
  screen: 0x0e2a2e,
  screenEdge: PALETTE.canopy,
};
const C = HUD_COLORS;
/** Panels reach a little past the screen's edges, so a camera shake never shows a gap. */
const SHAKE_ROOM = 40;

/** What the dashboard needs to know to draw its sockets and button housings. */
export interface DashParts {
  wings: [string | null, string | null];
  hasTail: boolean;
  sparkPos: { x: number; y: number };
  tailPos: { x: number; y: number };
}

/** The whole dashboard: the body from dashTop to the bottom of the screen, and its recesses. */
export function drawDashboard(scene: Phaser.Scene, layout: LevelLayout, parts: DashParts): void {
  const g = scene.add.graphics().setDepth(100);
  const top = layout.dashTop;
  const d = layout.blockTop; // the gauges, weapon screen and buttons start here
  const bottom = layout.viewBottom + SHAKE_ROOM;

  if (hasRealArt('ui-cockpit')) {
    // The designer's dashboard, with plain metal above it (phones) and below it (home bar)
    g.fillStyle(C.metal, 1).fillRect(0, d + DASH_H, GAME_W, bottom - (d + DASH_H));
    if (layout.pad) drawPadPanel(scene, layout, true);
    const art = addArt(scene, GAME_W / 2, d, 'ui-cockpit').setOrigin(0.5, 0).setDepth(100);
    art.setScale(artScale(scene, 'ui-cockpit'));
    return;
  }

  // A soft shadow on the ground just above the dashboard
  g.fillStyle(0x000000, 0.25).fillRect(0, top + 8, GAME_W, 12);

  // The console body: flat sides, a raised screen housing in the middle
  const V = (x: number, y: number) => new Phaser.Math.Vector2(x, y);
  const body = [V(0, top + 18), V(244, top + 18), V(266, top - 6), V(502, top - 6), V(524, top + 18), V(GAME_W, top + 18), V(GAME_W, bottom), V(0, bottom)];
  g.fillStyle(C.metal, 1).fillPoints(body, true);
  g.lineStyle(6, C.metalLight, 1).strokePoints(body.slice(0, 6), false);
  g.lineStyle(3, C.amber, 1).strokePoints(body.slice(0, 6), false);

  // Rivets along the top
  for (let x = 18; x < GAME_W; x += 38) {
    if (x > 250 && x < 518) continue;
    g.fillStyle(C.metalLight, 1).fillCircle(x, top + 28, 3.5);
    g.fillStyle(C.ink, 1).fillCircle(x + 1, top + 29, 1.5);
  }
  if (layout.pad) drawPadPanel(scene, layout, false);

  // Left recess for the gauges
  g.fillStyle(C.recess, 1).fillRoundedRect(14, d + 34, 228, 112, 12);
  g.lineStyle(2, C.metalLight, 1).strokeRoundedRect(14, d + 34, 228, 112, 12);

  // The weapon screen: dark glass with faint scan lines
  g.fillStyle(C.screen, 1).fillRoundedRect(272, d + 6, 224, 146, 14);
  g.fillStyle(0xffffff, 0.04);
  for (let y = d + 10; y < d + 148; y += 4) g.fillRect(276, y, 216, 1);
  g.lineStyle(3, C.screenEdge, 1).strokeRoundedRect(272, d + 6, 224, 146, 14);
  g.lineStyle(1, C.screenEdge, 0.4).lineBetween(284, d + 70, 484, d + 70);

  // Wingbot sockets on the screen
  parts.wings.forEach((name, i) => {
    const x = GAME_W / 2 + (i === 0 ? -62 : 62);
    g.lineStyle(3, C.amber, 1).strokeCircle(x, d + 122, 11);
    if (name) g.fillStyle(C.amber, 1).fillCircle(x, d + 122, 7);
  });

  // Right side: round housings for the two buttons
  const { sparkPos, tailPos } = parts;
  g.fillStyle(C.recess, 1).fillCircle(sparkPos.x, sparkPos.y, 62);
  g.lineStyle(2, C.metalLight, 1).strokeCircle(sparkPos.x, sparkPos.y, 62);
  if (parts.hasTail) {
    g.fillStyle(C.recess, 1).fillCircle(tailPos.x, tailPos.y, 42);
    g.lineStyle(2, C.metalLight, 1).strokeCircle(tailPos.x, tailPos.y, 42);
  } else {
    // No Tail Gun yet: a little air vent instead
    for (let i = 0; i < 5; i++) g.fillStyle(C.recess, 1).fillRoundedRect(tailPos.x - 30, d + 54 + i * 12, 60, 6, 3);
  }
}

/**
 * Phones only: the drag pad, a dark glass panel between the field and the
 * gauges. Drag here to fly and your finger never hides the ship. The droid's
 * tips pop up here too, instead of over the robots.
 */
function drawPadPanel(scene: Phaser.Scene, layout: LevelLayout, withBody: boolean): void {
  const pad = layout.pad!;
  const g = scene.add.graphics().setDepth(100);
  if (withBody) {
    // (With the designer's cockpit picture, the metal above it is drawn here)
    g.fillStyle(C.metal, 1).fillRect(0, pad.top, GAME_W, pad.bottom - pad.top + 4);
    g.lineStyle(6, C.metalLight, 1).lineBetween(0, pad.top, GAME_W, pad.top);
    g.lineStyle(3, C.amber, 1).lineBetween(0, pad.top, GAME_W, pad.top);
  }
  const x = 24;
  const y = pad.top + 34;
  const w = GAME_W - 48;
  const h = pad.bottom - pad.top - 40;
  g.fillStyle(C.recess, 1).fillRoundedRect(x, y, w, h, 18);
  // A faint grid, like a touch pad
  g.lineStyle(1, C.metalLight, 0.35);
  for (let gx = x + 48; gx < x + w; gx += 48) g.lineBetween(gx, y + 6, gx, y + h - 6);
  for (let gy = y + 48; gy < y + h; gy += 48) g.lineBetween(x + 6, gy, x + w - 6, gy);
  g.lineStyle(2, C.metalLight, 1).strokeRoundedRect(x, y, w, h, 18);
  addText(scene, GAME_W / 2, y + h / 2, 'Drag here to fly', 26, '#4A3F63').setDepth(100).setStroke('#1B1527', 0);
}

/**
 * Phones only: the band above the field that holds the progress bar, scrap
 * and pause. It's solid, so robots waiting above the field stay hidden,
 * just like on the iPad.
 */
export function drawTopBand(scene: Phaser.Scene, layout: LevelLayout): void {
  if (!layout.tall) return;
  const g = scene.add.graphics().setDepth(99);
  const top = layout.viewTop - SHAKE_ROOM;
  g.fillStyle(C.metal, 1).fillRect(0, top, GAME_W, -top);
  g.fillStyle(0x000000, 0.25).fillRect(0, 0, GAME_W, 10); // a shadow on the field
  g.lineStyle(6, C.metalLight, 1).lineBetween(0, -3, GAME_W, -3);
  g.lineStyle(3, C.amber, 1).lineBetween(0, -3, GAME_W, -3);
}
