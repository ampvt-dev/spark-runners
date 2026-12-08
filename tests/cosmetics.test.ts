import { describe, expect, it } from 'vitest';
import { COSMETICS, DECALS, getCosmetic, PAINTS, STARTER_PAINT } from '../src/data/cosmetics';
import { getAsset } from '../src/data/assets';
import { HULLS } from '../src/data/hulls';
import { newProfile } from '../src/systems/save';
import { shipCost } from '../src/systems/hangar';
import {
  buyCosmetic,
  canAffordCosmetic,
  cosmeticPrice,
  equipCosmetic,
  isWorn,
  ownedCosmetics,
  ownsCosmetic,
  unequipDecal,
  wornDecal,
  wornPaint,
} from '../src/systems/cosmetics';

const ace = () => newProfile(1, 'Mo', 'hero-1', 'ace');
const cadet = () => newProfile(2, 'Kit', 'hero-2', 'cadet');

describe('the paint and sticker lists', () => {
  it('starts with the free amber paint, which every new pilot wears', () => {
    expect(PAINTS[0].id).toBe(STARTER_PAINT);
    expect(PAINTS[0].price).toBe(0);
    expect(ace().loadout.paint).toBe(STARTER_PAINT);
  });

  it('charges scrap for everything else (except the ones you can only earn)', () => {
    for (const c of COSMETICS.filter((c) => c.id !== STARTER_PAINT && !c.earn)) expect(c.price, c.id).toBeGreaterThan(0);
  });

  it('names ids by kind, with no repeats', () => {
    for (const p of PAINTS) expect(p.id.startsWith('paint.') && p.kind === 'paint', p.id).toBe(true);
    for (const d of DECALS) expect(d.id.startsWith('decal.') && d.kind === 'decal', d.id).toBe(true);
    const ids = COSMETICS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps every description short (12 words or fewer)', () => {
    for (const c of COSMETICS) expect(c.blurb.split(/\s+/).length, c.id).toBeLessThanOrEqual(12);
  });

  it('has a picture for every sticker, and a sticker spot on every hull', () => {
    for (const d of DECALS) expect(getAsset(d.art).kind, d.id).toBe('image');
    for (const hull of HULLS) {
      expect(hull.decalSpot.x, hull.id).toBeGreaterThan(0); // out on the wing, not the middle
      expect(Math.abs(hull.decalSpot.y), hull.id).toBeLessThan(48); // still on the ship (it's 96 tall)
    }
  });

  it('only ever adds to the END of the lists (save codes number them by position)', () => {
    expect(PAINTS.map((p) => p.id).slice(0, 9)).toEqual([
      'paint.amber',
      'paint.rocket-red',
      'paint.sky-blue',
      'paint.zappy-lime',
      'paint.grape-soda',
      'paint.bubblegum',
      'paint.lemon-zest',
      'paint.snowcap',
      'paint.robot-chrome',
    ]);
    expect(DECALS.map((d) => d.id).slice(0, 8)).toEqual([
      'decal.star',
      'decal.zap',
      'decal.gear',
      'decal.stripes',
      'decal.checker',
      'decal.happy-bolt',
      'decal.robo-pal',
      'decal.spark',
    ]);
  });

  it('stops with a clear message for a misspelled id', () => {
    expect(() => getCosmetic('paint.plaid')).toThrow('No paint or sticker with id "paint.plaid"');
  });
});

describe('buying paint and stickers', () => {
  it('spends scrap and adds it to what the pilot owns, without putting it on', () => {
    const p = ace();
    p.scrap = 1000;
    const red = getCosmetic('paint.rocket-red');
    expect(buyCosmetic(p, red, 1)).toEqual({ ok: true, spent: 150 });
    expect(p.scrap).toBe(850);
    expect(p.cosmeticsOwned).toEqual(['paint.rocket-red']);
    expect(p.loadout.paint).toBe(STARTER_PAINT);
  });

  it('gives Cadets their discount', () => {
    const p = cadet();
    p.scrap = 1000;
    const chrome = getCosmetic('paint.robot-chrome');
    expect(cosmeticPrice(chrome, 0.75)).toBe(600);
    buyCosmetic(p, chrome, 0.75);
    expect(p.scrap).toBe(400);
  });

  it('says no without enough scrap, and changes nothing', () => {
    const p = ace();
    p.scrap = 99;
    const star = getCosmetic('decal.star');
    expect(canAffordCosmetic(p, star, 1)).toBe(false);
    const before = JSON.stringify(p);
    expect(buyCosmetic(p, star, 1)).toEqual({ ok: false, reason: 'scrap' });
    expect(JSON.stringify(p)).toBe(before);
  });

  it("won't sell you something twice, or sell the free paint", () => {
    const p = ace();
    p.scrap = 1000;
    const star = getCosmetic('decal.star');
    buyCosmetic(p, star, 1);
    expect(buyCosmetic(p, star, 1)).toEqual({ ok: false, reason: 'owned' });
    expect(buyCosmetic(p, getCosmetic(STARTER_PAINT), 1)).toEqual({ ok: false, reason: 'owned' });
    expect(p.scrap).toBe(900);
  });

  it("doesn't count toward the ship's look (paint isn't a part)", () => {
    const p = ace();
    p.scrap = 1000;
    buyCosmetic(p, getCosmetic('paint.snowcap'), 1);
    expect(shipCost(p.loadout, p.difficulty)).toEqual({});
    expect(p.partsOwned).not.toContain('paint.snowcap'); // paint isn't a ship part
  });
});

describe('wearing paint and stickers', () => {
  it('wears only what the pilot owns (or what is free)', () => {
    const p = ace();
    const blue = getCosmetic('paint.sky-blue');
    expect(equipCosmetic(p, blue)).toEqual({ ok: false, reason: 'not-owned' });
    expect(p.loadout.paint).toBe(STARTER_PAINT);
    p.scrap = 500;
    buyCosmetic(p, blue, 1);
    expect(equipCosmetic(p, blue).ok).toBe(true);
    expect(p.loadout.paint).toBe('paint.sky-blue');
    expect(isWorn(p.loadout, blue)).toBe(true);
    // Swapping back to the free paint always works
    expect(equipCosmetic(p, getCosmetic(STARTER_PAINT)).ok).toBe(true);
    expect(p.loadout.paint).toBe(STARTER_PAINT);
  });

  it('puts a sticker on, and peels it off', () => {
    const p = ace();
    p.scrap = 500;
    const gear = getCosmetic('decal.gear');
    buyCosmetic(p, gear, 1);
    equipCosmetic(p, gear);
    expect(p.loadout.decal).toBe('decal.gear');
    expect(wornDecal(p.loadout)?.name).toBe('Gear Head');
    unequipDecal(p);
    expect(p.loadout.decal).toBeNull();
    expect(wornDecal(p.loadout)).toBeNull();
    expect(p.cosmeticsOwned).toContain('decal.gear'); // still yours
  });

  it('keeps paint and stickers separate', () => {
    const p = ace();
    p.scrap = 1000;
    const lime = getCosmetic('paint.zappy-lime');
    const zap = getCosmetic('decal.zap');
    buyCosmetic(p, lime, 1);
    buyCosmetic(p, zap, 1);
    equipCosmetic(p, lime);
    equipCosmetic(p, zap);
    expect(p.loadout.paint).toBe('paint.zappy-lime');
    expect(p.loadout.decal).toBe('decal.zap');
  });

  it('lists what a pilot owns, in shop order', () => {
    const p = ace();
    expect(ownedCosmetics(p)).toEqual({ paints: [PAINTS[0]], decals: [] });
    p.scrap = 2000;
    buyCosmetic(p, getCosmetic('paint.snowcap'), 1);
    buyCosmetic(p, getCosmetic('paint.rocket-red'), 1);
    buyCosmetic(p, getCosmetic('decal.spark'), 1);
    const owned = ownedCosmetics(p);
    expect(owned.paints.map((c) => c.id)).toEqual(['paint.amber', 'paint.rocket-red', 'paint.snowcap']);
    expect(owned.decals.map((c) => c.id)).toEqual(['decal.spark']);
    expect(ownsCosmetic(p, getCosmetic('decal.star'))).toBe(false);
  });

  it('falls back to the starter paint and no sticker if a save names ones the game does not know', () => {
    const p = ace();
    p.loadout.paint = 'paint.plaid';
    p.loadout.decal = 'decal.mystery';
    expect(wornPaint(p.loadout).id).toBe(STARTER_PAINT);
    expect(wornDecal(p.loadout)).toBeNull();
    // A sticker id in the paint slot (or the other way round) is ignored too
    p.loadout.paint = 'decal.star';
    p.loadout.decal = 'paint.sky-blue';
    expect(wornPaint(p.loadout).id).toBe(STARTER_PAINT);
    expect(wornDecal(p.loadout)).toBeNull();
  });
});
