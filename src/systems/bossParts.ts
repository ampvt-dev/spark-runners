/**
 * BOSS PARTS: the rules for pieces bolted onto a boss (armor plates, arm
 * cannons, shield makers). No Phaser here, so the tests can check them.
 * The pictures are in src/game/objects/BossPart.ts.
 *
 *  - SHARES: a part's armor is a share of its phase's armor, and the core
 *    gets what's left. So a phase is exactly as tough as it was without
 *    parts; the armor is just in different places now.
 *  - WEAK POINTS FIRST: while any weak-point part is still on, shots on the
 *    boss's core bounce off with a "clink!".
 *  - The health bar counts the parts too, so shooting a part moves the bar.
 *  - A part cracks as it gets weak: a little at half armor, a lot near the end.
 */
import type { BossPart } from '../data/types';

/** All the parts of a phase together never take more than this share: the core always keeps the rest. */
export const MAX_PARTS_SHARE = 0.6;

/**
 * How a phase's armor is split up: each part's armor, and the core's.
 * Whole numbers that add up to the phase's armor (every part gets at least 1).
 */
export function splitArmor(total: number, parts: BossPart[]): { core: number; parts: number[] } {
  const partArmor = parts.map((p) => Math.max(1, Math.round(total * p.share)));
  const used = partArmor.reduce((sum, armor) => sum + armor, 0);
  return { core: Math.max(1, total - used), parts: partArmor };
}

/** True while any weak point is still on (armor above 0). Then shots on the core bounce off. */
export function coreGuarded(parts: BossPart[], armorLeft: number[]): boolean {
  return parts.some((p, i) => p.weakPoint === true && (armorLeft[i] ?? 0) > 0);
}

/** How much of a phase is left, from 0 to 1, counting the core and every part still on. */
export function phaseLeft(core: number, partsLeft: number[], total: number): number {
  if (total <= 0) return 0;
  const left = Math.max(0, core) + partsLeft.reduce((sum, armor) => sum + Math.max(0, armor), 0);
  return Math.min(1, left / total);
}

/** How cracked a part looks: 0 = fine, 1 = cracked (half its armor gone), 2 = badly cracked (about to pop). */
export function crackStage(left: number, full: number): 0 | 1 | 2 {
  const k = full > 0 ? left / full : 0;
  if (k > 0.5) return 0;
  if (k > 0.25) return 1;
  return 2;
}

/**
 * True if your shots can reach a part. Shots fly UP the screen and stop at the
 * first thing they touch, and the boss's core is a big circle. So a part must
 * stick out below the core's edge (by `margin` units), facing you.
 */
export function partReachable(part: BossPart, bossRadius: number, margin = 10): boolean {
  const edge = Math.sqrt(Math.max(0, bossRadius * bossRadius - part.x * part.x)); // how far down the core reaches at the part's x
  return part.y + part.hitRadius >= edge + margin;
}

/**
 * A part's name for co-op messages: the phase number, then its id (like "0:plate-left").
 * That way a hit meant for one phase's plate can never land on another phase's.
 */
export function partKey(phase: number, id: string): string {
  return `${phase}:${id}`;
}
