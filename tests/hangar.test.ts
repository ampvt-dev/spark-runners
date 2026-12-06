/**
 * THE GARAGE (src/systems/hangar.ts): you keep every part you buy, swapping
 * is free, and each gun keeps its own power level. Nothing is ever sold or
 * traded in, so trying a part can never lose scrap.
 */
import { describe, expect, it } from 'vitest';
import { newProfile } from '../src/systems/save';
import {
  buyItem,
  buyPowerLevel,
  equipItem,
  gunLevel,
  nextPowerCost,
  ownsPart,
  shipCost,
  unequipItem,
} from '../src/systems/hangar';
import { getItem, getNoseCannon, getTailGun } from '../src/data/registry';

const ace = () => newProfile(1, 'Mo', 'hero-1', 'ace');
const cadet = () => newProfile(1, 'Kit', 'hero-2', 'cadet');
const rivet = getNoseCannon('nose.rivet-blaster');
const scatter = getNoseCannon('nose.scatter-pipe');
const backBlaster = getTailGun('tail.back-blaster');

describe('a new pilot', () => {
  it('owns the starter ship', () => {
    const p = ace();
    expect(p.partsOwned).toEqual(['hull.scrapper', 'nose.rivet-blaster', 'shield.tin-dome', 'power.battery-can']);
    expect(p.gunLevels).toEqual({});
  });

  it("owns free parts too (everybody does), and a Cadet's starting Dynamo", () => {
    const p = cadet();
    expect(ownsPart(p, getItem('power.dynamo'))).toBe(true); // a Cadet starts with it
    expect(ownsPart(p, getItem('power.battery-can'))).toBe(true); // free
    expect(ownsPart(ace(), getItem('power.dynamo'))).toBe(false); // an Ace buys it
    expect(ownsPart(p, getItem('nose.scatter-pipe'))).toBe(false);
  });
});

describe('buying parts', () => {
  it('spends scrap, keeps the part in the garage, and bolts it on', () => {
    const p = ace();
    p.scrap = 1000;
    expect(buyItem(p, 'nose', scatter, 1)).toEqual({ ok: true, spent: 500 });
    expect(p.scrap).toBe(500);
    expect(p.loadout.nose).toBe('nose.scatter-pipe');
    expect(p.partsOwned).toContain('nose.scatter-pipe');
    expect(p.partsOwned).toContain('nose.rivet-blaster'); // the old cannon is still yours
  });

  it('says no without enough scrap, and changes nothing', () => {
    const p = ace();
    p.scrap = 100;
    const before = JSON.stringify(p);
    expect(buyItem(p, 'nose', scatter, 1)).toEqual({ ok: false, reason: 'scrap' });
    expect(JSON.stringify(p)).toBe(before);
  });

  it('gives Cadets their discount', () => {
    const p = cadet();
    p.scrap = 1000;
    buyItem(p, 'nose', scatter, 0.75);
    expect(p.scrap).toBe(625);
  });

  it("won't let you buy a part you already own (even one in the garage), or put one in the wrong slot", () => {
    const p = ace();
    p.scrap = 5000;
    expect(buyItem(p, 'nose', rivet, 1)).toEqual({ ok: false, reason: 'owned' });
    buyItem(p, 'nose', scatter, 1);
    equipItem(p, 'nose', rivet);
    expect(buyItem(p, 'nose', scatter, 1)).toEqual({ ok: false, reason: 'owned' });
    expect(buyItem(p, 'shield', scatter, 1)).toEqual({ ok: false, reason: 'wrong-slot' });
    expect(p.scrap).toBe(4500); // paid once
  });

  it('never gives scrap back: the pile only goes down when you buy something', () => {
    const p = ace();
    p.scrap = 2000;
    buyItem(p, 'nose', scatter, 1); // −500
    const result = buyItem(p, 'nose', getItem('nose.bolt-driver'), 1); // −1100, nothing traded in
    expect(result).toEqual({ ok: true, spent: 1100 });
    expect(p.scrap).toBe(400);
  });
});

describe('swapping parts you own', () => {
  it('is free, back and forth, as often as you like', () => {
    const p = ace();
    p.scrap = 1000;
    buyItem(p, 'nose', scatter, 1);
    for (let i = 0; i < 5; i++) {
      expect(equipItem(p, 'nose', rivet)).toEqual({ ok: true, spent: 0 });
      expect(p.loadout.nose).toBe('nose.rivet-blaster');
      expect(equipItem(p, 'nose', scatter)).toEqual({ ok: true, spent: 0 });
      expect(p.loadout.nose).toBe('nose.scatter-pipe');
    }
    expect(p.scrap).toBe(500);
  });

  it("won't bolt on a part you don't own, one that's already on, or one for another slot", () => {
    const p = ace();
    expect(equipItem(p, 'nose', scatter)).toEqual({ ok: false, reason: 'not-owned' });
    expect(equipItem(p, 'nose', rivet)).toEqual({ ok: false, reason: 'equipped' });
    expect(equipItem(p, 'tail', rivet)).toEqual({ ok: false, reason: 'wrong-slot' });
  });

  it('bolts on a free part without buying it', () => {
    const p = cadet(); // starts with the Dynamo
    expect(equipItem(p, 'power', getItem('power.battery-can'))).toEqual({ ok: true, spent: 0 });
    expect(p.loadout.power).toBe('power.battery-can');
    expect(p.partsOwned).toContain('power.battery-can');
  });

  it('lets one Wingbot ride on either wing, or both', () => {
    const p = ace();
    p.scrap = 1000;
    const drone = getItem('wing.buzz-drone');
    expect(buyItem(p, 'wingL', drone, 1).ok).toBe(true);
    expect(buyItem(p, 'wingR', drone, 1)).toEqual({ ok: false, reason: 'owned' }); // no need to buy it twice
    expect(equipItem(p, 'wingR', drone)).toEqual({ ok: true, spent: 0 });
    expect([p.loadout.wingL, p.loadout.wingR]).toEqual(['wing.buzz-drone', 'wing.buzz-drone']);
    expect(p.scrap).toBe(650);
  });

  it('takes the Tail Gun or a Wingbot off, and keeps it in the garage', () => {
    const p = ace();
    p.scrap = 1000;
    buyItem(p, 'tail', backBlaster, 1);
    expect(unequipItem(p, 'tail')).toEqual({ ok: true, spent: 0 });
    expect(p.loadout.tail).toBeNull();
    expect(ownsPart(p, backBlaster)).toBe(true);
    expect(equipItem(p, 'tail', backBlaster).ok).toBe(true);
    expect(p.scrap).toBe(700);
  });

  it("won't take off a part the ship needs, or empty an empty slot", () => {
    const p = ace();
    expect(unequipItem(p, 'nose')).toEqual({ ok: false, reason: 'required' });
    expect(unequipItem(p, 'hull')).toEqual({ ok: false, reason: 'required' });
    expect(unequipItem(p, 'wingL')).toEqual({ ok: false, reason: 'empty' });
  });
});

describe('power levels stay with each gun', () => {
  it('a Nose Cannon powered to 6 is still at 6 when you swap back to it', () => {
    const p = ace();
    p.scrap = 100000;
    for (let i = 0; i < 5; i++) buyPowerLevel(p, 'nose', rivet, 1);
    expect(p.loadout.noseLevel).toBe(6);
    buyItem(p, 'nose', scatter, 1);
    expect(p.loadout.noseLevel).toBe(1); // the new cannon starts at 1
    buyPowerLevel(p, 'nose', scatter, 1);
    expect(gunLevel(p, 'nose', 'nose.rivet-blaster')).toBe(6); // resting in the garage
    equipItem(p, 'nose', rivet);
    expect(p.loadout.noseLevel).toBe(6);
    equipItem(p, 'nose', scatter);
    expect(p.loadout.noseLevel).toBe(2);
    expect(p.gunLevels).toEqual({ 'nose.rivet-blaster': 6 }); // only guns in the garage are listed
  });

  it('a Tail Gun keeps its level too, even when it comes off the ship', () => {
    const p = ace();
    p.scrap = 100000;
    buyItem(p, 'tail', backBlaster, 1);
    for (let i = 0; i < 3; i++) buyPowerLevel(p, 'tail', backBlaster, 1);
    unequipItem(p, 'tail');
    expect(p.loadout.tailLevel).toBe(1);
    expect(gunLevel(p, 'tail', 'tail.back-blaster')).toBe(4);
    equipItem(p, 'tail', backBlaster);
    expect(p.loadout.tailLevel).toBe(4);
  });

  it('swapping never costs or gives scrap, whatever the levels', () => {
    const p = ace();
    p.scrap = 100000;
    for (let i = 0; i < 4; i++) buyPowerLevel(p, 'nose', rivet, 1);
    buyItem(p, 'nose', scatter, 1);
    const scrap = p.scrap;
    equipItem(p, 'nose', rivet);
    equipItem(p, 'nose', scatter);
    expect(p.scrap).toBe(scrap);
  });
});

describe('buying power levels', () => {
  it('buys up to 11 and no further', () => {
    const p = ace();
    p.scrap = 100000;
    for (let i = 0; i < 10; i++) expect(buyPowerLevel(p, 'nose', rivet, 1).ok).toBe(true);
    expect(p.loadout.noseLevel).toBe(11);
    expect(nextPowerCost(p, 'nose', rivet, 1)).toBeNull();
    expect(buyPowerLevel(p, 'nose', rivet, 1)).toEqual({ ok: false, reason: 'max' });
  });

  it('spends the power price (with the Cadet discount)', () => {
    const p = cadet();
    p.scrap = 1000;
    expect(buyPowerLevel(p, 'nose', rivet, 0.75)).toEqual({ ok: true, spent: 75 });
    expect(p.scrap).toBe(925);
  });

  it("says no without enough scrap, for an empty Tail Gun slot, or for a gun that isn't on the ship", () => {
    const p = ace();
    p.scrap = 10;
    expect(buyPowerLevel(p, 'nose', rivet, 1)).toEqual({ ok: false, reason: 'scrap' });
    p.scrap = 1000;
    expect(buyPowerLevel(p, 'tail', backBlaster, 1)).toEqual({ ok: false, reason: 'empty' });
    expect(buyPowerLevel(p, 'nose', scatter, 1)).toEqual({ ok: false, reason: 'wrong-slot' });
    expect(p.scrap).toBe(1000);
  });
});

describe("what the ship is worth (it picks the ship's look)", () => {
  it('counts the parts on the ship and their power levels, at your prices', () => {
    const p = ace();
    p.scrap = 5000;
    buyItem(p, 'nose', scatter, 1);
    buyPowerLevel(p, 'nose', scatter, 1);
    buyPowerLevel(p, 'nose', scatter, 1);
    expect(shipCost(p.loadout, 'ace')).toEqual({ nose: 500, 'nose+2': 120, 'nose+3': 180 });
    expect(shipCost(p.loadout, 'cadet')).toEqual({ nose: 375, 'nose+2': 90, 'nose+3': 135 });
  });

  it("doesn't count parts resting in the garage", () => {
    const p = ace();
    p.scrap = 5000;
    buyItem(p, 'nose', scatter, 1);
    equipItem(p, 'nose', rivet);
    expect(shipCost(p.loadout, 'ace')).toEqual({}); // the Rivet Blaster was free
  });

  it('counts the parts you started with as free', () => {
    expect(shipCost(cadet().loadout, 'cadet')).toEqual({}); // a Cadet's Dynamo
    const p = ace();
    p.loadout.power = 'power.dynamo';
    expect(shipCost(p.loadout, 'ace')).toEqual({ power: 400 }); // an Ace paid for it
  });
});
