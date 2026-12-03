import { describe, expect, it } from 'vitest';
import { ASSETS, getAsset } from '../src/data/assets';
import { HULLS } from '../src/data/hulls';
import { ENEMIES } from '../src/data/enemies';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';

describe('asset manifest', () => {
  it('has no duplicate keys', () => {
    const keys = ASSETS.map((a) => a.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('names every file after its key', () => {
    for (const a of ASSETS) {
      expect(a.file.split('/').pop()?.replace(/\.\w+$/, '')).toBe(a.key);
    }
  });

  it('puts sprites on square canvases', () => {
    for (const a of ASSETS) {
      if (a.kind === 'image' && a.transparent && Array.isArray(a.display) && a.view !== 'flat') {
        expect(a.size[0], a.key).toBe(a.size[1]);
      }
    }
  });

  it('has art for every hull, robot, cannon and core the game uses', () => {
    for (const hull of HULLS) for (const sprite of hull.sprites) expect(getAsset(sprite).kind).toBe('image');
    for (const enemy of ENEMIES) {
      expect(getAsset(enemy.sprite).kind).toBe('image');
      if (enemy.turret) expect(getAsset(enemy.turret).kind).toBe('image');
    }
    for (const item of [...NOSE_CANNONS, ...SHIELD_CORES, ...POWER_CORES]) expect(getAsset(item.icon).kind).toBe('image');
  });
});
