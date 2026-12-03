/**
 * PAUSE: shown on top of the level when you tap pause, or automatically
 * when the iPad switches to another app.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { addText, panel, textButton } from '../ui/widgets';
import type { LevelScene } from './LevelScene';

export class PauseScene extends Phaser.Scene {
  constructor() {
    super('Pause');
  }

  create(): void {
    setupCamera(this);
    const cx = GAME_W / 2;
    const cy = GAME_H / 2;
    const level = this.scene.get('Level') as LevelScene;

    // Dim the game behind, and swallow taps so they don't reach the level
    this.add.rectangle(cx, cy, GAME_W, GAME_H, 0x000000, 0.55).setInteractive();
    panel(this, cx, cy, 500, 560);
    addText(this, cx, cy - 210, 'Paused', 60);
    addText(this, cx, cy - 140, 'Catching our breath. Good idea!', 26, '#E8DCCB');

    textButton(this, cx, cy - 30, 'Resume', () => this.resumeLevel());
    textButton(this, cx, cy + 90, 'Start over', () => this.scene.start('Level', { levelId: level.levelId }));
    textButton(this, cx, cy + 210, 'Title screen', () => {
      level.bankAndQuit(); // keep the scrap you've collected
      this.scene.stop('Level');
      this.scene.start('Title');
    });

    this.input.keyboard?.on('keydown-P', () => this.resumeLevel());
    this.input.keyboard?.on('keydown-ESC', () => this.resumeLevel());
  }

  private resumeLevel(): void {
    this.scene.resume('Level');
    this.scene.stop();
  }
}
