/**
 * THE SPARK SHIELD, as you see it: a crackly bubble of static around a boss
 * (Static Prime's last phase). Little lightning zig-zags run round its edge
 * and change shape a few times a second, so it fizzes.
 *
 * Bullets bounce off it. Only a Spark Burst breaks it (see src/systems/sparkShield.ts),
 * and then it pops in a ring of sparkles.
 */
import Phaser from 'phaser';
import { PALETTE } from '../../data/palette';

/** The shield's colors: pale static violet, with white sparks. */
const SHIELD_COLOR = 0xc9b8ff;
const SPARK_COLOR = 0xffffff;

/** How often the zig-zags change shape (seconds). */
const FIZZ_EVERY = 0.08;

export class SparkShield {
  private g: Phaser.GameObjects.Graphics;
  private fizzIn = 0;
  private t = 0;

  constructor(
    private scene: Phaser.Scene,
    private radius: number,
    depth: number,
  ) {
    this.g = scene.add.graphics().setDepth(depth);
  }

  /** Moves the bubble onto the boss and makes it fizz. */
  update(x: number, y: number, dt: number): void {
    this.t += dt;
    this.g.setPosition(x, y);
    this.fizzIn -= dt;
    if (this.fizzIn > 0) return;
    this.fizzIn = FIZZ_EVERY;
    this.draw();
  }

  private draw(): void {
    const g = this.g;
    const r = this.radius * (1 + Math.sin(this.t * 5) * 0.02); // breathes a little
    g.clear();
    // The bubble: a see-through fill and a soft double edge
    g.fillStyle(SHIELD_COLOR, 0.12).fillCircle(0, 0, r);
    g.lineStyle(10, SHIELD_COLOR, 0.25).strokeCircle(0, 0, r);
    g.lineStyle(3, SHIELD_COLOR, 0.8).strokeCircle(0, 0, r);
    // Lightning zig-zags running round the edge, a new shape every fizz
    g.lineStyle(3, SPARK_COLOR, 0.9);
    for (let k = 0; k < 6; k++) {
      const start = Math.random() * Math.PI * 2;
      const points: Phaser.Math.Vector2[] = [];
      for (let i = 0; i <= 5; i++) {
        const a = start + i * 0.09;
        const wiggle = r + (i % 2 === 0 ? -9 : 9);
        points.push(new Phaser.Math.Vector2(Math.cos(a) * wiggle, Math.sin(a) * wiggle));
      }
      g.strokePoints(points, false);
    }
    // A few specks of static inside
    g.fillStyle(SPARK_COLOR, 0.5);
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * r * 0.95;
      g.fillRect(Math.cos(a) * d, Math.sin(a) * d, 4, 2);
    }
  }

  /** A Spark Burst broke it: a ring of gold sparkles flies out, and the bubble is gone. */
  pop(): void {
    const { x, y } = this.g;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const bit = this.scene.add.star(x + Math.cos(a) * this.radius, y + Math.sin(a) * this.radius, 4, 4, 12, PALETTE.supernovaGold).setDepth(this.g.depth);
      this.scene.tweens.add({
        targets: bit,
        x: x + Math.cos(a) * this.radius * 1.6,
        y: y + Math.sin(a) * this.radius * 1.6,
        alpha: 0,
        duration: 600,
        onComplete: () => bit.destroy(),
      });
    }
    this.destroy();
  }

  destroy(): void {
    this.g.destroy();
  }
}
