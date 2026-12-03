import { describe, expect, it } from 'vitest';
import { CLEAR_BONUS, NO_HIT_BONUS, payout, scrapAfterFail, scrapPickups } from '../src/systems/economy';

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
      collected: 200, clearBonus: CLEAR_BONUS, noHitBonus: NO_HIT_BONUS, total: 200 + CLEAR_BONUS + NO_HIT_BONUS,
    });
    expect(payout({ collected: 200, cleared: true, armorLost: true }).total).toBe(200 + CLEAR_BONUS);
    expect(payout({ collected: 80, cleared: false, armorLost: false }).total).toBe(80);
  });
});
