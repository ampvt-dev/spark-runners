import { describe, expect, it } from 'vitest';
import { CLEAR_BONUS, NO_HIT_BONUS, payout, powerLevelCost, scrapAfterFail, scrapPickups, shopPrice, starExtraScrap } from '../src/systems/economy';

describe('scrap', () => {
  it('splits a robot\'s scrap into pickups', () => {
    expect(scrapPickups(5)).toEqual({ big: 0, small: 1 });
    expect(scrapPickups(15)).toEqual({ big: 0, small: 3 });
    expect(scrapPickups(40)).toEqual({ big: 1, small: 3 });
    expect(scrapPickups(0)).toEqual({ big: 0, small: 0 });
    expect(scrapPickups(7)).toEqual({ big: 0, small: 2 }); // never rounds scrap away
  });

  it('Cadets keep all their scrap when the ship goes down, Aces keep half', () => {
    expect(scrapAfterFail(120, 1)).toBe(120);
    expect(scrapAfterFail(125, 0.5)).toBe(62);
  });

  it('pays bonuses only for a cleared level', () => {
    expect(payout({ collected: 200, cleared: true, armorLost: false })).toEqual({
      collected: 200, clearBonus: CLEAR_BONUS, noHitBonus: NO_HIT_BONUS, starBonus: 0, total: 200 + CLEAR_BONUS + NO_HIT_BONUS,
    });
    expect(payout({ collected: 200, cleared: true, armorLost: true }).total).toBe(200 + CLEAR_BONUS);
    expect(payout({ collected: 80, cleared: false, armorLost: false }).total).toBe(80);
  });
});

describe('scrap from Star levels', () => {
  it('grows the clear bonus about 25% a star (to a tidy 5), but not the no-hit bonus', () => {
    const bonus = (stars: number) => payout({ collected: 0, cleared: true, armorLost: false, stars });
    expect([0, 1, 2, 3].map((n) => bonus(n).clearBonus)).toEqual([50, 65, 75, 90]);
    expect(bonus(3).noHitBonus).toBe(NO_HIT_BONUS);
  });

  it('pays the one-time star bonus only for a new star on a cleared level', () => {
    const first = payout({ collected: 300, cleared: true, armorLost: true, stars: 2, newStar: true });
    expect(first.starBonus).toBe(200);
    expect(first.total).toBe(300 + 75 + 200);
    expect(payout({ collected: 300, cleared: true, armorLost: true, stars: 2, newStar: false }).starBonus).toBe(0);
    expect(payout({ collected: 300, cleared: false, armorLost: true, stars: 2, newStar: true }).total).toBe(300);
    expect(payout({ collected: 300, cleared: true, armorLost: true, stars: 0, newStar: true }).starBonus).toBe(0);
  });

  it('works out about how much more a Star level paid than a normal go', () => {
    // Star 1: robots dropped 500 instead of 400, the clear bonus is 65 instead of 50, and the first-time 100
    const pay = payout({ collected: 500, cleared: true, armorLost: true, stars: 1, newStar: true });
    expect(starExtraScrap(pay, 1)).toBe(100 + 15 + 100);
    expect(starExtraScrap(payout({ collected: 600, cleared: true, armorLost: false, stars: 2 }), 2)).toBe(200 + 25);
    expect(starExtraScrap(payout({ collected: 600, cleared: true, armorLost: false }), 0)).toBe(0);
  });
});

describe('prices', () => {
  it('applies the difficulty discount and rounds to 5', () => {
    expect(shopPrice(500, 1)).toBe(500);
    expect(shopPrice(500, 0.75)).toBe(375);
    expect(shopPrice(350, 0.75)).toBe(265); // 262.5 → 265
    expect(shopPrice(0, 0.75)).toBe(0);
  });

  it('makes power levels steeper near 11', () => {
    const costs = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((lvl) => powerLevelCost(100, lvl, 1));
    expect(costs[0]).toBe(100);
    expect(costs[9]).toBe(1500);
    for (let i = 1; i < costs.length; i++) expect(costs[i]).toBeGreaterThan(costs[i - 1]);
    expect(() => powerLevelCost(100, 12, 1)).toThrow();
    expect(() => powerLevelCost(100, 1, 1)).toThrow();
  });
});
