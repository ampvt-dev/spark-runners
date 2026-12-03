/**
 * BULLETS and the BULLET POOL
 *
 * Shooters fire lots of bullets. Making and deleting thousands of objects
 * would make the game stutter, so we keep a "pool": bullets that leave the
 * screen are switched off and reused for the next shot.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../../config/display';
import { artScale, tex } from '../art';

export class Bullet extends Phaser.GameObjects.Image {
  vx = 0;
  vy = 0;
  radius = 4;
  damage = 1;

  /** Moves the bullet. Switches it off once it leaves the screen. */
  step(dt: number): void {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    const margin = 40;
    if (this.y < -margin || this.y > GAME_H + margin || this.x < -margin || this.x > GAME_W + margin) {
      this.kill();
    }
  }

  kill(): void {
    this.setActive(false).setVisible(false);
  }
}

export class BulletPool {
  readonly group: Phaser.GameObjects.Group;

  constructor(
    private scene: Phaser.Scene,
    private textureKey: string,
    private radius: number,
    maxSize: number,
    depth: number,
  ) {
    this.group = scene.add.group({ classType: Bullet, maxSize, runChildUpdate: false });
    this.group.setDepth(depth);
  }

  /** Fires one bullet. Returns null if every bullet is already in use. */
  fire(x: number, y: number, vx: number, vy: number, damage = 1): Bullet | null {
    const b = this.group.get(x, y, tex(this.scene, this.textureKey)) as Bullet | null;
    if (!b) return null;
    b.setActive(true).setVisible(true).setScale(artScale(this.scene, this.textureKey));
    b.setPosition(x, y);
    b.vx = vx;
    b.vy = vy;
    b.damage = damage;
    b.radius = this.radius;
    // Point long bullets the way they're flying (0 rad = up the screen)
    b.setRotation(Math.atan2(vx, -vy));
    return b;
  }

  /** Every bullet that's currently flying. */
  live(): Bullet[] {
    return this.group.getMatching('active', true) as Bullet[];
  }

  step(dt: number): void {
    for (const b of this.live()) b.step(dt);
  }

  clear(): void {
    for (const b of this.live()) b.kill();
  }
}
