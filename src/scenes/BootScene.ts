/**
 * BOOT: the very first scene. Starts the loader.
 * (Later it will also load the save file.)
 */
import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create(): void {
    this.scene.start('Preload');
  }
}
