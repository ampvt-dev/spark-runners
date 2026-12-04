import { describe, expect, it } from 'vitest';
import { ASSETS, getAsset } from '../src/data/assets';
import { HULLS } from '../src/data/hulls';
import { ENEMIES } from '../src/data/enemies';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { ITEMS } from '../src/data/items';
import { WINGBOTS } from '../src/data/wingbots';
import { BOSSES } from '../src/data/bosses';
import { SCENERY } from '../src/data/scenery';
import { SONGS } from '../src/data/music';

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
      const layer = a.kind === 'image' && a.file.includes('/backgrounds/'); // see-through background layers are tall
      if (a.kind === 'image' && a.transparent && Array.isArray(a.display) && a.view !== 'flat' && !layer) {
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
    for (const item of ITEMS) expect(getAsset(item.icon).kind, item.id).toBe('image');
    for (const nose of NOSE_CANNONS) expect(getAsset(nose.shotSprite).kind).toBe('image');
    for (const wing of WINGBOTS) expect(getAsset(wing.sprite).kind).toBe('image');
    for (const boss of BOSSES) for (const phase of boss.phases) expect(getAsset(phase.sprite).kind).toBe('image');
  });

  it('has art for every background layer and prop', () => {
    for (const scene of Object.values(SCENERY)) {
      for (const key of [scene.ground, scene.mid, ...scene.props]) if (key) expect(getAsset(key).kind, key).toBe('image');
    }
  });

  it('lists a music file for every song', () => {
    for (const song of SONGS) expect(getAsset(`music-${song.id}`).kind, song.id).toBe('sound');
  });
});
