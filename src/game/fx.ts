/**
 * EFFECTS: robots bursting into bolts, nuts and gears.
 *
 * No blood, no fire: just a comic "pop" and flying scrap.
 */
import Phaser from 'phaser';
import { artScale, tex } from './art';

const DEBRIS = ['fx-debris-bolt', 'fx-debris-nut', 'fx-debris-gear', 'fx-debris-plate', 'fx-debris-spring'];

export class Effects {
  private debris: Phaser.GameObjects.Particles.ParticleEmitter[];
  private sparks: Phaser.GameObjects.Particles.ParticleEmitter;
  private pops: Phaser.GameObjects.Group;

  constructor(private scene: Phaser.Scene) {
    this.debris = DEBRIS.map((key) => {
      const s = artScale(scene, key);
      return scene.add
        .particles(0, 0, tex(scene, key), {
          speed: { min: 140, max: 360 },
          angle: { min: 0, max: 360 },
          rotate: { start: 0, end: 540 },
          scale: { start: s, end: s * 0.7 },
          alpha: { start: 1, end: 0 },
          lifespan: { min: 450, max: 750 },
          gravityY: 260,
          emitting: false,
        })
        .setDepth(40);
    });

    const sparkScale = artScale(scene, 'fx-spark');
    this.sparks = scene.add
      .particles(0, 0, tex(scene, 'fx-spark'), {
        speed: { min: 80, max: 220 },
        scale: { start: sparkScale * 1.4, end: 0 },
        lifespan: 260,
        emitting: false,
      })
      .setDepth(41);

    this.pops = scene.add.group({ classType: Phaser.GameObjects.Image, maxSize: 24 });
  }

  /** A robot bursts into scrap. `size` is roughly how big it was on screen. */
  burst(x: number, y: number, size = 64): void {
    const pieces = Math.max(1, Math.round(size / 40));
    for (const emitter of this.debris) emitter.explode(pieces, x, y);
    this.sparks.explode(6, x, y);

    const pop = this.pops.get(x, y, tex(this.scene, 'fx-pop')) as Phaser.GameObjects.Image | null;
    if (!pop) return;
    const s = artScale(this.scene, 'fx-pop') * (size / 80);
    pop.setActive(true).setVisible(true).setDepth(42).setAlpha(1).setScale(s * 0.3).setAngle(Math.random() * 360);
    this.scene.tweens.add({
      targets: pop,
      scale: s * 1.1,
      alpha: 0,
      duration: 260,
      ease: 'Quad.easeOut',
      onComplete: () => pop.setActive(false).setVisible(false),
    });
  }

  /** A little spark where a bullet hits. */
  hitSpark(x: number, y: number): void {
    this.sparks.explode(2, x, y);
  }

  /**
   * A missile goes BOOM: a flash and a ring that grows to the blast's size,
   * so you can see which robots it reached. No fire, no smoke.
   */
  blast(x: number, y: number, radius: number): void {
    this.sparks.explode(8, x, y);
    const ring = this.scene.add.circle(x, y, radius, 0xffd277, 0.25).setStrokeStyle(5, 0xffffff, 0.9).setDepth(42);
    ring.setScale(0.3);
    this.scene.tweens.add({
      targets: ring,
      scale: 1,
      alpha: 0,
      duration: 240,
      ease: 'Quad.easeOut',
      onComplete: () => ring.destroy(),
    });
    const pop = this.pops.get(x, y, tex(this.scene, 'fx-pop')) as Phaser.GameObjects.Image | null;
    if (!pop) return;
    const s = artScale(this.scene, 'fx-pop') * ((radius * 1.4) / 96);
    pop.setActive(true).setVisible(true).setDepth(42).setAlpha(1).setScale(s * 0.4).setAngle(Math.random() * 360);
    this.scene.tweens.add({
      targets: pop,
      scale: s,
      alpha: 0,
      duration: 220,
      ease: 'Quad.easeOut',
      onComplete: () => pop.setActive(false).setVisible(false),
    });
  }
}
