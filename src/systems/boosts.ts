/**
 * RARE POWER-UP RULES. The power-ups themselves (names, colors, how many
 * seconds) are in src/data/boosts.ts.
 *
 *   TIMERS: grabbing a power-up starts its timer. Grab the same one again and
 *     its timer starts over from full (it never adds up past full). Different
 *     power-ups run side by side, so you can have two (or all three) at once.
 *   FULL BLAST: the Nose Cannon and Tail Gun shoot like power 11. They still
 *     use energy like the power you bought (shotCost in src/systems/energy.ts).
 *   SHIMMER SHELL: nothing hurts your ship.
 *   ZOOM JUICE: your ship's top speed is doubled, so it keeps up with your finger.
 *   CARRIERS: each level names one or two robots that carry a power-up, by
 *     wave or by tag (Level.carriers). The LAST robot of that wave's formation
 *     carries it (in a mirrored wave, only on the wave's own side). It glows,
 *     wears a badge, and always drops its power-up.
 *   RARE DROPS: any other big, tough robot (armor 20 or more, before
 *     difficulty) has a 1 in 20 chance to drop a power-up, picked at random.
 *
 * No Phaser here, so tests/boosts.test.ts can check every rule.
 */
import { BOOSTS, BOOST_KINDS } from '../data/boosts';
import type { BoostKind, Carrier, Level, Wave } from '../data/types';
import { robotIn } from '../data/worlds/waves';

/** Full Blast: every gun shoots like this power level. */
export const MAX_POWER = 11;
/** Zoom Juice: the ship's top speed is multiplied by this. */
export const ZOOM_SPEED = 2;
/** A robot with at least this much armor (before difficulty) counts as tough. */
export const TOUGH_ARMOR = 20;
/** A tough robot's chance of dropping a power-up (1 in 20). */
export const RARE_CHANCE = 0.05;

/** How many seconds each power-up has left, for one ship. */
export class BoostTimers {
  private left: Record<BoostKind, number> = { 'full-blast': 0, 'shimmer-shell': 0, 'zoom-juice': 0 };

  /** Starts a power-up (or starts its timer over, if it's already on). */
  start(kind: BoostKind): void {
    this.left[kind] = BOOSTS[kind].secs;
  }

  /** Every frame: the timers count down. */
  tick(dt: number): void {
    for (const kind of BOOST_KINDS) this.left[kind] = Math.max(0, this.left[kind] - dt);
  }

  /** True while this power-up is on. */
  has(kind: BoostKind): boolean {
    return this.left[kind] > 0;
  }

  secsLeft(kind: BoostKind): number {
    return this.left[kind];
  }

  /** How much of it is left, from 1 (just grabbed) down to 0 (gone). For the HUD bar. */
  share(kind: BoostKind): number {
    return this.left[kind] / BOOSTS[kind].secs;
  }

  /** Switches them all off (a co-op ship rebooting). */
  clear(): void {
    for (const kind of BOOST_KINDS) this.left[kind] = 0;
  }
}

/** The power level a gun shoots at right now: power 11 during Full Blast. */
export function powerLevelNow(level: number, fullBlast: boolean): number {
  return fullBlast ? MAX_POWER : level;
}

/** How fast the ship may fly right now: twice as fast with Zoom Juice. */
export function topSpeed(hullSpeed: number, zoom: boolean): number {
  return zoom ? hullSpeed * ZOOM_SPEED : hullSpeed;
}

// --- Carriers ---------------------------------------------------------------------------

/** True if carrier `c` (in a level of `world`) means this wave. */
export function carrierMeans(c: Carrier, world: string, wave: Wave): boolean {
  if ('tag' in c) return wave.tag === c.tag;
  return wave.at === c.at && wave.enemy === robotIn(world, c.enemy);
}

/**
 * The power-up this wave's carrier holds, or null if the wave has no carrier.
 * Supernova's extra waves and echoes never carry one.
 */
export function carrierBoost(level: Level, wave: Wave): BoostKind | null {
  if (wave.supernovaOnly) return null;
  for (const c of level.carriers ?? []) {
    if (carrierMeans(c, level.world, wave)) return c.boost;
  }
  return null;
}

/** True for the robot that carries a wave's power-up: the last one, in the wave's first copy. */
export function isCarrierSlot(copy: number, slot: number, slotCount: number): boolean {
  return copy === 0 && slot === slotCount - 1;
}

// --- Drops ------------------------------------------------------------------------------

/** True for a big, tough robot (armor before difficulty). */
export function isTough(armor: number): boolean {
  return armor >= TOUGH_ARMOR;
}

/**
 * The power-up a scrapped robot drops, or null. A carrier always drops its own.
 * Otherwise a tough robot drops one if `roll` (0–1) is under RARE_CHANCE,
 * and `pick` (0–1) chooses which.
 */
export function boostDrop(carries: BoostKind | null, armor: number, roll: number, pick: number): BoostKind | null {
  if (carries) return carries;
  if (!isTough(armor) || roll >= RARE_CHANCE) return null;
  const n = Math.min(BOOST_KINDS.length - 1, Math.floor(pick * BOOST_KINDS.length));
  return BOOST_KINDS[n];
}
