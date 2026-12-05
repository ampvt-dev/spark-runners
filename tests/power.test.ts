/**
 * THE POWER CURVE (PLAN.md decision D8, G1): tiers, toughness and Ship Power.
 *
 *  - Each world's shop sells gear from its tier (src/data/tiers.ts), and each
 *    tier's best gear is a clear step up from the tier before.
 *  - Each world's robots are tougher (src/systems/toughness.ts), so you need it.
 *  - Ship Power (src/systems/power.ts) adds a ship up into one number, and the
 *    galaxy map compares it with each world's suggestion.
 */
import { describe, expect, it } from 'vitest';
import { HULLS } from '../src/data/hulls';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';
import { WINGBOTS } from '../src/data/wingbots';
import { ITEMS } from '../src/data/items';
import { DIFFICULTY, type DifficultyId } from '../src/data/difficulty';
import { SUPERNOVA_TIER, WORLD_TIERS, worldTier } from '../src/data/tiers';
import type { Item, ItemSlot } from '../src/data/types';
import { gunDrain } from '../src/systems/energy';
import {
  type PowerParts,
  READY_AT,
  TOUGH_AT,
  gunDamage,
  newShipPower,
  readiness,
  shipPower,
  shipPowerOf,
  suggestedPower,
  tailDamage,
  tierOf,
  wingDamage,
} from '../src/systems/power';
import { newProfile } from '../src/systems/save';
import { CATALOG } from '../src/systems/saveCode';
import { difficultyFor } from '../src/systems/supernova';
import { SUPERNOVA_TOUGHNESS, TOUGHNESS, robotArmorMult, toughnessFor, toughnessOf } from '../src/systems/toughness';

/** The campaign worlds in the order you fly them, then World 7. */
const CAMPAIGN = ['rustfall', 'frostline', 'verdance', 'coral-deep', 'neon-bazaar', 'null-citadel'];
const ALL_WORLDS = [...CAMPAIGN, 'far-rift'];
const DIFFICULTIES: DifficultyId[] = ['cadet', 'ace'];
const TIERS = [1, 2, 3, 4, 5, 6, 7];
/** A clear step up: each tier's best does at least 1.4 times what the last tier's best does (the aim is 1.5). */
const CLEAR_STEP = 1.4;

/** The best score among parts of exactly this tier (undefined if the tier has none). */
function bestOfTier<T extends Item>(list: T[], tier: number, score: (x: T) => number): number | undefined {
  const scores = list.filter((x) => tierOf(x) === tier).map(score);
  return scores.length ? Math.max(...scores) : undefined;
}

/** The best part with a tier up to `maxTier`. */
function bestUpTo<T extends Item>(list: T[], maxTier: number, score: (x: T) => number): T {
  return [...list].filter((x) => tierOf(x) <= maxTier).sort((a, b) => score(b) - score(a))[0];
}

/** The best gear you can buy up to `maxTier`, with the Nose Cannon at `noseLevel` and two Wingbots. */
function gearedShip(maxTier: number, noseLevel: number, tailLevel = 3): PowerParts {
  const wing = bestUpTo(WINGBOTS, maxTier, (w) => wingDamage(w.behavior));
  return {
    hull: bestUpTo(HULLS, maxTier, (h) => h.armor + h.speed / 100),
    nose: bestUpTo(NOSE_CANNONS, maxTier, (n) => gunDamage(n.levels[noseLevel - 1])),
    noseLevel,
    tail: bestUpTo(TAIL_GUNS, maxTier, (t) => tailDamage(t, tailLevel)),
    tailLevel,
    shield: bestUpTo(SHIELD_CORES, maxTier, (s) => s.capacity + s.rechargePerSec * 3),
    power: bestUpTo(POWER_CORES, maxTier, (c) => c.outputPerSec),
    wings: [wing, wing],
  };
}

describe('tiers', () => {
  it('are written down once: Rustfall 1 up to the Null Citadel 6, the Far Rift 7', () => {
    expect(CAMPAIGN.map(worldTier)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(worldTier('far-rift')).toBe(7);
    expect(SUPERNOVA_TIER).toBe(7);
    // The Junk Dimension can open after Frostline, so its parts are a treat from the next tier up
    expect(worldTier('junk-dimension')).toBe(3);
    expect(Object.keys(WORLD_TIERS).sort()).toEqual([...ALL_WORLDS, 'junk-dimension'].sort());
  });

  it('give every part a tier from the world that unlocks it', () => {
    const tier = (id: string) => tierOf(ITEMS.find((i) => i.id === id)!);
    expect(tier('nose.rivet-blaster')).toBe(1); // a starting part
    expect(tier('nose.scatter-pipe')).toBe(1);
    expect(tier('nose.nail-gun')).toBe(2);
    expect(tier('nose.thistle-blaster')).toBe(3);
    expect(tier('wing.vac-pup')).toBe(3); // the Junk Dimension
    expect(tier('nose.bubble-popper')).toBe(4);
    expect(tier('nose.cog-cannon')).toBe(6);
    expect(tier('nose.star-shower')).toBe(7); // Supernova's Hangar tier
    expect(tier('hull.rift-runner')).toBe(7);
  });
});

describe('the power curve', () => {
  it("each tier's best Nose Cannon clearly beats the last tier's best, at every power level", () => {
    for (let level = 1; level <= 11; level++) {
      const damage = (n: (typeof NOSE_CANNONS)[number]) => gunDamage(n.levels[level - 1]);
      for (const tier of TIERS.slice(1)) {
        const best = bestOfTier(NOSE_CANNONS, tier, damage)!;
        const last = bestOfTier(NOSE_CANNONS, tier - 1, damage)!;
        expect(best / last, `tier ${tier} power ${level}`).toBeGreaterThanOrEqual(CLEAR_STEP);
        // ...and every cannon of a tier beats the tier before's best (from tier 2 on, each tier's cannons are its best)
        for (const n of NOSE_CANNONS.filter((x) => tierOf(x) === tier)) expect(damage(n), `${n.id} power ${level}`).toBeGreaterThan(last);
      }
    }
  });

  it('every tier has a Nose Cannon, and every tier that sells a Tail Gun or Wingbot beats the last one', () => {
    for (const tier of TIERS) expect(bestOfTier(NOSE_CANNONS, tier, (n) => gunDamage(n.levels[0])), `tier ${tier}`).toBeDefined();
    const tailTiers = TIERS.filter((t) => bestOfTier(TAIL_GUNS, t, () => 1) !== undefined);
    expect(tailTiers.length).toBeGreaterThanOrEqual(3);
    for (let level = 1; level <= 11; level++) {
      for (let i = 1; i < tailTiers.length; i++) {
        const best = bestOfTier(TAIL_GUNS, tailTiers[i], (t) => tailDamage(t, level))!;
        const last = bestOfTier(TAIL_GUNS, tailTiers[i - 1], (t) => tailDamage(t, level))!;
        expect(best / last, `tail tier ${tailTiers[i]} power ${level}`).toBeGreaterThanOrEqual(CLEAR_STEP);
      }
    }
    for (const tier of TIERS.slice(1)) {
      const best = bestOfTier(WINGBOTS, tier, (w) => wingDamage(w.behavior))!;
      const last = bestOfTier(WINGBOTS, tier - 1, (w) => wingDamage(w.behavior))!;
      expect(best / last, `wingbot tier ${tier}`).toBeGreaterThanOrEqual(CLEAR_STEP);
    }
  });

  it('power levels never make a cannon or tail gun weaker, and power 11 is many times power 1', () => {
    for (const n of NOSE_CANNONS) {
      n.levels.forEach((w, i) => {
        if (i > 0) expect(gunDamage(w), `${n.id} power ${i + 1}`).toBeGreaterThan(gunDamage(n.levels[i - 1]));
      });
      expect(gunDamage(n.levels[10]) / gunDamage(n.levels[0]), n.id).toBeGreaterThan(8);
    }
    for (const t of TAIL_GUNS) {
      for (let level = 2; level <= 11; level++) expect(tailDamage(t, level), `${t.id} power ${level}`).toBeGreaterThan(tailDamage(t, level - 1));
    }
  });

  it("the Scatter Pipe is a tier 1 cannon: weaker than the tier's best (it hits everything, so each shot is weaker)", () => {
    const scatter = NOSE_CANNONS.find((n) => n.id === 'nose.scatter-pipe')!;
    for (let level = 1; level <= 11; level++) {
      const best = bestOfTier(NOSE_CANNONS, 1, (n) => gunDamage(n.levels[level - 1]))!;
      expect(gunDamage(scatter.levels[level - 1]) / best, `power ${level}`).toBeLessThanOrEqual(0.85);
    }
  });

  it('missiles have a real blast: 60% of a direct hit, and the Boom Tube blast grows to 130 wide', () => {
    for (const id of ['nose.boom-tube', 'nose.bubble-popper']) {
      for (const w of NOSE_CANNONS.find((n) => n.id === id)!.levels) {
        expect(w.missile, id).toBeDefined();
        expect(w.missile!.blastDamage / w.damage, id).toBeGreaterThanOrEqual(0.5);
        expect(w.missile!.blastDamage / w.damage, id).toBeLessThanOrEqual(0.7);
      }
    }
    const boom = NOSE_CANNONS.find((n) => n.id === 'nose.boom-tube')!.levels;
    expect(boom[0].missile!.blastRadius).toBeGreaterThanOrEqual(75);
    expect(boom[10].missile!.blastRadius).toBe(130);
    const mini = WINGBOTS.find((w) => w.id === 'wing.mini-boom')!.behavior;
    if (mini.kind !== 'boom') throw new Error('wrong kind');
    expect(mini.missile.blastDamage / mini.damage).toBeGreaterThanOrEqual(0.5);
  });
});

describe('Power Cores, prices and new parts', () => {
  it("every tier's best Power Core runs every Nose Cannon of that tier (or older) at every power level", () => {
    for (const tier of TIERS) {
      const core = bestUpTo(POWER_CORES, tier, (c) => c.outputPerSec);
      for (const n of NOSE_CANNONS.filter((x) => tierOf(x) <= tier)) {
        n.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `${core.id} vs ${n.id} power ${i + 1}`).toBeLessThanOrEqual(core.outputPerSec));
      }
    }
  });

  it('every world from Frostline to the Null Citadel sells a hull, a Shield Core and a Power Core, each a step up', () => {
    const steps: [Item[], (x: never) => number][] = [
      [HULLS, (h: (typeof HULLS)[number]) => h.armor + h.speed / 100],
      [SHIELD_CORES, (s: (typeof SHIELD_CORES)[number]) => s.capacity + s.rechargePerSec * 3],
      [POWER_CORES, (c: (typeof POWER_CORES)[number]) => c.outputPerSec],
    ];
    for (const [list, score] of steps) {
      for (const tier of [2, 3, 4, 5, 6]) {
        const best = bestOfTier(list, tier, score as (x: Item) => number);
        expect(best, `${list[0].slot} tier ${tier}`).toBeDefined();
        expect(best!, `${list[0].slot} tier ${tier}`).toBeGreaterThan(bestOfTier(list, tier - 1, score as (x: Item) => number)!);
      }
    }
  });

  it("prices climb with tier: everything in a tier's shop costs more than the tier before's", () => {
    const slots: ItemSlot[] = ['hull', 'nose', 'tail', 'shield', 'power', 'wing'];
    for (const slot of slots) {
      const forSale = ITEMS.filter((i) => i.slot === slot && i.price > 0 && i.unlock.kind !== 'start');
      for (const tier of TIERS.slice(1)) {
        const now = forSale.filter((i) => tierOf(i) === tier).map((i) => i.price);
        const before = forSale.filter((i) => tierOf(i) < tier).map((i) => i.price);
        if (now.length && before.length) expect(Math.min(...now), `${slot} tier ${tier}`).toBeGreaterThan(Math.max(...before));
      }
    }
  });

  it('adds the new parts at the END of their lists, and every list still fits in a save code', () => {
    expect(CATALOG.hulls.slice(-5)).toEqual(['hull.snow-owl', 'hull.tree-frog', 'hull.reef-ray', 'hull.neon-moth', 'hull.brass-beetle']);
    expect(CATALOG.noses.slice(-2)).toEqual(['nose.thistle-blaster', 'nose.bubble-popper']);
    expect(CATALOG.shields.at(-1)).toBe('shield.snow-globe');
    expect(CATALOG.powers.slice(-4)).toEqual(['power.firefly-jar', 'power.tide-turbine', 'power.arcade-reactor', 'power.mighty-mainspring']);
    // The old parts keep their numbers
    expect(CATALOG.hulls.slice(0, 4)).toEqual(['hull.scrapper', 'hull.dune-hopper', 'hull.tin-turtle', 'hull.rift-runner']);
    expect(CATALOG.noses.indexOf('nose.star-shower')).toBe(9);
    // 5 bits a part: 32 numbers (tails and Wingbots use 0 for "none")
    for (const list of [CATALOG.hulls, CATALOG.noses, CATALOG.shields, CATALOG.powers]) expect(list.length).toBeLessThan(32);
    for (const list of [CATALOG.tails, CATALOG.wings]) expect(list.length).toBeLessThan(31);
  });

  it('the legendary hull is still the toughest and zippiest', () => {
    const legend = HULLS.find((h) => h.id === 'hull.rift-runner')!;
    for (const h of HULLS) {
      expect(legend.armor, h.id).toBeGreaterThanOrEqual(h.armor);
      expect(legend.speed, h.id).toBeGreaterThanOrEqual(h.speed);
    }
  });
});

describe('toughness', () => {
  it('climbs world by world, starting at 1 in Rustfall', () => {
    expect(toughnessOf('rustfall')).toBe(1);
    for (let i = 1; i < ALL_WORLDS.length; i++) {
      expect(toughnessOf(ALL_WORLDS[i]), ALL_WORLDS[i]).toBeGreaterThan(toughnessOf(ALL_WORLDS[i - 1]));
    }
    expect(toughnessOf('junk-dimension')).toBe(toughnessOf('verdance')); // the same tier
    expect(toughnessOf('somewhere-new')).toBe(1);
    expect(Object.keys(TOUGHNESS).sort()).toEqual(Object.keys(WORLD_TIERS).sort());
  });

  it('in Supernova, every world is at least as tough as the Null Citadel', () => {
    expect(SUPERNOVA_TOUGHNESS).toBe(toughnessOf('null-citadel'));
    for (const w of CAMPAIGN) expect(toughnessFor(w, true), w).toBe(SUPERNOVA_TOUGHNESS);
    expect(toughnessFor('far-rift', true)).toBe(toughnessOf('far-rift'));
    for (const w of CAMPAIGN) expect(toughnessFor(w, false), w).toBe(toughnessOf(w));
  });

  it("matches what the level uses: Cadet or Ace (and Supernova's own multiplier) times the world's toughness", () => {
    for (const d of DIFFICULTIES) {
      for (const supernova of [false, true]) {
        for (const w of ALL_WORLDS) {
          const inLevel = difficultyFor(d, supernova).enemyArmor * toughnessFor(w, supernova);
          expect(robotArmorMult(w, DIFFICULTY[d].enemyArmor, supernova), `${d} ${w} ${supernova}`).toBeCloseTo(inLevel, 9);
        }
      }
    }
  });
});

describe('Ship Power', () => {
  const starter = (d: DifficultyId) => newProfile(1, 'Test', 'hero-1', d).loadout;

  it('adds up damage, armor, shield and energy into one whole number', () => {
    const power = shipPowerOf(starter('ace'));
    expect(Number.isInteger(power.total)).toBe(true);
    expect(power.total).toBe(Math.round(power.damage + power.armor + power.shield + power.energy));
    expect(power.damage).toBeCloseTo(14); // the Rivet Blaster at power 1: 7 volleys of 2 rivets
    expect(newShipPower('ace')).toBe(power.total);
  });

  it('goes up with every upgrade', () => {
    const base = starter('ace');
    const before = shipPowerOf(base).total;
    const upgrades = [
      { ...base, noseLevel: 2 },
      { ...base, nose: 'nose.nail-gun' },
      { ...base, nose: 'nose.thistle-blaster' },
      { ...base, hull: 'hull.snow-owl' },
      { ...base, shield: 'shield.hubcap' },
      { ...base, power: 'power.dynamo' },
      { ...base, tail: 'tail.back-blaster' },
      { ...base, wingL: 'wing.buzz-drone' },
    ];
    for (const better of upgrades) expect(shipPowerOf(better).total, JSON.stringify(better)).toBeGreaterThan(before);
    // A later world's cannon beats an earlier one at the same power level
    expect(shipPowerOf({ ...base, nose: 'nose.cog-cannon', power: 'power.mighty-mainspring' }).total).toBeGreaterThan(
      shipPowerOf({ ...base, nose: 'nose.neon-noodle', power: 'power.mighty-mainspring' }).total,
    );
  });

  it("counts the guns for less when the Power Core can't keep up", () => {
    const hungry = { ...gearedShip(6, 11), tail: null };
    const fed = shipPower(hungry).damage;
    const starved = shipPower({ ...hungry, power: POWER_CORES[0] }).damage;
    expect(starved).toBeLessThan(fed);
  });

  it('green from 90% of the suggestion, yellow from 60%, red below', () => {
    expect(READY_AT).toBe(0.9);
    expect(TOUGH_AT).toBe(0.6);
    expect(readiness(90, 100)).toBe('ready');
    expect(readiness(89, 100)).toBe('tough');
    expect(readiness(60, 100)).toBe('tough');
    expect(readiness(59, 100)).toBe('upgrade');
  });
});

describe('suggested power for each world', () => {
  it('climbs world by world, on Cadet and Ace, in the campaign and in Supernova', () => {
    for (const d of DIFFICULTIES) {
      for (const supernova of [false, true]) {
        for (let i = 1; i < ALL_WORLDS.length; i++) {
          const now = suggestedPower(ALL_WORLDS[i], d, supernova);
          expect(now, `${d} ${supernova} ${ALL_WORLDS[i]}`).toBeGreaterThan(suggestedPower(ALL_WORLDS[i - 1], d, supernova));
        }
      }
    }
  });

  it('asks more of Aces than Cadets, and more in Supernova', () => {
    for (const w of ALL_WORLDS.slice(1)) {
      expect(suggestedPower(w, 'ace', false), w).toBeGreaterThan(suggestedPower(w, 'cadet', false));
      expect(suggestedPower(w, 'ace', true), w).toBeGreaterThan(suggestedPower(w, 'ace', false));
    }
  });

  it('a brand-new ship is ready for Rustfall, but must upgrade before Frostline and after', () => {
    for (const d of DIFFICULTIES) {
      const ship = newShipPower(d);
      expect(readiness(ship, suggestedPower('rustfall', d, false)), d).toBe('ready');
      for (const w of CAMPAIGN.slice(1)) expect(readiness(ship, suggestedPower(w, d, false)), `${d} ${w}`).toBe('upgrade');
    }
  });

  it("on Ace: the last world's best gear at power 5 is ready, gear from two worlds back is not", () => {
    for (const w of CAMPAIGN.slice(1)) {
      const tier = worldTier(w);
      const suggested = suggestedPower(w, 'ace', false);
      expect(readiness(shipPower(gearedShip(tier - 1, 5)).total, suggested), w).toBe('ready');
      if (tier >= 3) expect(readiness(shipPower(gearedShip(tier - 2, 5)).total, suggested), w).toBe('tough');
    }
  });

  it("Supernova: the Null Citadel's best gear, well powered up, is ready for the campaign worlds; the Far Rift needs more", () => {
    const citadelGear = shipPower(gearedShip(6, 8)).total;
    for (const w of CAMPAIGN) expect(readiness(citadelGear, suggestedPower(w, 'ace', true)), w).toBe('ready');
    expect(readiness(shipPower(gearedShip(6, 5)).total, suggestedPower('far-rift', 'ace', true))).not.toBe('ready');
    expect(readiness(shipPower(gearedShip(7, 8)).total, suggestedPower('far-rift', 'ace', true))).toBe('ready');
  });
});
