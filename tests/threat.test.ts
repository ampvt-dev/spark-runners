/**
 * WORLD THREAT (src/systems/toughness.ts): every world's robots are more
 * dangerous than the last, and keep up with the gear its shop sells.
 * (Playtest, Dec 2026: "there is no progression of enemy strength".)
 */
import { describe, expect, it } from 'vitest';
import { DIFFICULTY } from '../src/data/difficulty';
import { HULLS } from '../src/data/hulls';
import { SHIELD_CORES } from '../src/data/cores';
import { WORLD_TIERS, worldTier } from '../src/data/tiers';
import { tierOf } from '../src/systems/power';
import { CADET_THREAT, THREAT, threatFor, toughnessOf, withThreat, type WorldThreat } from '../src/systems/toughness';
import { HEAT_PEAK, HEAT_START, heatAt } from '../src/systems/endless';

const CAMPAIGN = ['rustfall', 'frostline', 'verdance', 'coral-deep', 'neon-bazaar', 'null-citadel'];
const ALL_WORLDS = [...CAMPAIGN, 'far-rift'];
const FIELDS: (keyof WorldThreat)[] = ['armor', 'punch', 'fireRate', 'bulletSpeed', 'robotSpeed'];

describe('world threat', () => {
  it('has a row for every world, and Rustfall is the robots as written', () => {
    expect(Object.keys(THREAT).sort()).toEqual(Object.keys(WORLD_TIERS).sort());
    for (const f of FIELDS) expect(THREAT.rustfall[f], f).toBe(1);
    expect(THREAT['junk-dimension']).toEqual(THREAT.verdance); // the same tier
  });

  it('climbs in every way, world by world', () => {
    for (let i = 1; i < ALL_WORLDS.length; i++) {
      for (const f of FIELDS) {
        expect(THREAT[ALL_WORLDS[i]][f], `${ALL_WORLDS[i]} ${f}`).toBeGreaterThan(THREAT[ALL_WORLDS[i - 1]][f]);
      }
    }
  });

  it('grows armor about as fast as the gear (each tier about 1.5 times the last)', () => {
    for (let i = 1; i < ALL_WORLDS.length; i++) {
      const step = toughnessOf(ALL_WORLDS[i]) / toughnessOf(ALL_WORLDS[i - 1]);
      expect(step, ALL_WORLDS[i]).toBeGreaterThanOrEqual(1.35);
      expect(step, ALL_WORLDS[i]).toBeLessThanOrEqual(1.55);
    }
  });

  it('makes getting hit matter: in the Null Citadel, its best gear takes fewer hits than the starter ship in Rustfall', () => {
    /** Hits an Ace can take with the best hull and shield up to this world's tier. */
    const hitsToEmpty = (world: string) => {
      const tier = worldTier(world);
      const hull = Math.max(...HULLS.filter((h) => tierOf(h) <= tier).map((h) => h.armor));
      const shield = Math.max(...SHIELD_CORES.filter((s) => tierOf(s) <= tier).map((s) => s.capacity));
      return (hull + shield) / THREAT[world].punch;
    };
    expect(hitsToEmpty('null-citadel')).toBeLessThan(hitsToEmpty('rustfall'));
    expect(hitsToEmpty('far-rift')).toBeLessThan(hitsToEmpty('null-citadel'));
  });

  it('keeps bullets dodgeable: never more than 1.25 times as fast, or 1.5 times as often', () => {
    for (const w of ALL_WORLDS) {
      expect(THREAT[w].bulletSpeed, w).toBeLessThanOrEqual(1.25);
      expect(THREAT[w].fireRate, w).toBeLessThanOrEqual(1.5);
    }
  });

  it('is gentler for Cadets: half the growth in punch, fire rate and speed, the same armor', () => {
    expect(CADET_THREAT).toBe(0.5);
    const ace = threatFor('null-citadel', 'ace', false);
    const cadet = threatFor('null-citadel', 'cadet', false);
    expect(ace).toEqual(THREAT['null-citadel']);
    expect(cadet.armor).toBe(ace.armor);
    expect(cadet.punch).toBeCloseTo(1 + (ace.punch - 1) / 2);
    expect(cadet.fireRate).toBeCloseTo(1 + (ace.fireRate - 1) / 2);
    expect(threatFor('rustfall', 'cadet', false)).toEqual(THREAT.rustfall);
  });

  it('in Supernova, every world is at least as dangerous as the Null Citadel', () => {
    for (const w of CAMPAIGN) expect(threatFor(w, 'ace', true), w).toEqual(THREAT['null-citadel']);
    expect(threatFor('far-rift', 'ace', true)).toEqual(THREAT['far-rift']);
  });

  it('treats a world it does not know as Rustfall', () => {
    expect(threatFor('somewhere-new', 'ace', false)).toEqual(THREAT.rustfall);
  });

  it('folds into a difficulty: punch, fire rate and speeds multiply; armor and everything else stay', () => {
    const t = THREAT['coral-deep'];
    const d = withThreat(DIFFICULTY.ace, t);
    expect(d.punch).toBeCloseTo(DIFFICULTY.ace.punch * t.punch);
    expect(d.enemyFireRate).toBeCloseTo(DIFFICULTY.ace.enemyFireRate * t.fireRate);
    expect(d.bulletSpeed).toBeCloseTo(DIFFICULTY.ace.bulletSpeed * t.bulletSpeed);
    expect(d.robotSpeed).toBeCloseTo(DIFFICULTY.ace.robotSpeed * t.robotSpeed);
    expect(d.enemyArmor).toBe(DIFFICULTY.ace.enemyArmor); // armor comes from toughnessFor, as each robot arrives
    expect(d.scrapMult).toBe(DIFFICULTY.ace.scrapMult);
  });
});

describe('Endless punch', () => {
  it('starts harder-hitting than Rustfall and climbs with heat, more for Aces', () => {
    expect(HEAT_START.punch).toBeGreaterThan(1);
    expect(HEAT_PEAK.ace.punch).toBeGreaterThan(HEAT_PEAK.cadet.punch);
    expect(HEAT_PEAK.cadet.punch).toBeGreaterThan(HEAT_START.punch);
    expect(heatAt(0, 'ace').punch).toBe(HEAT_START.punch);
    expect(heatAt(10_000, 'ace').punch).toBe(HEAT_PEAK.ace.punch);
  });
});
