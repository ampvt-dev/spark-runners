/**
 * A BOSS'S SIGNATURE MOVES, one at a time: starts a move from its plan,
 * steps it every frame, and cleans up when it's over.
 *
 * While a move is on, the boss keeps still (it stops swaying) and its other
 * attacks wait, so there's only one big thing to watch at a time.
 * The rules are in src/systems/bossMoves.ts; each kind of move has its own
 * file here (Lunge.ts, Sweep.ts, Charge.ts, Drop.ts).
 */
import type Phaser from 'phaser';
import { type Field, type MovePlan, type MoveSlot, moveFrom } from '../../systems/bossMoves';
import type { BossPartSprite } from '../objects/BossPart';
import type { BulletPool } from '../objects/Bullet';
import { Charge } from './Charge';
import { Drop } from './Drop';
import { Lunge } from './Lunge';
import type { BossSpot, Move } from './Move';
import { Sweep } from './Sweep';

export class BossMoves {
  private move: Move | null = null;
  private lungePart: BossPartSprite | null = null; // the part doing a lunge, if it's a part's move

  constructor(
    private scene: Phaser.Scene,
    private bossDepth: number,
  ) {}

  /** True while a move is on. */
  get busy(): boolean {
    return this.move !== null;
  }

  /** True while the move on is still warning (the boss, or its part, flashes). */
  get warning(): boolean {
    return this.move?.warning ?? false;
  }

  /** The part doing the move, if it's a part's own move (then the part flashes, not the boss). */
  get part(): BossPartSprite | null {
    return this.move instanceof Lunge ? this.lungePart : null;
  }

  /** Starts a move. `late`: co-op seconds the plan took to arrive. */
  start(slot: MoveSlot, plan: MovePlan, boss: BossSpot, part: BossPartSprite | null, field: Field, late = 0): void {
    this.cancel();
    const from = moveFrom(slot.move, boss, part ? { x: part.data.x, y: part.data.y } : null);
    const s = this.scene;
    switch (slot.move.kind) {
      case 'lunge': {
        const home = part ? { x: part.data.x, y: part.data.y } : (slot.move.from ?? { x: 0, y: boss.radius * 0.6 });
        // Its own piece goes just above the boss (so you can see it sitting in the mouth), under the parts
        const depth = part ? part.image.depth : this.bossDepth + 0.3;
        this.move = new Lunge(s, slot, plan, from, field, late, part, home, depth);
        this.lungePart = part;
        break;
      }
      case 'sweep':
        this.move = new Sweep(s, slot, plan, from, field, late);
        break;
      case 'charge':
        this.move = new Charge(s, slot, plan, from, field, late, boss.radius);
        break;
      case 'drop':
        this.move = new Drop(s, slot, plan, from, field, late);
        break;
    }
  }

  /** Every frame. Returns true when a move has just finished. */
  update(dt: number, boss: BossSpot, bullets: BulletPool, speedScale: number): boolean {
    const move = this.move;
    if (!move) return false;
    move.step(dt, { boss, bullets, speedScale });
    // A lunging part that gets shot off stops the move right there
    const broken = move instanceof Lunge && move.broken;
    if (!move.done && !broken) return false;
    this.cancel();
    return true;
  }

  /** Does the move touch the ship (a circle at x, y)? */
  touches(x: number, y: number, r: number): boolean {
    return this.move?.touches(x, y, r) ?? false;
  }

  /** During a charge: where the boss should be (null: it sways as usual). */
  bossAt(): { x: number; y: number } | null {
    return this.move?.bossAt() ?? null;
  }

  /** Stops the move now (the phase changed, or the boss was beaten). */
  cancel(): void {
    this.move?.destroy();
    this.move = null;
    this.lungePart = null;
  }
}
