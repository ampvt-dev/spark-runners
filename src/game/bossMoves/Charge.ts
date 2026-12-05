/**
 * CHARGE: the whole boss dives down the screen at you, then floats back up.
 *
 *   warn  the boss flashes and slides over to line up, and a dotted yellow
 *         lane with arrows shows where it will dive: get out of the lane!
 *   go    it dives (speeding up as it falls)
 *   hold  it stays down for a moment
 *   back  it floats back up to where it was
 *
 * Bumping into the boss hurts like any crash (the level scene checks that).
 */
import type Phaser from 'phaser';
import type { Field, MovePlan, MoveSlot, Spot } from '../../systems/bossMoves';
import { chargeAt } from '../../systems/bossMoves';
import { chevron, dottedLine, WARN_COLOR } from './draw';
import { Move, type MoveFrame } from './Move';

export class Charge extends Move {
  private g: Phaser.GameObjects.Graphics;
  private target: Spot;

  constructor(scene: Phaser.Scene, slot: MoveSlot, plan: MovePlan, from: Spot, field: Field, late: number, private radius: number) {
    super(scene, slot, plan, from, field, late);
    this.target = plan.at[0];
    this.g = scene.add.graphics().setDepth(6); // on the ground, under the robots
  }

  protected draw(_frame: MoveFrame): void {
    const { stage, k } = this.now;
    const g = this.g.clear();
    if (stage !== 'warn') return;
    // The lane it will dive down, from just under the boss to the bottom
    const half = this.radius * 0.85;
    const top = this.from[1] + this.radius * 0.6;
    const bottom = this.field.floor + 30;
    const x = this.target[0];
    const march = this.secs * 80;
    g.fillStyle(WARN_COLOR, 0.1 + 0.08 * Math.sin(k * Math.PI * 6)).fillRect(x - half, top, half * 2, bottom - top);
    dottedLine(g, x - half, top, x - half, bottom, WARN_COLOR, march);
    dottedLine(g, x + half, top, x + half, bottom, WARN_COLOR, march);
    for (let y = top + 60 + (march % 90); y < bottom; y += 90) chevron(g, x, y, 22, WARN_COLOR);
  }

  /** Where the boss is: lined up over the lane, then diving and coming back. */
  bossAt(): { x: number; y: number } {
    const { stage, k } = this.now;
    const { slide, dive } = chargeAt(stage, k);
    return {
      x: this.from[0] + (this.target[0] - this.from[0]) * slide,
      y: this.from[1] + (this.target[1] - this.from[1]) * dive,
    };
  }

  destroy(): void {
    this.g.destroy();
  }
}
