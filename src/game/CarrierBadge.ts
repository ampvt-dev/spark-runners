/**
 * CARRIER BADGE: a robot carrying a rare power-up (src/systems/boosts.ts)
 * glows in the power-up's color and wears a little picture of it, bobbing at
 * its shoulder. That way kids learn to spot it and hunt it down.
 *
 * Robots are reused (pooled), so each robot makes its badge once and keeps it.
 */
import Phaser from 'phaser';
import { BOOSTS } from '../data/boosts';
import type { BoostKind } from '../data/types';
import { artScale, tex } from './art';
import { makeGlowTexture } from './fxTextures';

/** The badge is the pickup's picture, this much smaller. */
const BADGE_SIZE = 0.75;
/** The glow is this many times the robot's width. */
const GLOW_SIZE = 2.1;

export class CarrierBadge {
  private glow: Phaser.GameObjects.Image;
  private icon: Phaser.GameObjects.Image;

  constructor(scene: Phaser.Scene) {
    makeGlowTexture(scene);
    this.glow = scene.add.image(0, 0, 'px-glow').setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    this.icon = scene.add.image(0, 0, tex(scene, 'pickup-full-blast')).setVisible(false);
  }

  /** Puts the badge and glow on `robot`, in the colors of power-up `boost`. */
  show(boost: BoostKind, robot: Phaser.GameObjects.Image): void {
    const scene = robot.scene;
    const key = `pickup-${boost}`;
    const across = Math.max(robot.displayWidth, robot.displayHeight) * GLOW_SIZE;
    this.glow.setTint(BOOSTS[boost].color).setScale(across / this.glow.width).setDepth(robot.depth - 0.6).setVisible(true);
    this.icon.setTexture(tex(scene, key)).setScale(artScale(scene, key) * BADGE_SIZE).setDepth(robot.depth + 0.6).setVisible(true);
    this.follow(robot, 0);
  }

  /** Every frame: stays with the robot. The glow pulses and the badge bobs. */
  follow(robot: Phaser.GameObjects.Image, t: number): void {
    const half = Math.max(robot.displayWidth, robot.displayHeight) / 2;
    this.glow.setPosition(robot.x, robot.y).setAlpha(0.55 + Math.sin(t * 6) * 0.25);
    this.icon.setPosition(robot.x + half * 0.8, robot.y - half * 0.8 + Math.sin(t * 5) * 4);
  }

  hide(): void {
    this.glow.setVisible(false);
    this.icon.setVisible(false);
  }
}
