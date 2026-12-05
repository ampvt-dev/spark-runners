import { describe, expect, it } from 'vitest';
import { absorbHit, chargePool, energyDemand, newEnergyState, powerUpBoost, readMeter, rechargeShield, STALL_RESUME, trySpend } from '../src/systems/energy';
import type { PowerCore, ShieldCore } from '../src/data/types';

const core: PowerCore = {
  id: 'c', slot: 'power', name: 'C', blurb: '', icon: '', price: 0, unlock: { kind: 'start' },
  outputPerSec: 20, capacity: 40, flame: 0xffffff,
};
const shield: ShieldCore = {
  id: 's', slot: 'shield', name: 'S', blurb: '', icon: '', price: 0, unlock: { kind: 'start' },
  capacity: 6, rechargePerSec: 1, energyPerPoint: 3, rechargeDelay: 2,
};

describe('energy pool', () => {
  it('starts full and never goes over capacity', () => {
    const e = newEnergyState(core, 6);
    expect(e.pool).toBe(40);
    chargePool(e, core, 10);
    expect(e.pool).toBe(40);
  });

  it('only fires when there is enough energy', () => {
    const e = newEnergyState(core, 6);
    e.pool = 3;
    expect(trySpend(e, 2)).toBe(true);
    expect(e.pool).toBe(1);
    expect(trySpend(e, 2)).toBe(false);
    expect(e.pool).toBe(1);
  });

  it('stalls when a gun finds the pool empty, and restarts a third full', () => {
    const e = newEnergyState(core, 6);
    e.pool = 1;
    expect(trySpend(e, 2)).toBe(false);
    expect(e.stalled).toBe(true);
    // Stalled: even a cheap shot is refused
    e.pool = 5;
    expect(trySpend(e, 1)).toBe(false);
    // Refills at half speed (10/sec here) until it reaches a third of 40
    e.pool = 0;
    chargePool(e, core, 1);
    expect(e.pool).toBeCloseTo(10);
    expect(e.stalled).toBe(true);
    chargePool(e, core, 0.5);
    expect(e.pool).toBeGreaterThanOrEqual(40 * STALL_RESUME);
    expect(e.stalled).toBe(false);
    expect(trySpend(e, 2)).toBe(true);
  });

  it('a too-hungry gun gets FEWER shots than the core could pay for', () => {
    // A gun wanting 30 energy/sec on a 20/sec core. Without stalls it would get
    // 20/3 ≈ 6.7 shots a second; the stalls cost it more than that.
    const e = newEnergyState(core, 6);
    let shots = 0;
    let cooldown = 0;
    let stalls = 0;
    for (let i = 0; i < 1200; i++) { // 20 seconds at 60 fps
      chargePool(e, core, 1 / 60);
      cooldown -= 1 / 60;
      const before = e.stalled;
      if (cooldown <= 0 && trySpend(e, 3)) { shots++; cooldown = 0.1; } // wants 10 shots/sec
      if (e.stalled && !before) stalls++;
    }
    expect(stalls).toBeGreaterThan(2);
    expect(shots).toBeLessThan(20 * (20 / 3) * 0.95);
    expect(shots).toBeGreaterThan(20 * 4); // but it still shoots plenty
  });
});

describe('power-up boost', () => {
  it('pays for exactly the extra hunger of a powered-up cannon', () => {
    const bought = { fireRate: 7, energyPerShot: 2, damage: 1, shots: [] }; // 14/sec
    const now = { fireRate: 7, energyPerShot: 3, damage: 1, shots: [] }; // 21/sec
    expect(powerUpBoost(bought, now)).toBe(7);
    expect(powerUpBoost(bought, bought)).toBe(0);
    expect(powerUpBoost(now, bought)).toBe(0); // never negative
  });

  it('adds to what the core makes', () => {
    const e = newEnergyState(core, 6);
    e.pool = 0;
    chargePool(e, core, 1, 7);
    expect(e.pool).toBeCloseTo(27);
  });
});

describe('shield', () => {
  it('soaks up hits before armor, and waits before recharging', () => {
    const e = newEnergyState(core, 6);
    expect(absorbHit(e, shield, 4)).toBe(0);
    expect(e.shield).toBe(2);
    expect(absorbHit(e, shield, 4)).toBe(2); // only 2 left to soak
    expect(e.shield).toBe(0);
    expect(e.shieldWait).toBe(2);

    rechargeShield(e, shield, 6, 0, 1.5);
    expect(e.shield).toBe(0); // still waiting
  });

  it('does not recharge while the Power Core is stalled', () => {
    const e = newEnergyState(core, 6);
    e.shield = 0;
    e.stalled = true;
    rechargeShield(e, shield, 6, 0, 1);
    expect(e.shield).toBe(0);
    expect(e.pool).toBe(40);
  });

  it('recharges with spare energy after the wait, and you can see the gauge drop', () => {
    const e = newEnergyState(core, 6);
    e.shield = 0;
    rechargeShield(e, shield, 6, 0, 1);
    expect(e.shield).toBeCloseTo(1);
    expect(e.pool).toBeCloseTo(37);
  });

  it('never takes the energy the guns need (guns come first)', () => {
    const e = newEnergyState(core, 6);
    e.shield = 0;
    e.pool = 15;
    // Guns need 4 for the next volley, and a quarter of 40 (10) stays saved for them
    rechargeShield(e, shield, 6, 4, 1);
    expect(e.pool).toBeCloseTo(14);
    expect(e.shield).toBeCloseTo(1 / 3);
    rechargeShield(e, shield, 6, 4, 1);
    expect(e.pool).toBeCloseTo(14); // nothing spare: the shield waits
  });

  it('keeps the guns at full speed when the core can afford them', () => {
    // Gun wants 14 energy/sec, core makes 20: the shield gets the rest, the gun never misses.
    const e = newEnergyState(core, 6);
    e.shield = 0;
    let shots = 0;
    let cooldown = 0;
    for (let i = 0; i < 600; i++) {
      const dt = 1 / 60;
      chargePool(e, core, dt);
      cooldown -= dt;
      if (cooldown <= 0) {
        if (trySpend(e, 2)) shots++;
        cooldown += 1 / 7;
      }
      rechargeShield(e, shield, 6, 2, dt);
    }
    expect(shots).toBe(70);
    expect(e.shield).toBeGreaterThan(1.5);
  });
});

describe('Hangar energy meter', () => {
  const gun = { fireRate: 7, energyPerShot: 2, damage: 1, shots: [] };

  it('adds up what the guns and shield want each second', () => {
    // nose 7 × 2 = 14, shield 1 × 3 = 3
    expect(energyDemand({ nose: gun, tail: null, shield, power: core })).toBe(17);
    // plus a tail gun: 2 × 1 = 2
    expect(energyDemand({ nose: gun, tail: { ...gun, fireRate: 2, energyPerShot: 1 }, shield, power: core })).toBe(19);
  });

  it('compares demand with what the Power Core makes', () => {
    const m = readMeter({ nose: gun, tail: null, shield, power: core });
    expect(m.guns).toBeCloseTo(14 / 20);
    expect(m.shield).toBeCloseTo(3 / 20);
    expect(m.total).toBeCloseTo(17 / 20);
  });

  it('is green when everything fits, yellow when only the guns fit, red when the guns alone are too hungry', () => {
    const color = (fireRate: number) => readMeter({ nose: { ...gun, fireRate }, tail: null, shield, power: core }).color;
    expect(color(8)).toBe('green'); // 16 + 3 = 19 of 20
    expect(color(9)).toBe('yellow'); // 18 + 3 = 21: the shield waits its turn
    expect(color(10)).toBe('yellow'); // 20 exactly: the guns still fit
    expect(color(11)).toBe('red'); // 22: the core will stall
  });
});
