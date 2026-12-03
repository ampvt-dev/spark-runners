/**
 * THE PLAYER'S SHIP
 *
 * Flies toward a target point (set by your finger), fires automatically,
 * and flashes when hit. Armor, shield and energy arrive in M2–M3.
 */
import Phaser from 'phaser';
import type { Hull, WeaponStats } from '../../data/types';
import { addArt } from '../art';
import { stepToward, shotVelocity, type Point } from '../../systems/motion';
import type { BulletPool } from './Bullet';
import { playSound } from '../audio';

export class Player {
  readonly sprite: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image;
  private flame: Phaser.GameObjects.Image;
  private fireCooldown = 0;
  private hurtTimer = 0;
  target: Point;

  constructor(
    private scene: Phaser.Scene,
    x: number,
    y: number,
    readonly hull: Hull,
    private weapon: WeaponStats,
    private bullets: BulletPool,
  ) {
    // Drop shadow: the same picture, dark and see-through, offset down-right
    this.shadow = addArt(scene, x, y, hull.sprite).setTintFill(0x000000).setAlpha(0.28).setDepth(28);
    this.flame = addArt(scene, x, y, 'fx-thruster').setDepth(29);
    this.sprite = addArt(scene, x, y, hull.sprite).setDepth(30);
    this.target = { x, y };
  }

  get x(): number {
    return this.sprite.x;
  }
  get y(): number {
    return this.sprite.y;
  }

  update(dt: number): void {
    // Fly toward the target, no faster than the hull's top speed
    const next = stepToward(this.sprite, this.target, this.hull.speed, dt);
    this.sprite.setPosition(next.x, next.y);
    this.shadow.setPosition(next.x + 14, next.y + 20);

    // Thruster flicker
    const s = this.flame.scaleX;
    const t = this.hull.thruster;
    this.flame.setPosition(next.x + t.x, next.y + t.y).setScale(s, s * (0.75 + Math.random() * 0.5));

    // Hit flash
    if (this.hurtTimer > 0) {
      this.hurtTimer -= dt;
      this.sprite.setAlpha(Math.floor(this.hurtTimer * 20) % 2 ? 0.35 : 1);
      if (this.hurtTimer <= 0) this.sprite.setAlpha(1);
    }

    // Auto-fire
    this.fireCooldown -= dt;
    if (this.fireCooldown <= 0) {
      this.fireCooldown += 1 / this.weapon.fireRate;
      this.fire();
    }
  }

  private fire(): void {
    for (const shot of this.weapon.shots) {
      const v = shotVelocity(shot.angle, shot.speed);
      const m = this.hull.muzzle;
      this.bullets.fire(this.x + m.x + shot.offsetX, this.y + m.y, v.x, v.y, this.weapon.damage);
    }
    playSound(this.scene, 'sfx-shot');
  }

  /** Called when a robot bullet hits us. */
  hurt(): void {
    if (this.hurtTimer > 0) return; // a short moment of safety after each hit
    this.hurtTimer = 0.6;
    this.scene.cameras.main.shake(120, 0.004);
    playSound(this.scene, 'sfx-armor-hit');
  }

  get isFlashing(): boolean {
    return this.hurtTimer > 0;
  }
}
