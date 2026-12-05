/**
 * The background behind menu screens: a slowly scrolling ground (Rustfall's,
 * unless another one is asked for), darkened so the buttons stand out.
 * Uses the designer's Hangar picture when `hangar` is true and it exists.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config/display';
import { addArt, displaySize, hasRealArt, tex } from '../game/art';
import { ScrollingLayer } from '../game/ScrollingLayer';

/** The big pictures drawMenuBackground() shows: load these in the screen's preload(). */
export function menuBackgroundArt(hangar = false, groundKey = 'bg-rustfall-far'): string[] {
  if (hangar) return hasRealArt('bg-hangar') ? ['bg-hangar'] : []; // otherwise the workshop is drawn by code
  return [groundKey];
}

export function drawMenuBackground(scene: Phaser.Scene, hangar = false, groundKey = 'bg-rustfall-far'): void {
  if (hangar && hasRealArt('bg-hangar')) {
    addArt(scene, GAME_W / 2, GAME_H / 2, 'bg-hangar');
    return;
  }
  if (hangar) {
    drawWorkshop(scene);
    return;
  }
  const ground = new ScrollingLayer(scene, tex(scene, groundKey), displaySize(groundKey)[0]);
  scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x140f1c, 0.55);
  const scroll = (_t: number, delta: number) => ground.scroll((delta / 1000) * 20);
  scene.events.on(Phaser.Scenes.Events.UPDATE, scroll);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.UPDATE, scroll));
}

/** A cozy junkyard workshop, drawn by code until the designer's Hangar picture arrives. */
function drawWorkshop(scene: Phaser.Scene): void {
  const g = scene.add.graphics();
  g.fillStyle(0x251d31, 1).fillRect(0, 0, GAME_W, GAME_H);
  // Pegboard wall: rows of little holes
  g.fillStyle(0x1a1424, 1);
  for (let y = 120; y < 520; y += 28) for (let x = 14 + ((y / 28) % 2) * 14; x < GAME_W; x += 28) g.fillCircle(x, y, 3);
  // Hanging tools (simple silhouettes)
  g.fillStyle(0x3a2f4a, 1);
  g.fillRoundedRect(40, 150, 14, 120, 6).fillCircle(47, 150, 22);
  g.fillRoundedRect(GAME_W - 70, 170, 12, 110, 5).fillRect(GAME_W - 88, 160, 48, 20);
  g.fillRoundedRect(90, 200, 10, 90, 5).fillTriangle(80, 200, 110, 200, 95, 175);
  // Workbench floor
  g.fillStyle(0x3b2a2a, 1).fillRect(0, 470, GAME_W, GAME_H - 470);
  g.fillStyle(0x4a3434, 1);
  for (let x = -40; x < GAME_W; x += 80) g.fillRect(x, 470, 6, GAME_H - 470);
  g.fillStyle(0x000000, 0.25).fillRect(0, 470, GAME_W, 14);
  // A warm lamp glow over the ship
  g.fillStyle(0xffd277, 0.06).fillCircle(GAME_W / 2, 300, 260);
  g.fillStyle(0xffd277, 0.05).fillCircle(GAME_W / 2, 300, 180);
}
