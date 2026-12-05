/**
 * EFFECTS: robots bursting into bolts, nuts and gears.
 *
 * No blood, no fire: just a comic "pop" and flying scrap.
 */
import Phaser from 'phaser';
import { artScale, tex } from './art';

const DEBRIS = ['fx-debris-bolt', 'fx-debris-nut', 'fx-debris-gear', 'fx-debris-plate', 'fx-debris-spring'];

/** The boom ring's picture, and how big its circle is in that picture. */
const BOOM_RING = 'px-boom-ring';
const BOOM_RING_RADIUS = 96;

/**
 * Draws the boom ring once: a thick white circle with a soft see-through
 * middle. It's white so it can be tinted any color.
 */
function makeBoomRing(scene: Phaser.Scene): void {
  if (scene.textures.exists(BOOM_RING)) return;
  const size = BOOM_RING_RADIUS * 2 + 12;
  const middle = size / 2;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xffffff, 0.22).fillCircle(middle, middle, BOOM_RING_RADIUS);
  g.lineStyle(12, 0xffffff, 0.55).strokeCircle(middle, middle, BOOM_RING_RADIUS - 2);
  g.lineStyle(5, 0xffffff, 1).strokeCircle(middle, middle, BOOM_RING_RADIUS - 2);
  g.generateTexture(BOOM_RING, size, size);
  g.destroy();
}

export class Effects {
  private debris: Phaser.GameObjects.Particles.ParticleEmitter[];
  private sparks: Phaser.GameObjects.Particles.ParticleEmitter;
  private pops: Phaser.GameObjects.Group;
  /** Boom rings, used again and again (making a new shape for every boom is slow on old iPads). */
  private rings: Phaser.GameObjects.Group;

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
    makeBoomRing(scene);
    this.rings = scene.add.group({ classType: Phaser.GameObjects.Image, maxSize: 16 });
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
   * A missile goes BOOM: a flash and a gold ring that grows to exactly the
   * blast's size, so you can see which robots it reached. No fire, no smoke.
   * The ring is one picture drawn once by code (makeBoomRing), reused from a pool.
   */
  blast(x: number, y: number, radius: number): void {
    this.sparks.explode(8, x, y);
    const ring = this.rings.get(x, y, BOOM_RING) as Phaser.GameObjects.Image | null;
    if (ring) {
      const full = radius / BOOM_RING_RADIUS; // the scale that makes the ring as big as the blast
      ring.setActive(true).setVisible(true).setDepth(42).setTint(0xffd277).setAlpha(1).setScale(full * 0.3);
      this.scene.tweens.add({
        targets: ring,
        scale: full,
        alpha: 0,
        duration: 300,
        ease: 'Quad.easeOut',
        onComplete: () => ring.setActive(false).setVisible(false),
      });
    }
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
