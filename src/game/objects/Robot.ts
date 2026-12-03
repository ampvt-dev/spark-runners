/**
 * A ROBOT ENEMY
 *
 * Flies down the screen (with a little sway), shoots at the player now and
 * then, and bursts into scrap when its armor runs out.
 */
import Phaser from 'phaser';
import type { Enemy } from '../../data/types';
import { GAME_H } from '../../config/display';
import { artScale, tex } from '../art';
import { aimAt, type Point } from '../../systems/motion';
import type { BulletPool } from './Bullet';

export class Robot extends Phaser.GameObjects.Image {
  kind!: Enemy;
  armor = 0;
  private startX = 0;
  private age = 0;
  private fireIn = 0;
  private flash = 0;
  shadow!: Phaser.GameObjects.Image;

  /** Sets up a pooled robot as a fresh `kind` at (x, y). */
  spawn(kind: Enemy, x: number, y: number): this {
    this.kind = kind;
    this.armor = kind.armor;
    this.startX = x;
    this.age = Math.random() * 10; // so a line of robots doesn't sway in perfect sync
    this.fireIn = Phaser.Math.FloatBetween(...kind.attack.every) * 0.6;
    this.flash = 0;
    this.setTexture(tex(this.scene, kind.sprite)).setScale(artScale(this.scene, kind.sprite));
    this.setPosition(x, y).setActive(true).setVisible(true).clearTint();
    if (!this.shadow) {
      this.shadow = this.scene.add.image(x, y, this.texture.key).setTintFill(0x000000).setAlpha(0.22).setDepth(9);
    }
    this.shadow.setTexture(this.texture.key).setScale(this.scaleX * 0.9).setVisible(true);
    return this;
  }

  /** Moves the robot and maybe fires. Returns false once it has left the screen. */
  step(dt: number, player: Point, enemyBullets: BulletPool, bulletSpeedScale = 1): boolean {
    this.age += dt;
    this.y += this.kind.speed * dt;
    this.x = this.startX + Math.sin(this.age * 2) * this.kind.wobble;
    this.shadow.setPosition(this.x + 18, this.y + 24);

    if (this.flash > 0) {
      this.flash -= dt;
      if (this.flash <= 0) this.clearTint();
    }

    // Shoot only while well on screen and above the player
    const { attack } = this.kind;
    this.fireIn -= dt;
    if (attack.kind === 'aimed' && this.fireIn <= 0) {
      this.fireIn = Phaser.Math.FloatBetween(...attack.every);
      if (this.y > 40 && this.y < player.y - 160) {
        const v = aimAt(this, player, attack.bulletSpeed * bulletSpeedScale);
        enemyBullets.fire(this.x, this.y + 24, v.x, v.y);
      }
    }
    return this.y < GAME_H + 80;
  }

  /** Takes damage. Returns true if this hit destroyed it. */
  hit(damage: number): boolean {
    this.armor -= damage;
    this.flash = 0.06;
    this.setTintFill(0xffffff);
    return this.armor <= 0;
  }

  remove(): void {
    this.setActive(false).setVisible(false);
    this.shadow?.setVisible(false);
  }
}
