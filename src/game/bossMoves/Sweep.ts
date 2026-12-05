/**
 * SWEEP: a long beam (or magnet wave, or saw arm) sweeps down across every
 * lane. There's always ONE gap in it: fly into the gap and it passes you by.
 *
 *   warn  the boss flashes; a dotted yellow line shows the beam, and green
 *         lines show the gap all the way down: "fly HERE"
 *   go    the beam sweeps down the screen, past the ship
 *
 * Each boss gives its beam its own color (`color` in its data).
 */
import type Phaser from 'phaser';
import { MOVES, type Field, type MovePlan, type MoveSlot, type Spot, sweepGap, sweepHits, sweepY } from '../../systems/bossMoves';
import { chevron, dottedLine, INK, SAFE_COLOR, WARN_COLOR } from './draw';
import { Move, type MoveFrame } from './Move';

export class Sweep extends Move {
  private g: Phaser.GameObjects.Graphics;
  private gapX: number;
  private gapW: number;
  private color: number;
  private beamY: number;

  constructor(scene: Phaser.Scene, slot: MoveSlot, plan: MovePlan, from: Spot, field: Field, late: number) {
    super(scene, slot, plan, from, field, late);
    const move = slot.move;
    this.gapX = plan.at[0][0];
    this.gapW = move.kind === 'sweep' ? sweepGap(move.gap, plan.pace) : 200;
    this.color = move.kind === 'sweep' ? move.color : 0xffffff;
    this.beamY = from[1];
    this.g = scene.add.graphics().setDepth(13); // over robots and the boss, under bullets and the ship
  }

  protected draw(_frame: MoveFrame): void {
    const { stage, k } = this.now;
    this.beamY = sweepY(stage, k, this.from[1], this.field);
    const g = this.g.clear();
    const left = this.gapX - this.gapW / 2;
    const right = this.gapX + this.gapW / 2;
    const bottom = this.field.floor + 40;
    const march = this.secs * 70;

    // The safe gap: green lines and arrows all the way down
    if (stage === 'warn' || stage === 'go') {
      dottedLine(g, left, this.beamY, left, bottom, SAFE_COLOR, march, 4);
      dottedLine(g, right, this.beamY, right, bottom, SAFE_COLOR, march, 4);
      for (let y = this.beamY + 50 + (march % 80); y < bottom; y += 80) chevron(g, this.gapX, y, 16, SAFE_COLOR);
    }
    if (stage === 'warn') {
      // Where the beam will be: dotted, either side of the gap
      dottedLine(g, 0, this.beamY, left, this.beamY, WARN_COLOR, march);
      dottedLine(g, right, this.beamY, this.field.w, this.beamY, WARN_COLOR, march);
      return;
    }
    if (stage !== 'go') return;
    // The beam itself: a thick bar with a bright middle, either side of the gap
    const t = MOVES.sweepThick;
    for (const [x1, x2] of [
      [-10, left],
      [right, this.field.w + 10],
    ]) {
      if (x2 <= x1) continue;
      g.fillStyle(INK, 1).fillRoundedRect(x1, this.beamY - t / 2, x2 - x1, t, t / 2);
      g.fillStyle(this.color, 1).fillRoundedRect(x1 + 3, this.beamY - t / 2 + 3, x2 - x1 - 6, t - 6, (t - 6) / 2);
      g.fillStyle(0xffffff, 0.8).fillRect(x1 + 8, this.beamY - 2, Math.max(0, x2 - x1 - 16), 4);
      // Little sparks along it, so it looks alive
      for (let x = x1 + 20 + ((this.secs * 200) % 40); x < x2 - 10; x += 40) {
        g.fillStyle(0xffffff, 0.9).fillCircle(x, this.beamY + Math.sin(x + this.secs * 20) * 6, 3);
      }
    }
  }

  /** The beam hurts the ship anywhere except the gap. */
  touches(x: number, y: number, r: number): boolean {
    if (this.now.stage !== 'go') return false;
    return sweepHits(this.beamY, this.gapX, this.gapW, { x, y, r });
  }

  destroy(): void {
    this.g.destroy();
  }
}
