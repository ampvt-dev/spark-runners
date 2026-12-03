/**
 * UI WIDGETS: text, round touch buttons and text buttons.
 *
 * Kid-friendly rules: big text (at least 20 points), big buttons
 * (at least 64 points), and every tap makes a sound.
 */
import Phaser from 'phaser';
import { FONT, RENDER_SCALE } from '../config/display';
import { PALETTE, toHex } from '../data/palette';
import { addArt, displaySize, tex, artScale } from '../game/art';
import { playSound } from '../game/audio';

/** Big, bold, outlined text, centered on (x, y). */
export function addText(
  scene: Phaser.Scene,
  x: number,
  y: number,
  text: string,
  size = 32,
  color = '#FFFFFF',
): Phaser.GameObjects.Text {
  return scene.add
    .text(x, y, text, {
      fontFamily: FONT,
      fontSize: `${size}px`,
      fontStyle: 'bold',
      color,
      stroke: toHex(PALETTE.outline),
      strokeThickness: Math.max(4, Math.round(size / 6)),
      align: 'center',
      resolution: RENDER_SCALE,
    })
    .setOrigin(0.5);
}

/** A round touch button with a symbol on it (pause, Spark Burst...). */
export function roundButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  glyphKey: string,
  onPress: () => void,
): Phaser.GameObjects.Container {
  const base = addArt(scene, 0, 0, 'ui-round-button');
  const glyph = addArt(scene, 0, 0, glyphKey);
  const size = displaySize('ui-round-button')[0];
  const button = scene.add.container(x, y, [base, glyph]).setSize(size, size).setDepth(100);
  // The touch area is a little bigger than the picture, so it's easy to hit.
  button.setInteractive(new Phaser.Geom.Circle(size / 2, size / 2, size / 2 + 12), Phaser.Geom.Circle.Contains);

  const press = () => {
    base.setTexture(tex(scene, 'ui-round-button-pressed')).setScale(artScale(scene, 'ui-round-button-pressed'));
    button.setScale(0.93);
    playSound(scene, 'sfx-ui-tap');
  };
  const release = () => {
    base.setTexture(tex(scene, 'ui-round-button')).setScale(artScale(scene, 'ui-round-button'));
    button.setScale(1);
  };
  button.on('pointerdown', press);
  button.on('pointerout', release);
  button.on('pointerup', () => {
    release();
    onPress();
  });
  return button;
}

/** A wide button with a label, made from the stretchable 'ui-button' picture. */
export function textButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: string,
  onPress: () => void,
  width = 380,
  height = 100,
): Phaser.GameObjects.Container {
  const inset = 40; // matches nineSlice in src/data/assets.ts
  // Drawn at 2× and scaled down by half, so the borders stay crisp.
  const bg = scene.add
    .nineslice(0, 0, tex(scene, 'ui-button'), undefined, width * 2, height * 2, inset, inset, inset, inset)
    .setScale(0.5);
  const text = addText(scene, 0, -2, label, 36);
  const button = scene.add.container(x, y, [bg, text]).setSize(width, height).setDepth(200);
  button.setInteractive(new Phaser.Geom.Rectangle(0, 0, width, height), Phaser.Geom.Rectangle.Contains);
  button.on('pointerdown', () => {
    button.setScale(0.95);
    playSound(scene, 'sfx-ui-tap');
  });
  button.on('pointerout', () => button.setScale(1));
  button.on('pointerup', () => {
    button.setScale(1);
    onPress();
  });
  return button;
}

/** A stretchable panel (window background), centered on (x, y). */
export function panel(scene: Phaser.Scene, x: number, y: number, width: number, height: number): Phaser.GameObjects.NineSlice {
  const inset = 48; // matches nineSlice in src/data/assets.ts
  return scene.add
    .nineslice(x, y, tex(scene, 'ui-panel'), undefined, width * 2, height * 2, inset, inset, inset, inset)
    .setScale(0.5);
}
