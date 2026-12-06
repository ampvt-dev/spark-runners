/**
 * ENERGY: the Power Core pool that guns and shield share (PLAN.md 3.4).
 *
 * Every frame:
 *   1. The Power Core adds energy, up to its capacity.
 *   2. Guns fire if they're ready AND there's enough energy.
 *   3. The shield recharges with what's left, but never takes the energy
 *      the guns need for their next shot. So guns always come first.
 *
 * RUNNING DRY: if a gun wants a shot and the pool is empty, the Power Core
 * STALLS. Guns and shield both stop, and the core refills at half speed until
 * it's a third full again. So a ship with too many hungry guns gets quiet
 * gaps (and no shield) instead of just shooting a bit slower.
 *
 * POWER-UPS IN A LEVEL ARE FREE: a gun powered up during a level hits
 * harder but still drains the energy of the level you bought (shotCost).
 */
import type { PowerCore, ShieldCore, WeaponStats } from '../data/types';

export interface EnergyState {
  pool: number; // energy stored right now
  shield: number; // shield points right now
  shieldWait: number; // seconds until the shield may recharge again
  stalled: boolean; // true while the Power Core restarts after running dry
  coreCapacity: number; // the most energy the pool can hold
}

/** While stalled, the core refills this much slower (0.5 = half speed). */
export const STALL_CHARGE = 0.5;
/** A stalled core starts again once the pool is this full (1/3 of capacity). */
export const STALL_RESUME = 1 / 3;
/** The shield always leaves this share of the pool for the guns, so it never makes them stall. */
export const SHIELD_LEAVES = 1 / 4;

export function newEnergyState(core: PowerCore, shieldCapacity: number): EnergyState {
  return { pool: core.capacity, shield: shieldCapacity, shieldWait: 0, stalled: false, coreCapacity: core.capacity };
}

/**
 * Step 1: the Power Core makes energy (slowly while it's stalled).
 * Power-ups in a level never change this: they don't cost extra energy either (see shotCost).
 */
export function chargePool(state: EnergyState, core: PowerCore, dt: number): void {
  const output = core.outputPerSec;
  const rate = state.stalled ? output * STALL_CHARGE : output;
  state.pool = Math.min(core.capacity, state.pool + rate * dt);
  if (state.stalled && state.pool >= core.capacity * STALL_RESUME) state.stalled = false;
}

/**
 * Step 2: a gun tries to fire. Returns true (and spends the energy) if it can.
 * Asking for a shot with an empty pool stalls the core.
 */
export function trySpend(state: EnergyState, cost: number): boolean {
  if (state.stalled) return false;
  if (state.pool < cost) {
    state.stalled = true;
    return false;
  }
  state.pool -= cost;
  return true;
}

/**
 * Step 3: the shield recharges with spare energy.
 * `reserve` is the energy the guns need for their next volley. The shield leaves
 * that alone, plus a quarter of the pool, so the guns always have some saved up.
 */
export function rechargeShield(
  state: EnergyState,
  shield: ShieldCore,
  capacity: number,
  reserve: number,
  dt: number,
): void {
  if (state.shieldWait > 0) {
    state.shieldWait = Math.max(0, state.shieldWait - dt);
    return;
  }
  if (state.stalled) return; // no spare energy while the core restarts
  const missing = capacity - state.shield;
  if (missing <= 0) return;
  const spare = Math.max(0, state.pool - reserve - state.coreCapacity * SHIELD_LEAVES);
  const points = Math.min(shield.rechargePerSec * dt, missing, spare / shield.energyPerPoint);
  state.shield += points;
  state.pool -= points * shield.energyPerPoint;
}

/**
 * Something hit the ship for `damage`. The shield soaks it up first;
 * whatever gets through comes off the armor. Returns the armor damage.
 */
export function absorbHit(state: EnergyState, shield: ShieldCore, damage: number): number {
  const soaked = Math.min(state.shield, damage);
  state.shield -= soaked;
  state.shieldWait = shield.rechargeDelay;
  return damage - soaked;
}

/** Energy per second a gun needs to fire nonstop. */
export const gunDrain = (fireRate: number, energyPerShot: number) => fireRate * energyPerShot;

/**
 * POWER YOU GET IN A LEVEL IS A FREE BONUS (playtest note 9).
 * A power-up pickup (or Full Blast) gives a gun a higher level's damage and
 * shots, but the gun keeps using energy like the level you BOUGHT in the
 * Hangar. So one volley costs just enough that, firing nonstop, the gun
 * drains exactly what it did before: the energy bar acts the same.
 * `bought` is the gun at the level you bought; `now` is the level it shoots at.
 * (A gun that shoots more often pays less per volley, and one that shoots
 * less often pays more, so the energy a second never changes.)
 */
export function shotCost(bought: WeaponStats, now: WeaponStats): number {
  if (now.fireRate <= 0) return bought.energyPerShot;
  return gunDrain(bought.fireRate, bought.energyPerShot) / now.fireRate;
}

// --- The Hangar's energy meter ------------------------------------------------------
//
// The meter asks two questions:
//   - Can the Power Core keep up with the GUNS alone?  No → RED: the core will stall.
//   - Can it keep up with the guns AND a recharging shield?  No → YELLOW: fine, but
//     the shield refills slower while you shoot (guns always come first).
//   - Both yes → GREEN.

export interface MeterParts {
  nose: WeaponStats; // at its power level
  tail: WeaponStats | null; // the hungrier of its two modes
  shield: ShieldCore;
  power: PowerCore;
}

export type MeterColor = 'green' | 'yellow' | 'red';

export interface MeterReading {
  guns: number; // the guns' share of the core's output (1 = all of it)
  shield: number; // the recharging shield's share
  total: number; // guns + shield
  color: MeterColor;
}

/** Energy per second the guns want, firing nonstop. */
export function gunDemand(parts: MeterParts): number {
  const nose = gunDrain(parts.nose.fireRate, parts.nose.energyPerShot);
  const tail = parts.tail ? gunDrain(parts.tail.fireRate, parts.tail.energyPerShot) : 0;
  return nose + tail;
}

/** Energy per second the shield wants while it recharges. */
export const shieldDemand = (shield: ShieldCore) => shield.rechargePerSec * shield.energyPerPoint;

/** Energy per second the guns and shield want, all firing and recharging at once. */
export function energyDemand(parts: MeterParts): number {
  return gunDemand(parts) + shieldDemand(parts.shield);
}

/** Reads the meter for a ship: how hungry it is, and what color that makes it. */
export function readMeter(parts: MeterParts): MeterReading {
  const out = parts.power.outputPerSec;
  const guns = gunDemand(parts) / out;
  const shield = shieldDemand(parts.shield) / out;
  const total = guns + shield;
  const color: MeterColor = guns > 1 ? 'red' : total > 1 ? 'yellow' : 'green';
  return { guns, shield, total, color };
}
