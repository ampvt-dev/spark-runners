/**
 * BALANCE RULES from the Dec 4 playtest notes. These keep the numbers honest:
 * buying a power level should never make a gun worse, side bots should do
 * real damage, and the starter cannon should keep up as it powers up.
 */
import { describe, expect, it } from 'vitest';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { POWER_CORES } from '../src/data/cores';
import { WINGBOTS } from '../src/data/wingbots';
import { gunDrain } from '../src/systems/energy';
import { CATALOG } from '../src/systems/saveCode';

const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));

describe('balance', () => {
  it('the best Power Core can run every Nose Cannon at every power level (no stalls)', () => {
    // If a level needed more than the best core makes, buying it would make the gun WORSE
    for (const n of NOSE_CANNONS) {
      n.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `${n.id} power ${i + 1}`).toBeLessThanOrEqual(best));
    }
  });

  it('adds the Thunder Toaster at the END of the Power Core list (save codes number them by place)', () => {
    expect(CATALOG.powers).toEqual(['power.battery-can', 'power.dynamo', 'power.turbo-kettle', 'power.thunder-toaster']);
  });

  it('the old Wingbots hit hard enough to notice (about half a free Rivet Blaster each)', () => {
    const drone = WINGBOTS.find((w) => w.id === 'wing.buzz-drone')!.behavior;
    const pod = WINGBOTS.find((w) => w.id === 'wing.rocket-pod')!.behavior;
    if (drone.kind !== 'drone' || pod.kind !== 'launcher') throw new Error('wrong kinds');
    expect(drone.fireRate * drone.damage).toBeGreaterThanOrEqual(7);
    // The Rocket Pod builds new rockets, so it never stays empty for the rest of a level
    expect(pod.reload).toBeGreaterThan(0);
    expect(pod.ammo).toBeGreaterThanOrEqual(12);
  });

  it('the Rivet Blaster hits for 2 from power 6, so the free cannon keeps up', () => {
    const rivet = NOSE_CANNONS.find((n) => n.id === 'nose.rivet-blaster')!;
    expect(rivet.levels[4].damage).toBe(1);
    expect(rivet.levels[5].damage).toBe(2);
  });
});
