/**
 * TITLE SCREEN: "Tap to start".
 *
 * That first tap also switches sound on (iPads only allow sound after a tap),
 * then goes to the Pilots screen ("Who's flying?").
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupCamera } from '../config/display';
import { PALETTE, toHex } from '../data/palette';
import { addArt, displaySize, hasRealArt, tex } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { musicToggle } from '../ui/musicToggle';
import { addText, Button, textButton } from '../ui/widgets';
import { applyUpdate, isInstalled, updateReady } from '../pwa';

export class TitleScene extends Phaser.Scene {
  private ground?: Phaser.GameObjects.TileSprite;

  constructor() {
    super('Title');
  }

  create(): void {
    setupCamera(this);
    music.duck(false);
    music.play(this, 'title');

    // Background: the title picture once it exists, otherwise scrolling Rustfall ground
    if (hasRealArt('bg-title')) {
      addArt(this, GAME_W / 2, GAME_H / 2, 'bg-title');
    } else {
      const key = tex(this, 'bg-rustfall-far');
      const [w] = displaySize('bg-rustfall-far');
      const scale = w / this.textures.get(key).getSourceImage().width;
      this.ground = this.add.tileSprite(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, key).setTileScale(scale);
    }

    // Logo
    if (hasRealArt('ui-logo')) {
      addArt(this, GAME_W / 2, 250, 'ui-logo');
    } else {
      addText(this, GAME_W / 2, 230, 'SPARK\nRUNNERS', 104, toHex(PALETTE.heroEnamel)).setLineSpacing(-12);
    }

    // The hero ship, bobbing gently
    const ship = addArt(this, GAME_W / 2, 560, 'hull-scrapper-1');
    ship.setScale(ship.scale * 2);
    this.tweens.add({ targets: ship, y: 580, duration: 1200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    const tap = addText(this, GAME_W / 2, 790, 'Tap to start!', 48);
    this.tweens.add({ targets: tap, alpha: 0.35, duration: 700, yoyo: true, repeat: -1 });

    musicToggle(this, GAME_W - 120, 50);
    new Button(this, 120, 50, 'Settings', () => this.scene.start('Settings'), { width: 190, height: 56, size: 22, style: 'quiet' });
    const extras = [isInstalled() && 'installed', GRAPHICS.quality === 'fast' && 'fast graphics', GRAPHICS.fps === 30 && '30 fps'].filter(Boolean);
    addText(this, GAME_W / 2, GAME_H - 40, ['M3 test build', `v${__APP_VERSION__}`, ...extras].join(' · '), 20, '#E8DCCB');

    // A newer version is waiting: offer it here, never mid-game
    if (updateReady()) {
      textButton(this, GAME_W / 2, 900, 'Update game', () => applyUpdate(), 380, 90);
    }

    this.input.on('pointerup', (_p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length > 0) return; // tapped a button instead
      playSound(this, 'sfx-ui-tap');
      this.scene.start('Pilots');
    });
    this.input.keyboard?.once('keydown-SPACE', () => this.scene.start('Pilots'));
  }

  update(_time: number, delta: number): void {
    if (this.ground) this.ground.tilePositionY -= (delta / 1000) * 30;
  }
}
