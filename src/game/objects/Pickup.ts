/**
 * PICKUPS: scrap, power-ups, shield refills, repairs and Spark shards.
 *
 * They pop out of a robot, drift down with the ground, and fly to your ship
 * once you get close (Cadets have a stronger magnet).
 */
import Phaser from 'phaser';
import { GAME_H } from '../../config/display';
import type { PickupKind } from '../../data/types';
import { artScale, tex } from '../art';
import type { Point } from '../../systems/motion';

const DRIFT = 80; // units per second, falling with the ground
const PULL = 900; // how fast the magnet pulls, units per second

export class Pickup extends Phaser.GameObjects.Image {
  kind: PickupKind = 'scrap';
  value = 0;
  private vx = 0;
  private vy = 0;
  private age = 0;
  private pulled = false;

  /** Moves the pickup. Returns false once it has fallen off the screen. */
  step(dt: number, ship: Point, magnet: number, collectAll: boolean): boolean {
    this.age += dt;
    const dx = ship.x - this.x;
    const dy = ship.y - this.y;
    const dist = Math.hypot(dx, dy) || 1;

    if (collectAll || (this.age > 0.35 && dist < magnet)) this.pulled = true;
    if (this.pulled) {
      const speed = PULL + this.age * 200;
      this.vx = (dx / dist) * speed;
      this.vy = (dy / dist) * speed;
    } else {
      // The pop slows down, then it settles into drifting with the ground
      this.vx *= Math.pow(0.04, dt);
      this.vy = this.vy * Math.pow(0.04, dt) + DRIFT * (1 - Math.pow(0.04, dt));
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.kind === 'scrap' || this.kind === 'scrap-big') this.angle += 90 * dt;
    else this.setScale(this.baseScale * (1 + Math.sin(this.age * 6) * 0.08)); // power-ups pulse
    return this.y < GAME_H + 40;
  }

  private baseScale = 1;

  setup(kind: PickupKind, value: number): this {
    this.kind = kind;
    this.value = value;
    this.age = 0;
    this.pulled = false;
    const a = Math.random() * Math.PI * 2;
    const pop = Phaser.Math.Between(60, 200);
    this.vx = Math.cos(a) * pop;
    this.vy = Math.sin(a) * pop - 40;
    const key = `pickup-${kind}`;
    this.baseScale = artScale(this.scene, key);
    this.setTexture(tex(this.scene, key)).setScale(this.baseScale).setAngle(0).setActive(true).setVisible(true);
    return this;
  }
}

export class PickupPool {
  readonly group: Phaser.GameObjects.Group;

  constructor(private scene: Phaser.Scene) {
    this.group = scene.add.group({ classType: Pickup, maxSize: 120 });
  }

  spawn(kind: PickupKind, x: number, y: number, value = 0): void {
    const p = this.group.get(x, y, tex(this.scene, `pickup-${kind}`)) as Pickup | null;
    p?.setDepth(20).setPosition(x, y).setup(kind, value);
  }

  live(): Pickup[] {
    return this.group.getMatching('active', true) as Pickup[];
  }
}
