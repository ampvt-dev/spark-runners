/**
 * PRELOAD: loads every art and sound file that exists, with a progress bar.
 * Missing files are fine: they become placeholder shapes later.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { PALETTE } from '../data/palette';
import { queueAssetLoads } from '../game/art';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('Preload');
  }

  preload(): void {
    setupCamera(this);
    const width = 400;
    this.add.rectangle(GAME_W / 2, GAME_H / 2, width + 8, 28).setStrokeStyle(3, PALETTE.heroEnamel);
    const bar = this.add.rectangle(GAME_W / 2 - width / 2, GAME_H / 2, 0, 20, PALETTE.heroEnamel).setOrigin(0, 0.5);
    this.load.on('progress', (p: number) => (bar.width = width * p));
    queueAssetLoads(this);
  }

  create(): void {
    this.scene.start('Title');
  }
}
