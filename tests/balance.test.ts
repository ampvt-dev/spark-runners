/**
 * BALANCE RULES from the Dec 4 playtest notes. These keep the numbers honest:
 * buying a power level should never make a gun worse, side bots should do
 * real damage, and the starter cannon should keep up as it powers up.
 */
import { describe, expect, it } from 'vitest';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';
import { DIFFICULTY } from '../src/data/difficulty';
import { WINGBOTS } from '../src/data/wingbots';
import { gunDrain } from '../src/systems/energy';
import { CATALOG } from '../src/systems/saveCode';
import { difficultyFor } from '../src/systems/supernova';

const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));

describe('balance', () => {
  it('the best Power Core can run every Nose Cannon at every power level (no stalls)', () => {
    // If a level needed more than the best core makes, buying it would make the gun WORSE
    for (const n of NOSE_CANNONS) {
      n.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `${n.id} power ${i + 1}`).toBeLessThanOrEqual(best));
    }
  });

  it('adds the Thunder Toaster at the END of the Power Core list (save codes number them by place)', () => {
    // ...and the depth pass's cores after it, one for each later world
    expect(CATALOG.powers).toEqual([
      'power.battery-can',
      'power.dynamo',
      'power.turbo-kettle',
      'power.thunder-toaster',
      'power.firefly-jar',
      'power.tide-turbine',
      'power.arcade-reactor',
      'power.mighty-mainspring',
    ]);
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

  // --- Supernova (M7a) ---------------------------------------------------------------

  it("Supernova: a Cadet's robots end up about as tough as a campaign Ace's, but their shots stay slower", () => {
    const cadet = difficultyFor('cadet', true);
    expect(cadet.enemyArmor / DIFFICULTY.ace.enemyArmor).toBeGreaterThan(0.9);
    expect(cadet.enemyArmor / DIFFICULTY.ace.enemyArmor).toBeLessThan(1.1);
    expect(cadet.bulletSpeed).toBeLessThan(DIFFICULTY.ace.bulletSpeed);
  });

  it('Supernova: the Star Shower never stalls the best Power Core, and power levels never make it weaker', () => {
    const star = NOSE_CANNONS.find((n) => n.id === 'nose.star-shower')!;
    star.levels.forEach((w, i) => {
      expect(gunDrain(w.fireRate, w.energyPerShot), `power ${i + 1}`).toBeLessThanOrEqual(best);
      if (i > 0) expect(w.fireRate * w.damage, `power ${i + 1}`).toBeGreaterThanOrEqual(star.levels[i - 1].fireRate * star.levels[i - 1].damage);
    });
  });

  it('Supernova: the Star Halo heals fastest, but the Umbrella still holds the most', () => {
    const halo = SHIELD_CORES.find((s) => s.id === 'shield.halo')!;
    for (const s of SHIELD_CORES.filter((x) => x !== halo)) expect(halo.rechargePerSec, s.id).toBeGreaterThan(s.rechargePerSec);
    expect(Math.max(...SHIELD_CORES.map((s) => s.capacity))).toBe(SHIELD_CORES.find((s) => s.id === 'shield.umbrella')!.capacity);
  });

  it('Supernova: Twinkle out-shoots its campaign cousin, the Wishbone Jr', () => {
    const twinkle = WINGBOTS.find((w) => w.id === 'wing.twinkle')!.behavior;
    const jr = WINGBOTS.find((w) => w.id === 'wing.wishbone-jr')!.behavior;
    if (twinkle.kind !== 'vee' || jr.kind !== 'vee') throw new Error('wrong kinds');
    expect(twinkle.fireRate * twinkle.damage).toBeGreaterThan(jr.fireRate * jr.damage);
  });
});
