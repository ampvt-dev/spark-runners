import { describe, expect, it } from 'vitest';
import { getAsset } from '../src/data/assets';
import { SONGS } from '../src/data/music';
import { LEVELS, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { CATALOG } from '../src/systems/saveCode';

/**
 * Every world lives in its own folder (src/data/worlds/<world>/). These checks
 * keep each folder tidy, so new worlds can be added without stepping on old ones.
 */
describe.each(WORLD_MODULES.map((m) => [m.world.id, m] as const))('world %s', (id, m) => {
  it('lists exactly its own levels, on the trail or as secrets', () => {
    const ids = m.levels.map((l) => l.id);
    expect([...ids].sort()).toEqual([...m.world.levels, ...(m.world.secretLevels ?? [])].sort());
    for (const level of m.levels) {
      expect(level.world, level.id).toBe(id);
      expect(level.id.startsWith(`${id}-`), level.id).toBe(true);
    }
  });

  it('names its robots, bosses and scenery after itself', () => {
    for (const e of m.enemies) expect(e.id.startsWith(`${id}-`), e.id).toBe(true);
    for (const b of m.bosses) expect(b.id.startsWith(`${id}-`), b.id).toBe(true);
    for (const key of Object.keys(m.scenery)) expect(key.startsWith(id), key).toBe(true);
  });

  it('has a backdrop picture for its story scenes', () => {
    expect(getAsset(m.world.backdrop).kind).toBe('image');
  });

  it('only gives its bosses songs that exist', () => {
    const songs = new Set(SONGS.map((s) => s.id));
    for (const b of m.bosses) if (b.music) expect(songs.has(b.music), b.id).toBe(true);
  });
});

describe('all the worlds together', () => {
  it('have unique world ids', () => {
    const ids = WORLDS.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only stage story scenes in the Hangar or on a world', () => {
    const places = new Set(['hangar', ...WORLDS.map((w) => w.id)]);
    for (const scene of STORY) expect(places.has(scene.place), `${scene.id}: ${scene.place}`).toBe(true);
  });

  it('keep the save-code order: new levels and secrets only ever go at the END', () => {
    // Add new ids to the END of these lists when you add levels or secrets.
    const knownLevels = [
      'rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4', 'rustfall-vault',
      'frostline-1', 'frostline-2', 'frostline-3', 'frostline-4', 'frostline-cave',
      'verdance-1', 'verdance-2', 'verdance-3', 'verdance-4', 'verdance-grotto',
    ];
    const knownSecrets = ['rustfall-2-glints', 'frostline-2-jammers', 'verdance-2-seeds'];
    expect(LEVELS.map((l) => l.id).slice(0, knownLevels.length)).toEqual(knownLevels);
    expect(CATALOG.levels.slice(0, knownLevels.length)).toEqual(knownLevels);
    expect(CATALOG.secrets.slice(0, knownSecrets.length)).toEqual(knownSecrets);
  });
});
