/**
 * A SIGNATURE MOVE in progress: what every move has in common.
 *
 * A move starts with a PLAN (where it goes, see src/systems/bossMoves.ts),
 * counts the seconds, and knows which step it's on (warn, go, hold, back).
 * Each kind of move (Lunge.ts, Sweep.ts, Charge.ts, Drop.ts) draws itself
 * and says whether it touches the ship.
 */
import type Phaser from 'phaser';
import { type Field, type MovePlan, type MoveSlot, type MoveStage, type MoveTiming, type Spot, moveLength, moveStage, moveTiming } from '../../systems/bossMoves';
import type { BulletPool } from '../objects/Bullet';

/** Where the boss is right now. */
export interface BossSpot {
  x: number;
  y: number;
  radius: number;
}

/** What a move needs each frame. */
export interface MoveFrame {
  boss: BossSpot;
  bullets: BulletPool; // for mines popping into shots
  speedScale: number; // the difficulty's bullet speed
}

export abstract class Move {
  /** Seconds since the move started. */
  protected secs: number;
  readonly timing: MoveTiming;

  constructor(
    protected scene: Phaser.Scene,
    readonly slot: MoveSlot,
    readonly plan: MovePlan,
    protected from: Spot, // where it started (see moveFrom)
    protected field: Field,
    late: number, // co-op: seconds the message took to arrive (we skip that much of the warning)
  ) {
    this.timing = moveTiming(slot.move, plan, from, field);
    this.secs = Math.min(Math.max(0, late), this.timing.warn * 0.5);
  }

  /** Which step it's on, and how far through that step (0–1). */
  protected get now(): { stage: MoveStage; k: number } {
    return moveStage(this.secs, this.timing);
  }

  /** True while it's still warning (the boss or its part flashes). */
  get warning(): boolean {
    return this.now.stage === 'warn';
  }

  /** True once it's over. */
  get done(): boolean {
    return this.secs >= moveLength(this.timing);
  }

  /** Every frame. */
  step(dt: number, frame: MoveFrame): void {
    this.secs += dt;
    this.draw(frame);
  }

  /** Does it touch the ship (a circle at x, y)? */
  touches(_x: number, _y: number, _r: number): boolean {
    return false;
  }

  /** A charge moves the whole boss: where it should be now (null: the boss sways as usual). */
  bossAt(): { x: number; y: number } | null {
    return null;
  }

  protected abstract draw(frame: MoveFrame): void;

  /** Cleans up (the move ended, the phase changed, or the boss was beaten). */
  abstract destroy(): void;
}
