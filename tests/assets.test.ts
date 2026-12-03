import { describe, expect, it } from 'vitest';
import { ASSETS, getAsset } from '../src/data/assets';
import { HULLS } from '../src/data/hulls';
import { ENEMIES } from '../src/data/enemies';
import { NOSE_CANNONS } from '../src/data/noseCannons';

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

  it('has art for every hull, robot and cannon the game uses', () => {
    for (const hull of HULLS) expect(getAsset(hull.sprite).kind).toBe('image');
    for (const enemy of ENEMIES) expect(getAsset(enemy.sprite).kind).toBe('image');
    for (const cannon of NOSE_CANNONS) expect(getAsset(cannon.icon).kind).toBe('image');
  });
});
