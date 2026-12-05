/**
 * UI WIDGETS: text, round touch buttons and text buttons.
 *
 * Kid-friendly rules: big text (at least 20 points), big buttons
 * (at least 64 points), and every tap makes a sound.
 *
 * On a phone everything is drawn at about half size, so small text grows
 * to stay readable and buttons get a bigger (invisible) touch area. iPads
 * are unchanged. The sizes come from src/systems/screenLayout.ts.
 */
import Phaser from 'phaser';
import { FONT, GAME_W, RENDER_SCALE, currentMenuLayout, currentView } from '../config/display';
import { readableTextSize, tapSize } from '../systems/screenLayout';
import { PALETTE, toHex } from '../data/palette';
import { addArt, artScale, displaySize, hasRealArt, tex } from '../game/art';
import { playSound } from '../game/audio';

/** Big, bold, outlined text, centered on (x, y). Small text grows on a phone, so it stays readable. */
export function addText(
  scene: Phaser.Scene,
  x: number,
  y: number,
  text: string,
  size = 32,
  color = '#FFFFFF',
): Phaser.GameObjects.Text {
  const shown = readableTextSize(size, currentView());
  return scene.add
    .text(x, y, text, {
      fontFamily: FONT,
      fontSize: `${shown}px`,
      fontStyle: 'bold',
      color,
      stroke: toHex(PALETTE.outline),
      strokeThickness: Math.max(4, Math.round(shown / 6)),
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
  const slice = (key: string) => scene.add.nineslice(0, 0, tex(scene, key), undefined, width * 2, height * 2, inset, inset, inset, inset).setScale(0.5);
  const bg = slice('ui-button');
  // The pressed-in picture, shown while a finger is down (only once the designer's art is here)
  const pressed = hasRealArt('ui-button-pressed') ? slice('ui-button-pressed').setVisible(false) : null;
  const text = addText(scene, 0, -2, label, 36);
  const button = scene.add.container(x, y, pressed ? [bg, pressed, text] : [bg, text]).setSize(width, height).setDepth(200);
  button.setInteractive(new Phaser.Geom.Rectangle(0, 0, width, height), Phaser.Geom.Rectangle.Contains);
  const press = (down: boolean) => {
    button.setScale(down ? 0.95 : 1);
    pressed?.setVisible(down);
    bg.setVisible(!down || !pressed);
  };
  button.on('pointerdown', () => {
    press(true);
    playSound(scene, 'sfx-ui-tap');
  });
  button.on('pointerout', () => press(false));
  button.on('pointerup', () => {
    press(false);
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

// --- Code-drawn buttons with colors and an on/off state --------------------------------

export type ButtonStyle = 'normal' | 'go' | 'quiet' | 'danger' | 'locked'
  | 'gold'; // Supernova's star-gold (the galaxy map's Supernova switch)

const BUTTON_COLORS: Record<ButtonStyle, { fill: number; edge: number; text: string }> = {
  normal: { fill: 0x3a2f52, edge: PALETTE.heroEnamel, text: '#FFFFFF' },
  go: { fill: 0x2f8a4e, edge: 0x9be27a, text: '#FFFFFF' },
  quiet: { fill: 0x2a2238, edge: 0x5a4e72, text: '#B9AECB' },
  danger: { fill: 0x8a3340, edge: PALETTE.heroPatch, text: '#FFFFFF' },
  locked: { fill: 0x2a2238, edge: 0x4a4058, text: '#7D7290' },
  gold: { fill: 0x5a4210, edge: PALETTE.supernovaGold, text: '#FFF3B0' },
};

export interface ButtonOptions {
  width?: number;
  height?: number;
  size?: number; // text size
  style?: ButtonStyle;
  depth?: number;
}

/**
 * A rounded button drawn by code, so it can change color: green for "go",
 * red for selling, grey when you can't tap it yet.
 */
export class Button {
  readonly container: Phaser.GameObjects.Container;
  private bg: Phaser.GameObjects.Graphics;
  private text: Phaser.GameObjects.Text;
  private style: ButtonStyle;
  private readonly w: number;
  private readonly h: number;
  enabled = true;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    label: string,
    private onPress: () => void,
    opts: ButtonOptions = {},
  ) {
    this.w = opts.width ?? 300;
    this.h = opts.height ?? 80;
    this.style = opts.style ?? 'normal';
    this.bg = scene.add.graphics();
    this.text = addText(scene, 0, -1, label, opts.size ?? 30);
    this.container = scene.add.container(x, y, [this.bg, this.text]).setSize(this.w, this.h).setDepth(opts.depth ?? 200);
    this.container.setInteractive(touchArea(this.w, this.h), Phaser.Geom.Rectangle.Contains);
    this.container.on('pointerdown', () => {
      if (!this.enabled) {
        playSound(scene, 'sfx-ui-error');
        return;
      }
      this.container.setScale(0.95);
      playSound(scene, 'sfx-ui-tap');
    });
    this.container.on('pointerout', () => this.container.setScale(1));
    this.container.on('pointerup', () => {
      this.container.setScale(1);
      if (this.enabled) this.onPress();
    });
    this.draw();
  }

  private draw(): void {
    const c = BUTTON_COLORS[this.enabled ? this.style : 'locked'];
    const { w, h } = this;
    const r = Math.min(22, h / 2.4);
    this.bg.clear();
    this.bg.fillStyle(PALETTE.outline, 1).fillRoundedRect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, r + 3);
    this.bg.fillStyle(c.edge, 1).fillRoundedRect(-w / 2, -h / 2, w, h, r);
    this.bg.fillStyle(c.fill, 1).fillRoundedRect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8, r - 3);
    this.bg.fillStyle(0xffffff, 0.08).fillRoundedRect(-w / 2 + 8, -h / 2 + 6, w - 16, h * 0.35, r - 6);
    this.text.setColor(c.text);
  }

  setLabel(label: string): this {
    this.text.setText(label);
    return this;
  }

  setStyle(style: ButtonStyle): this {
    this.style = style;
    this.draw();
    return this;
  }

  setEnabled(on: boolean): this {
    this.enabled = on;
    this.draw();
    return this;
  }

  destroy(): void {
    this.container.destroy();
  }
}

/**
 * The touch area for a w × h button (its top-left corner is 0, 0). On a phone
 * it reaches out past the picture to about 44 points, so fingers don't miss.
 */
export function touchArea(w: number, h: number): Phaser.Geom.Rectangle {
  const view = currentView();
  const tapW = tapSize(w, view);
  const tapH = tapSize(h, view);
  return new Phaser.Geom.Rectangle((w - tapW) / 2, (h - tapH) / 2, tapW, tapH);
}

/**
 * A rectangle over the whole screen (all of a phone's extra height too), for
 * dimming what's behind a window or covering it up. For menu cameras.
 */
export function coverScreen(scene: Phaser.Scene, color: number, alpha = 1): Phaser.GameObjects.Rectangle {
  const m = currentMenuLayout();
  return scene.add.rectangle(GAME_W / 2, (m.top + m.bottom) / 2, GAME_W, m.bottom - m.top, color, alpha);
}

/** A dark rounded box, centered on (x, y). Handy for cards and panels drawn by code. */
export function box(
  scene: Phaser.Scene,
  x: number,
  y: number,
  width: number,
  height: number,
  edge: number = PALETTE.heroEnamel,
  fill = 0x2a2238,
): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics({ x, y });
  g.fillStyle(PALETTE.outline, 1).fillRoundedRect(-width / 2 - 3, -height / 2 - 3, width + 6, height + 6, 20);
  g.fillStyle(edge, 1).fillRoundedRect(-width / 2, -height / 2, width, height, 18);
  g.fillStyle(fill, 1).fillRoundedRect(-width / 2 + 4, -height / 2 + 4, width - 8, height - 8, 15);
  return g;
}

/** Scales an image so its longest side is `size` game units. */
export function fitImage(image: Phaser.GameObjects.Image, size: number): Phaser.GameObjects.Image {
  return image.setScale(size / Math.max(image.width, image.height));
}
