/**
 * ENERGY: the Power Core pool that guns and shield share (PLAN.md 3.4).
 *
 * Every frame:
 *   1. The Power Core adds energy, up to its capacity.
 *   2. Guns fire if they're ready AND there's enough energy.
 *   3. The shield recharges with what's left, but never takes the energy
 *      the guns need for their next shot. So guns always come first.
 */
import type { PowerCore, ShieldCore, WeaponStats } from '../data/types';

export interface EnergyState {
  pool: number; // energy stored right now
  shield: number; // shield points right now
  shieldWait: number; // seconds until the shield may recharge again
}

export function newEnergyState(core: PowerCore, shieldCapacity: number): EnergyState {
  return { pool: core.capacity, shield: shieldCapacity, shieldWait: 0 };
}

/** Step 1: the Power Core makes energy. */
export function chargePool(state: EnergyState, core: PowerCore, dt: number): void {
  state.pool = Math.min(core.capacity, state.pool + core.outputPerSec * dt);
}

/** Step 2: a gun tries to fire. Returns true (and spends the energy) if it can. */
export function trySpend(state: EnergyState, cost: number): boolean {
  if (state.pool < cost) return false;
  state.pool -= cost;
  return true;
}

/**
 * Step 3: the shield recharges with spare energy.
 * `reserve` is the energy the guns need for their next volley; the shield leaves that alone.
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
  const missing = capacity - state.shield;
  if (missing <= 0) return;
  const spare = Math.max(0, state.pool - reserve);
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

// --- The Hangar's energy meter ------------------------------------------------------

/** Below this the meter is green; up to RED it's yellow; above RED the guns will slow down. */
export const METER_YELLOW = 0.8;
export const METER_RED = 1.0;

export interface MeterParts {
  nose: WeaponStats; // at its power level
  tail: WeaponStats | null; // the hungrier of its two modes
  shield: ShieldCore;
  power: PowerCore;
}

/** Energy per second the guns and shield want, all firing and recharging at once. */
export function energyDemand(parts: MeterParts): number {
  const nose = gunDrain(parts.nose.fireRate, parts.nose.energyPerShot);
  const tail = parts.tail ? gunDrain(parts.tail.fireRate, parts.tail.energyPerShot) : 0;
  const shield = parts.shield.rechargePerSec * parts.shield.energyPerPoint;
  return nose + tail + shield;
}

/** Demand ÷ supply. 1 means the Power Core only just keeps up. */
export function energyLoad(parts: MeterParts): number {
  return energyDemand(parts) / parts.power.outputPerSec;
}

export type MeterColor = 'green' | 'yellow' | 'red';

export function meterColor(load: number): MeterColor {
  if (load > METER_RED) return 'red';
  if (load >= METER_YELLOW) return 'yellow';
  return 'green';
}
