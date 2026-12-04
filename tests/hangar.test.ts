import { describe, expect, it } from 'vitest';
import { newProfile } from '../src/systems/save';
import {
  buyItem,
  buyPowerLevel,
  nextPowerCost,
  powerSellValue,
  sellItem,
  sellPowerLevel,
  tradeInValue,
} from '../src/systems/hangar';
import { getItem, getNoseCannon, getTailGun } from '../src/data/registry';

const ace = () => newProfile(1, 'Mo', 'hero-1', 'ace');

describe('buying parts', () => {
  it('spends scrap and equips the part', () => {
    const p = ace();
    p.scrap = 1000;
    const result = buyItem(p, 'nose', getItem('nose.scatter-pipe'), 1);
    expect(result).toEqual({ ok: true, spent: 500, refunded: 0 });
    expect(p.scrap).toBe(500);
    expect(p.loadout.nose).toBe('nose.scatter-pipe');
    expect(p.paid.nose).toBe(500);
  });

  it('says no without enough scrap, and changes nothing', () => {
    const p = ace();
    p.scrap = 100;
    const before = JSON.stringify(p);
    expect(buyItem(p, 'nose', getItem('nose.scatter-pipe'), 1)).toEqual({ ok: false, reason: 'scrap' });
    expect(JSON.stringify(p)).toBe(before);
  });

  it('gives Cadets their discount', () => {
    const p = newProfile(1, 'Kit', 'hero-2', 'cadet');
    p.scrap = 1000;
    buyItem(p, 'nose', getItem('nose.scatter-pipe'), 0.75);
    expect(p.scrap).toBe(625);
    expect(p.paid.nose).toBe(375);
  });

  it("won't buy what you already have, or put a part in the wrong slot", () => {
    const p = ace();
    p.scrap = 5000;
    expect(buyItem(p, 'nose', getItem('nose.rivet-blaster'), 1)).toEqual({ ok: false, reason: 'owned' });
    expect(buyItem(p, 'shield', getItem('nose.scatter-pipe'), 1)).toEqual({ ok: false, reason: 'wrong-slot' });
  });

  it('lets a Wingbot go in either wing', () => {
    const p = ace();
    p.scrap = 1000;
    expect(buyItem(p, 'wingL', getItem('wing.buzz-drone'), 1).ok).toBe(true);
    expect(buyItem(p, 'wingR', getItem('wing.buzz-drone'), 1).ok).toBe(true);
    expect(p.scrap).toBe(300);
  });
});

describe('trade-ins', () => {
  it('trades in the old part for 75% of what you paid', () => {
    const p = ace();
    p.scrap = 2000;
    buyItem(p, 'nose', getItem('nose.scatter-pipe'), 1); // 2000 → 1500
    const result = buyItem(p, 'nose', getItem('nose.bolt-driver'), 1); // +375 back, −1100
    expect(result).toEqual({ ok: true, spent: 1100, refunded: 375 });
    expect(p.scrap).toBe(775);
  });

  it('counts the trade-in when checking if you can afford it', () => {
    const p = ace();
    p.scrap = 500;
    buyItem(p, 'nose', getItem('nose.scatter-pipe'), 1); // scrap 0, trade-in worth 375
    p.scrap = 725;
    expect(buyItem(p, 'nose', getItem('nose.bolt-driver'), 1).ok).toBe(true); // 725 + 375 = 1100
    expect(p.scrap).toBe(0);
  });

  it('refunds power levels too, and the new cannon starts at level 1', () => {
    const p = ace();
    p.scrap = 1000;
    const rivet = getNoseCannon('nose.rivet-blaster');
    buyPowerLevel(p, 'nose', rivet, 1); // 100
    buyPowerLevel(p, 'nose', rivet, 1); // 150
    expect(p.loadout.noseLevel).toBe(3);
    expect(tradeInValue(p, 'nose')).toBe(187); // floor(250 × 0.75)
    buyItem(p, 'nose', getItem('nose.scatter-pipe'), 1);
    expect(p.loadout.noseLevel).toBe(1);
    expect(p.scrap).toBe(1000 - 250 + 187 - 500);
    expect(Object.keys(p.paid)).toEqual(['nose']);
  });

  it('starter parts trade in for nothing (they were free)', () => {
    const p = ace();
    expect(tradeInValue(p, 'power')).toBe(0);
  });
});

describe('selling', () => {
  it('sells a Tail Gun or Wingbot and empties the slot', () => {
    const p = ace();
    p.scrap = 1000;
    buyItem(p, 'tail', getItem('tail.back-blaster'), 1);
    buyPowerLevel(p, 'tail', getTailGun('tail.back-blaster'), 1); // 90
    expect(sellItem(p, 'tail')).toEqual({ ok: true, spent: 0, refunded: 292 }); // floor(390 × 0.75)
    expect(p.loadout.tail).toBeNull();
    expect(p.loadout.tailLevel).toBe(1);
    expect(p.scrap).toBe(1000 - 390 + 292);
  });

  it("won't sell a part the ship needs, or an empty slot", () => {
    const p = ace();
    expect(sellItem(p, 'nose')).toEqual({ ok: false, reason: 'required' });
    expect(sellItem(p, 'hull')).toEqual({ ok: false, reason: 'required' });
    expect(sellItem(p, 'wingL')).toEqual({ ok: false, reason: 'empty' });
  });
});

describe('power levels', () => {
  it('buys up to 11 and no further', () => {
    const p = ace();
    p.scrap = 100000;
    const rivet = getNoseCannon('nose.rivet-blaster');
    for (let i = 0; i < 10; i++) expect(buyPowerLevel(p, 'nose', rivet, 1).ok).toBe(true);
    expect(p.loadout.noseLevel).toBe(11);
    expect(nextPowerCost(p, 'nose', rivet, 1)).toBeNull();
    expect(buyPowerLevel(p, 'nose', rivet, 1)).toEqual({ ok: false, reason: 'max' });
  });

  it('sells the top level back for 75% of what it cost', () => {
    const p = ace();
    p.scrap = 1000;
    const rivet = getNoseCannon('nose.rivet-blaster');
    buyPowerLevel(p, 'nose', rivet, 1); // 100
    buyPowerLevel(p, 'nose', rivet, 1); // 150
    expect(powerSellValue(p, 'nose')).toBe(112);
    expect(sellPowerLevel(p, 'nose')).toEqual({ ok: true, spent: 0, refunded: 112 });
    expect(p.loadout.noseLevel).toBe(2);
    expect(p.scrap).toBe(1000 - 250 + 112);
  });

  it("can't go below level 1, or power up an empty Tail Gun slot", () => {
    const p = ace();
    p.scrap = 1000;
    expect(sellPowerLevel(p, 'nose')).toEqual({ ok: false, reason: 'min' });
    expect(buyPowerLevel(p, 'tail', getTailGun('tail.back-blaster'), 1)).toEqual({ ok: false, reason: 'empty' });
  });

  it('refunds what you actually paid, even if the price changed', () => {
    const p = newProfile(1, 'Kit', 'hero-2', 'cadet');
    p.scrap = 1000;
    const rivet = getNoseCannon('nose.rivet-blaster');
    buyPowerLevel(p, 'nose', rivet, 0.75); // paid 75
    p.difficulty = 'ace'; // switching difficulty can't make money
    expect(powerSellValue(p, 'nose')).toBe(56);
  });
});
