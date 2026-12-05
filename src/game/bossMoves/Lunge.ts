/**
 * LUNGE: a piece shoots out on a chain toward you, then reels back in
 * (Scrapjaw fires his jaw!).
 *
 *   warn  the piece flashes, and a dotted yellow line shows where it will go
 *   go    it shoots out along the line, fast
 *   hold  it stays out for a moment (it can bonk your ship)
 *   back  the chain reels it back in, slowly
 *
 * The piece is either one of the boss's PARTS (then shooting it still hurts
 * the part) or a picture of its own that sits in the boss's mouth or hatch.
 */
import type Phaser from 'phaser';
import type { Field, MovePlan, MoveSlot, Spot } from '../../systems/bossMoves';
import { lungeOut } from '../../systems/bossMoves';
import { circlesOverlap } from '../../systems/motion';
import { addArt, displaySize } from '../art';
import type { BossPartSprite } from '../objects/BossPart';
import { chain, dottedLine, WARN_COLOR, WINDUP_TINT } from './draw';
import { Move, type MoveFrame } from './Move';

export class Lunge extends Move {
  private g: Phaser.GameObjects.Graphics;
  private piece: Phaser.GameObjects.Image | null = null; // its own picture (when it isn't a part)
  private reachX: number; // from where it starts to where it reaches
  private reachY: number;
  private tip = { x: 0, y: 0 }; // where the piece is now
  private radius: number;

  constructor(
    scene: Phaser.Scene,
    slot: MoveSlot,
    plan: MovePlan,
    from: Spot,
    field: Field,
    late: number,
    private part: BossPartSprite | null,
    private homeOffset: { x: number; y: number }, // where it starts, from the boss's middle
    depth: number, // the piece's depth (the chain goes just under it)
  ) {
    super(scene, slot, plan, from, field, late);
    this.reachX = plan.at[0][0] - from[0];
    this.reachY = plan.at[0][1] - from[1];
    this.g = scene.add.graphics().setDepth(depth - 0.1);
    const move = slot.move;
    if (part) {
      this.radius = part.radius;
    } else {
      const sprite = move.kind === 'lunge' ? move.sprite : undefined;
      this.piece = sprite ? addArt(scene, from[0], from[1], sprite).setDepth(depth) : null;
      this.radius = sprite ? displaySize(sprite)[0] * 0.38 : 36;
    }
  }

  protected draw(frame: MoveFrame): void {
    const { stage, k } = this.now;
    const homeX = frame.boss.x + this.homeOffset.x;
    const homeY = frame.boss.y + this.homeOffset.y;
    const out = lungeOut(stage, k);
    this.tip = { x: homeX + this.reachX * out, y: homeY + this.reachY * out };

    const g = this.g.clear();
    if (stage === 'warn') {
      // Where it will go: a dotted line that marches outward
      dottedLine(g, homeX, homeY, homeX + this.reachX, homeY + this.reachY, WARN_COLOR, this.secs * 60);
    } else if (out > 0) {
      chain(g, homeX, homeY, this.tip.x, this.tip.y);
    }

    // Move the piece
    const blink = stage === 'warn' && Math.floor(this.secs * 10) % 2 === 0;
    if (this.part) {
      this.part.reach = { x: this.reachX * out, y: this.reachY * out };
      this.part.warnFlash(blink);
    } else if (this.piece) {
      this.piece.setPosition(this.tip.x, this.tip.y).setRotation(Math.atan2(-this.reachX, this.reachY));
      if (blink) this.piece.setTintFill(WINDUP_TINT);
      else this.piece.clearTint();
    }
  }

  /** The piece bonks the ship while it's out (never the chain). */
  touches(x: number, y: number, r: number): boolean {
    const { stage } = this.now;
    if (stage === 'warn' || stage === 'done') return false;
    if (this.part && !this.part.alive) return false;
    return circlesOverlap(this.tip.x, this.tip.y, this.radius, x, y, r);
  }

  /** True if its part was shot off mid-lunge (then the move stops). */
  get broken(): boolean {
    return this.part !== null && !this.part.alive;
  }

  destroy(): void {
    this.g.destroy();
    this.piece?.destroy();
    if (this.part) {
      this.part.reach = { x: 0, y: 0 };
      this.part.warnFlash(false);
    }
  }
}
