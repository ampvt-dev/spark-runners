/**
 * BOOST AURA: how your ship looks while a rare power-up is on.
 *
 *   Shimmer Shell  a see-through bubble around the ship that shimmers through
 *                  bright colors. It blinks when it's about to run out, and
 *                  flashes white when it bounces a hit away.
 *   Full Blast     a soft orange glow behind the ship.
 *   Zoom Juice     a soft green glow behind the ship.
 *
 * The pictures are made once and reused every frame (no new objects while
 * flying, so it never slows the game down).
 */
import Phaser from 'phaser';
import { BOOSTS } from '../data/boosts';
import type { BoostTimers } from '../systems/boosts';
import { makeGlowTexture } from './fxTextures';

/** The colors the Shimmer Shell cycles through. */
const SHIMMER = [0xffffff, 0x8ff8ff, 0xffd277, 0xff8fd8, 0xb7ff8f];
/** How many colors a second it steps through. */
const SHIMMER_SPEED = 12;
/** In its last seconds, the shell blinks so you know it's nearly gone. */
const BLINK_FROM = 1.5;
/** How long the white flash lasts when the shell bounces a hit. */
const PING_SECS = 0.25;

export class BoostAura {
  private shell: Phaser.GameObjects.Arc;
  private glow: Phaser.GameObjects.Image;
  private time = 0;
  private ping = 0;

  constructor(scene: Phaser.Scene, depth: number) {
    makeGlowTexture(scene);
    this.glow = scene.add.image(0, 0, 'px-glow').setDepth(depth - 1.2).setBlendMode(Phaser.BlendModes.ADD).setScale(1.7).setVisible(false);
    this.shell = scene.add.circle(0, 0, 58).setDepth(depth + 1.2).setVisible(false);
  }

  /** The shell just bounced a hit away: a quick white flash. */
  bounce(): void {
    this.ping = PING_SECS;
  }

  /** Every frame. `shown` is false while the ship is hidden (burst, rebooting). */
  update(dt: number, x: number, y: number, boosts: BoostTimers, shown: boolean): void {
    this.time += dt;
    this.ping = Math.max(0, this.ping - dt);

    const shellOn = shown && boosts.has('shimmer-shell');
    this.shell.setVisible(shellOn);
    if (shellOn) {
      const step = Math.floor(this.time * SHIMMER_SPEED) % SHIMMER.length;
      const color = this.ping > 0 ? 0xffffff : SHIMMER[step];
      const nearlyGone = boosts.secsLeft('shimmer-shell') < BLINK_FROM;
      const dim = nearlyGone && Math.floor(this.time * 10) % 2 === 0;
      this.shell.setPosition(x, y);
      this.shell.setStrokeStyle(5, color, dim ? 0.3 : 1);
      this.shell.setFillStyle(color, dim ? 0.05 : 0.16);
      const pulse = 1 + Math.sin(this.time * 9) * 0.05 + this.ping * 0.6;
      this.shell.setScale(pulse);
    }

    // Full Blast's glow wins if both glows are on
    const glowFor = boosts.has('full-blast') ? 'full-blast' : boosts.has('zoom-juice') ? 'zoom-juice' : null;
    this.glow.setVisible(shown && glowFor !== null);
    if (shown && glowFor) {
      this.glow.setPosition(x, y).setTint(BOOSTS[glowFor].color).setAlpha(0.6 + Math.sin(this.time * 8) * 0.2);
    }
  }

  hide(): void {
    this.shell.setVisible(false);
    this.glow.setVisible(false);
  }

  destroy(): void {
    this.shell.destroy();
    this.glow.destroy();
  }
}
