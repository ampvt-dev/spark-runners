/**
 * SETTINGS: graphics and frame rate, for iPads that struggle.
 *
 *   Graphics:   Pretty  or  Fast
 *   Frame rate: Smooth (60)  or  Steady (30)
 *
 * The choices are saved on this iPad (see src/systems/graphics.ts).
 * The screen size can't change while the game runs, so saving a change
 * restarts the game. Opened from the title screen.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupCamera } from '../config/display';
import { GRAPHICS_KEY, type FrameRate, type GraphicsSettings, type Quality } from '../systems/graphics';
import { addText, box, Button } from '../ui/widgets';
import { loadBigArt } from '../game/art';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

const QUALITY_INFO: Record<Quality, string> = {
  pretty: 'Sharp pictures, weather and light effects.',
  fast: 'Simpler pictures, no extras. Best for older iPads.',
};
const FPS_INFO: Record<FrameRate, string> = {
  60: '60 frames a second. Super smooth.',
  30: '30 frames a second. Half the work for the iPad.',
};

export class SettingsScene extends Phaser.Scene {
  private choice!: GraphicsSettings;

  constructor() {
    super('Settings');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(): void {
    setupCamera(this);
    this.choice = { ...GRAPHICS };
    this.draw();
  }

  /** Draws the whole screen again (simplest way to show a new choice). */
  private draw(): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    drawMenuBackground(this, false);
    this.add.rectangle(cx, GAME_H / 2, GAME_W, GAME_H, 0x0c0912, 0.45);
    addText(this, cx, 100, 'Settings', 56, '#FFD277');

    // Graphics
    box(this, cx, 330, 680, 250);
    addText(this, cx, 240, 'Graphics', 34);
    this.pick(cx - 150, 320, 'Pretty', this.choice.quality === 'pretty', () => (this.choice.quality = 'pretty'));
    this.pick(cx + 150, 320, 'Fast', this.choice.quality === 'fast', () => (this.choice.quality = 'fast'));
    addText(this, cx, 410, QUALITY_INFO[this.choice.quality], 22, '#B9AECB');

    // Frame rate
    box(this, cx, 610, 680, 250);
    addText(this, cx, 520, 'Frame rate', 34);
    this.pick(cx - 150, 600, 'Smooth (60)', this.choice.fps === 60, () => (this.choice.fps = 60));
    this.pick(cx + 150, 600, 'Steady (30)', this.choice.fps === 30, () => (this.choice.fps = 30));
    addText(this, cx, 690, FPS_INFO[this.choice.fps], 22, '#B9AECB');

    addText(this, cx, 790, 'Game freezing or stuttering?\nPick Fast and Steady.', 26, '#8FF3FF').setLineSpacing(6);

    // Done: if something changed, save it and restart the game
    const changed = this.choice.quality !== GRAPHICS.quality || this.choice.fps !== GRAPHICS.fps;
    new Button(this, cx, 920, changed ? 'Save and restart' : 'Done', () => (changed ? this.saveAndRestart() : this.scene.start('Title')), {
      width: 400,
      height: 90,
      size: 32,
      style: changed ? 'go' : 'normal',
    });
  }

  /** One of the two choices in a row: green when it's picked. */
  private pick(x: number, y: number, label: string, picked: boolean, choose: () => void): void {
    new Button(this, x, y, label, () => {
      choose();
      this.draw();
    }, { width: 270, height: 90, size: 30, style: picked ? 'go' : 'quiet' });
  }

  private saveAndRestart(): void {
    try {
      window.localStorage.setItem(GRAPHICS_KEY, JSON.stringify(this.choice));
    } catch {
      // Storage blocked: the change only lasts until the game is closed
    }
    this.children.removeAll(true);
    addText(this, GAME_W / 2, GAME_H / 2, 'Restarting...', 48);
    this.time.delayedCall(150, () => window.location.reload());
  }
}
