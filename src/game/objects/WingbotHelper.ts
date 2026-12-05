/**
 * A WINGBOT flying next to your ship.
 *
 * It follows the ship with a little delay (so it looks like it's flying,
 * not glued on) and shoots by itself. It has its own battery, so it never
 * uses the Power Core's energy.
 */
import Phaser from 'phaser';
import type { Wingbot } from '../../data/types';
import { addArt } from '../art';
import type { Point } from '../../systems/motion';
import type { BulletPool } from './Bullet';

const OFFSET_X = 62; // how far out to the side
const OFFSET_Y = 18; // a little behind the ship
const FOLLOW = 12; // how snappily it keeps up

export class WingbotHelper {
  readonly sprite: Phaser.GameObjects.Image;
  ammo: number;
  private cooldown: number;
  private bob = Math.random() * 6;

  constructor(
    scene: Phaser.Scene,
    readonly data: Wingbot,
    private side: -1 | 1,
    start: Point,
  ) {
    this.sprite = addArt(scene, start.x + side * OFFSET_X, start.y + OFFSET_Y, data.sprite).setDepth(30);
    this.ammo = data.behavior.kind === 'launcher' ? data.behavior.ammo : Infinity;
    this.cooldown = 0.3 + (side === 1 ? 0.12 : 0); // so left and right don't fire at the exact same moment
  }

  /** `targets` are the robots on screen (rockets need something to aim at). */
  update(dt: number, ship: Point, shots: BulletPool, rockets: BulletPool, targets: Point[]): void {
    this.bob += dt;
    const want = { x: ship.x + this.side * OFFSET_X, y: ship.y + OFFSET_Y + Math.sin(this.bob * 3) * 4 };
    const k = Math.min(1, dt * FOLLOW);
    this.sprite.x += (want.x - this.sprite.x) * k;
    this.sprite.y += (want.y - this.sprite.y) * k;

    this.cooldown -= dt;
    if (this.cooldown > 0) return;
    const b = this.data.behavior;
    if (b.kind === 'drone') {
      this.cooldown = 1 / b.fireRate;
      shots.fire(this.sprite.x, this.sprite.y - 20, 0, -b.shotSpeed, { damage: b.damage });
    } else if (this.ammo > 0 && targets.some((t) => t.y > 0 && t.y < ship.y)) {
      this.cooldown = b.fireEvery;
      this.ammo--;
      rockets.fire(this.sprite.x, this.sprite.y - 16, this.side * 120, -b.shotSpeed, { damage: b.damage, homing: b.turn });
    } else {
      this.cooldown = 0.2; // nothing to shoot at yet: check again soon
    }
  }

  hide(): void {
    this.sprite.setVisible(false);
  }

  /** Back next to the ship (after a co-op reboot). */
  show(ship: Point): void {
    this.sprite.setPosition(ship.x + this.side * OFFSET_X, ship.y + OFFSET_Y).setVisible(true);
  }
}
