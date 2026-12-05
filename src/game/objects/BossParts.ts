/**
 * ALL OF A BOSS'S PARTS for the phase it's on: bolts them on when a phase
 * starts, moves them with the boss, finds which one a shot hits, and pops
 * them all off when the phase ends.
 *
 * One part is in BossPart.ts; the rules are in src/systems/bossParts.ts.
 */
import type Phaser from 'phaser';
import type { BossPhase } from '../../data/types';
import { coreGuarded, partKey, splitArmor } from '../../systems/bossParts';
import { circlesOverlap } from '../../systems/motion';
import { BossPartSprite } from './BossPart';

export class BossParts {
  /** This phase's parts, in the order the data lists them (popped ones stay in the list, hidden). */
  list: BossPartSprite[] = [];

  constructor(
    private scene: Phaser.Scene,
    private depth: number,
  ) {}

  /** A new phase: bolts on its parts. Returns the armor left for the core. */
  bolt(phase: BossPhase, phaseIndex: number, total: number): number {
    this.clear();
    const parts = phase.parts ?? [];
    const split = splitArmor(total, parts);
    this.list = parts.map((p, i) => new BossPartSprite(this.scene, p, partKey(phaseIndex, p.id), split.parts[i], this.depth, phase.glow));
    return split.core;
  }

  /** True while a weak point is still on: then shots on the core bounce off. */
  get guarded(): boolean {
    return coreGuarded(
      this.list.map((p) => p.data),
      this.armorLeft(),
    );
  }

  /** Armor left on each part, in order (0 = popped off). */
  armorLeft(): number[] {
    return this.list.map((p) => Math.max(0, p.armor));
  }

  /** The parts still on. */
  get alive(): BossPartSprite[] {
    return this.list.filter((p) => p.alive);
  }

  /** Every frame: ride along with the boss. Weak points show their target ring while the core is guarded. */
  place(x: number, y: number, dt: number): void {
    const rings = this.guarded;
    for (const p of this.list) p.place(x, y, dt, rings);
  }

  /** The first part still on that a circle (a bullet, a blast) touches. */
  at(x: number, y: number, r: number): BossPartSprite | null {
    return this.list.find((p) => p.alive && circlesOverlap(x, y, r, p.x, p.y, p.radius)) ?? null;
  }

  /** Every part still on that a circle touches (a missile's blast can reach several). */
  allAt(x: number, y: number, r: number): BossPartSprite[] {
    return this.list.filter((p) => p.alive && circlesOverlap(x, y, r, p.x, p.y, p.radius));
  }

  /** A part by its data id (like 'plate-left'). */
  byId(id: string): BossPartSprite | null {
    return this.list.find((p) => p.data.id === id) ?? null;
  }

  /** A part by its co-op name (like '0:plate-left'). */
  byKey(key: string): BossPartSprite | null {
    return this.list.find((p) => p.key === key) ?? null;
  }

  /** Pops off every part still on (the phase is over). `onPop` makes the burst of bolts. */
  popAll(onPop: (part: BossPartSprite) => void): void {
    for (const p of this.alive) {
      p.hide();
      onPop(p);
    }
  }

  /** Takes them all away for good. */
  clear(): void {
    for (const p of this.list) p.destroy();
    this.list = [];
  }
}
