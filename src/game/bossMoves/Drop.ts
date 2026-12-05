/**
 * DROP: the boss drops slow mines (or junk). They land on the ground, blink,
 * then pop into a ring of a few shots.
 *
 *   warn  the boss flashes, and dotted yellow circles show where they'll land
 *   go    the mines fall to the ground (they shrink as they fall away from you)
 *   hold  they sit on the ground, scrolling down with it, blinking faster and
 *         faster, with a dotted ring showing they're about to pop
 *   then  POP: each one sends out a ring of shots
 *
 * The mines are on the GROUND, so bullets fly over them and they can't bump
 * your ship. Only their shots can hurt.
 */
import type Phaser from 'phaser';
import { MOVES, type Field, type MovePlan, type MoveSlot, type Spot } from '../../systems/bossMoves';
import { addArt, artScale } from '../art';
import { fireRing } from '../attacks';
import { dottedCircle, WARN_COLOR, WINDUP_TINT } from './draw';
import { Move, type MoveFrame } from './Move';

export class Drop extends Move {
  private g: Phaser.GameObjects.Graphics;
  private mines: Phaser.GameObjects.Image[] = [];
  private shadows: Phaser.GameObjects.Ellipse[] = [];
  private popped = false;
  private scale: number;

  constructor(scene: Phaser.Scene, slot: MoveSlot, plan: MovePlan, from: Spot, field: Field, late: number) {
    super(scene, slot, plan, from, field, late);
    this.g = scene.add.graphics().setDepth(6.5);
    const move = slot.move;
    const sprite = move.kind === 'drop' ? move.sprite : 'shot-enemy-disc';
    this.scale = artScale(scene, sprite);
    for (const _spot of plan.at) {
      this.shadows.push(scene.add.ellipse(0, 0, 50, 30, 0x000000, 0.25).setDepth(6.4).setVisible(false));
      this.mines.push(addArt(scene, from[0], from[1], sprite).setDepth(11.9).setVisible(false));
    }
  }

  /** Where mine `i` is now: falling from the boss, then on the ground (scrolling down with it). */
  private spotOf(i: number): { x: number; y: number; falling: number } {
    const { stage, k } = this.now;
    const [x, y] = this.plan.at[i];
    if (stage === 'go') {
      return { x: this.from[0] + (x - this.from[0]) * k, y: this.from[1] + (y - this.from[1]) * k, falling: 1 - k };
    }
    const onGround = stage === 'hold' ? k * this.timing.hold : this.timing.hold;
    return { x, y: y + MOVES.dropDrift * onGround, falling: 0 };
  }

  protected draw(frame: MoveFrame): void {
    const { stage, k } = this.now;
    const g = this.g.clear();
    if (stage === 'warn') {
      // Where they'll land
      for (const [x, y] of this.plan.at) dottedCircle(g, x, y, 34 + 6 * Math.sin(this.secs * 10), WARN_COLOR, this.secs);
      return;
    }
    this.mines.forEach((mine, i) => {
      const at = this.spotOf(i);
      mine.setVisible(!this.popped).setPosition(at.x, at.y).setScale(this.scale * (1 + at.falling * 0.5));
      mine.setDepth(at.falling > 0 ? 11.9 : 6.6); // under the boss while falling, then on the ground
      mine.setRotation(mine.rotation + 0.04);
      this.shadows[i].setVisible(!this.popped && at.falling > 0).setPosition(this.plan.at[i][0], this.plan.at[i][1] + 8);
      if (stage === 'hold' && !this.popped) {
        // Blinking faster and faster, and a dotted ring: about to pop!
        const blink = Math.floor(this.secs * (6 + k * 14)) % 2 === 0;
        if (blink) mine.setTintFill(WINDUP_TINT);
        else mine.clearTint();
        dottedCircle(g, at.x, at.y, 30 + k * 26, WARN_COLOR, -this.secs * 2);
      }
    });
    // The very end: POP, a ring of shots from each mine
    if (this.done && !this.popped) this.pop(frame);
  }

  private pop(frame: MoveFrame): void {
    this.popped = true;
    const move = this.slot.move;
    const shots = move.kind === 'drop' ? move.shots : 6;
    this.mines.forEach((mine, i) => {
      const at = this.spotOf(i);
      mine.setVisible(false);
      fireRing(frame.bullets, at, MOVES.dropShotSpeed * frame.speedScale, shots);
      // A little white puff where it popped
      const puff = this.scene.add.circle(at.x, at.y, 30, 0xffffff, 0.5).setDepth(13).setStrokeStyle(4, WARN_COLOR, 1);
      this.scene.tweens.add({ targets: puff, scale: 1.8, alpha: 0, duration: 250, onComplete: () => puff.destroy() });
    });
  }

  /** Cleans up. (Cancelled before the end? Then the mines just vanish, no shots.) */
  destroy(): void {
    this.g.destroy();
    for (const mine of this.mines) mine.destroy();
    for (const shadow of this.shadows) shadow.destroy();
  }
}
