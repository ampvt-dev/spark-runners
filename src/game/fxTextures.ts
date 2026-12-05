/**
 * FX TEXTURES: soft glows, specks and light beams, drawn once by code and
 * shared by everything that needs them (the ship, the weather, the lights).
 */
import Phaser from 'phaser';

/** A soft round glow (px-glow), white so it can be tinted any color. */
export function makeGlowTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-glow')) return;
  const size = 128;
  const g = scene.make.graphics({}, false);
  for (let r = size / 2; r > 0; r -= 2) {
    g.fillStyle(0xffffff, 0.04 + (1 - r / (size / 2)) * 0.06).fillCircle(size / 2, size / 2, r);
  }
  g.generateTexture('px-glow', size, size);
  g.destroy();
}

/** Tiny dots (px-dust), rain streaks (px-streak) and embers (px-ember) for weather. */
export function makeSpeckTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-dust')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xffffff, 1).fillCircle(4, 4, 4);
  g.generateTexture('px-dust', 8, 8);
  g.clear().fillStyle(0xffffff, 1).fillRoundedRect(0, 0, 3, 26, 1.5);
  g.generateTexture('px-streak', 3, 26);
  g.clear().fillStyle(0xffffff, 0.35).fillCircle(6, 6, 6).fillStyle(0xffffff, 1).fillCircle(6, 6, 3);
  g.generateTexture('px-ember', 12, 12);
  g.destroy();
}

/** A long beam of light (px-beam): bright down the middle, fading out to both sides. */
export function makeBeamTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-beam')) return;
  const w = 64;
  const g = scene.make.graphics({}, false);
  for (let x = 0; x < w; x++) {
    const fromMiddle = Math.abs(x - w / 2) / (w / 2);
    g.fillStyle(0xffffff, (1 - fromMiddle) ** 2).fillRect(x, 0, 1, 8);
  }
  g.generateTexture('px-beam', w, 8);
  g.destroy();
}

/** A glow that is bright at the left edge and fades away to the right (px-edge-glow). */
export function makeEdgeGlowTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-edge-glow')) return;
  const w = 128;
  const g = scene.make.graphics({}, false);
  for (let x = 0; x < w; x++) g.fillStyle(0xffffff, (1 - x / w) ** 2).fillRect(x, 0, 1, 8);
  g.generateTexture('px-edge-glow', w, 8);
  g.destroy();
}

/** A little see-through bubble (px-bubble): a thin ring with a shiny spot, for underwater levels. */
export function makeBubbleTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-bubble')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xffffff, 0.12).fillCircle(8, 8, 7);
  g.lineStyle(1.5, 0xffffff, 0.9).strokeCircle(8, 8, 6.5);
  g.fillStyle(0xffffff, 1).fillCircle(5.5, 5.5, 1.8);
  g.generateTexture('px-bubble', 16, 16);
  g.destroy();
}
