/**
 * TITLE SCREEN: "Tap to start".
 *
 * That first tap also switches sound on (iPads only allow sound after a tap),
 * then goes to the Pilots screen ("Who's flying?").
 *
 * Grown-ups: hold the logo for 3 seconds to open the Parent area.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupCamera } from '../config/display';
import { PALETTE, toHex } from '../data/palette';
import { addArt, displaySize, hasRealArt, loadBigArt, tex } from '../game/art';
import { ScrollingLayer } from '../game/ScrollingLayer';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { musicToggle } from '../ui/musicToggle';
import { addText, Button, textButton } from '../ui/widgets';
import { applyUpdate, isInstalled, updateReady } from '../pwa';

export class TitleScene extends Phaser.Scene {
  private ground?: ScrollingLayer;

  constructor() {
    super('Title');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, [hasRealArt('bg-title') ? 'bg-title' : 'bg-rustfall-far']);
  }

  create(): void {
    setupCamera(this);
    music.duck(false);
    music.play(this, 'title');

    // Background: the title picture once it exists, otherwise scrolling Rustfall ground
    this.ground = undefined;
    if (hasRealArt('bg-title')) {
      addArt(this, GAME_W / 2, GAME_H / 2, 'bg-title');
    } else {
      this.ground = new ScrollingLayer(this, tex(this, 'bg-rustfall-far'), displaySize('bg-rustfall-far')[0]);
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

    this.holdLogoForParents();

    const tap = addText(this, GAME_W / 2, 790, 'Tap to start!', 48);
    this.tweens.add({ targets: tap, alpha: 0.35, duration: 700, yoyo: true, repeat: -1 });

    musicToggle(this, GAME_W - 120, 50);
    new Button(this, 120, 50, 'Settings', () => this.scene.start('Settings'), { width: 190, height: 56, size: 22, style: 'quiet' });
    const extras = [isInstalled() && 'installed', GRAPHICS.quality === 'fast' && 'fast graphics', GRAPHICS.fps === 30 && '30 fps'].filter(Boolean);
    addText(this, GAME_W / 2, GAME_H - 40, ['Co-op test build', `v${__APP_VERSION__}`, ...extras].join(' · '), 20, '#E8DCCB');
    addText(this, GAME_W / 2, GAME_H - 70, 'Grown-ups: hold the logo for 3 seconds', 18, '#B9AECB');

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

  /**
   * Holding the logo for 3 seconds opens the Parent area. A bar fills up so grown-ups
   * can see it's working. A quick tap on the logo just starts the game, like anywhere else.
   */
  private holdLogoForParents(): void {
    const HOLD_MS = 3000;
    const zone = this.add.zone(GAME_W / 2, 240, 520, 280).setInteractive();
    const barBack = this.add.rectangle(GAME_W / 2, 395, 300, 12, 0x000000, 0.5).setVisible(false);
    const bar = this.add.rectangle(GAME_W / 2 - 150, 395, 0, 12, 0xffd277).setOrigin(0, 0.5).setVisible(false);
    let heldSince: number | null = null;
    let timer: Phaser.Time.TimerEvent | undefined;

    const stop = () => {
      heldSince = null;
      timer?.remove();
      this.tweens.killTweensOf(bar);
      barBack.setVisible(false);
      bar.setVisible(false).setSize(0, 12);
    };
    zone.on('pointerdown', () => {
      heldSince = this.time.now;
      barBack.setVisible(true);
      bar.setVisible(true).setSize(0, 12);
      this.tweens.add({ targets: bar, width: 300, duration: HOLD_MS });
      timer = this.time.delayedCall(HOLD_MS, () => {
        stop();
        playSound(this, 'sfx-ui-tap');
        this.scene.start('Parents');
      });
    });
    zone.on('pointerup', () => {
      const quickTap = heldSince !== null && this.time.now - heldSince < 500;
      stop();
      if (quickTap) {
        playSound(this, 'sfx-ui-tap');
        this.scene.start('Pilots');
      }
    });
    zone.on('pointerout', stop);
  }

  update(_time: number, delta: number): void {
    this.ground?.scroll((delta / 1000) * 30);
  }
}
