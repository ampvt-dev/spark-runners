import { describe, expect, it } from 'vitest';
import { absorbHit, chargePool, energyDemand, energyLoad, meterColor, newEnergyState, rechargeShield, trySpend } from '../src/systems/energy';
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

  it('a weak core slows the guns down', () => {
    // A gun wanting 30 energy/sec on a 20/sec core fires about 2/3 as often.
    const e = newEnergyState(core, 6);
    e.pool = 0;
    let shots = 0;
    let cooldown = 0;
    for (let i = 0; i < 600; i++) { // 10 seconds at 60 fps
      chargePool(e, core, 1 / 60);
      cooldown -= 1 / 60;
      if (cooldown <= 0 && trySpend(e, 3)) { shots++; cooldown = 0.1; } // wants 10 shots/sec
    }
    expect(shots).toBeGreaterThan(60);
    expect(shots).toBeLessThan(72);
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

  it('recharges with spare energy after the wait', () => {
    const e = newEnergyState(core, 6);
    e.shield = 0;
    rechargeShield(e, shield, 6, 0, 1);
    expect(e.shield).toBeCloseTo(1);
    expect(e.pool).toBeCloseTo(37);
  });

  it('never takes the energy the guns need next (guns come first)', () => {
    const e = newEnergyState(core, 6);
    e.shield = 0;
    e.pool = 5;
    rechargeShield(e, shield, 6, 4, 1); // guns need 4 for the next volley
    expect(e.pool).toBeCloseTo(4);
    expect(e.shield).toBeCloseTo(1 / 3);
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
    expect(energyLoad({ nose: gun, tail: null, shield, power: core })).toBeCloseTo(17 / 20);
  });

  it('is green under 80%, yellow up to 100%, red above', () => {
    expect(meterColor(0.5)).toBe('green');
    expect(meterColor(0.79)).toBe('green');
    expect(meterColor(0.8)).toBe('yellow');
    expect(meterColor(1)).toBe('yellow');
    expect(meterColor(1.01)).toBe('red');
  });
});
