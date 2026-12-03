import { describe, expect, it } from 'vitest';
import {
  BACKUP_KEY,
  SAVE_KEY,
  SAVE_VERSION,
  loadSave,
  migrate,
  newProfile,
  newSaveFile,
  writeSave,
  type KeyValueStore,
} from '../src/systems/save';

/** A pretend localStorage. */
function fakeStore(initial: Record<string, string> = {}): KeyValueStore & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, v),
  };
}

describe('save manager', () => {
  it('starts a new save when there is none', () => {
    const { save, status } = loadSave(fakeStore());
    expect(status).toBe('new');
    expect(save).toEqual(newSaveFile());
  });

  it('round-trips a save exactly', () => {
    const store = fakeStore();
    const save = newSaveFile();
    const p = newProfile(1, 'Mo', 'hero-3', 'ace');
    p.scrap = 1234;
    p.campaign.levelsDone.push('rustfall-1');
    p.campaign.checkpoint = { level: 'rustfall-2', time: 60, armor: 7 };
    save.profiles[0] = p;
    writeSave(store, save);

    const loaded = loadSave(store);
    expect(loaded.status).toBe('loaded');
    expect(loaded.save).toEqual(save);
  });

  it('backs up a corrupt save and starts fresh', () => {
    const store = fakeStore({ [SAVE_KEY]: '{"version": 1, "profiles": [ oops' });
    const { save, status } = loadSave(store);
    expect(status).toBe('recovered');
    expect(save).toEqual(newSaveFile());
    expect(store.data.get(BACKUP_KEY)).toBe('{"version": 1, "profiles": [ oops');
  });

  it('backs up something that is not a save at all', () => {
    const store = fakeStore({ [SAVE_KEY]: '"hello"' });
    expect(loadSave(store).status).toBe('recovered');
    expect(store.data.get(BACKUP_KEY)).toBe('"hello"');
  });

  it('does not load a save from a newer game version (keeps it as a backup)', () => {
    const future = JSON.stringify({ ...newSaveFile(), version: SAVE_VERSION + 1 });
    const store = fakeStore({ [SAVE_KEY]: future });
    expect(loadSave(store).status).toBe('recovered');
    expect(store.data.get(BACKUP_KEY)).toBe(future);
  });

  it('fills in missing and broken fields without losing the good ones', () => {
    const store = fakeStore({
      [SAVE_KEY]: JSON.stringify({
        version: 1,
        profiles: [{ name: 'Ada', scrap: 50.7, difficulty: 'ace', loadout: { noseLevel: 99, tail: 'tail.back-blaster' } }, null],
      }),
    });
    const { save, status } = loadSave(store);
    const p = save.profiles[0]!;
    expect(status).toBe('loaded');
    expect(p.name).toBe('Ada');
    expect(p.difficulty).toBe('ace');
    expect(p.scrap).toBe(50); // whole scrap only
    expect(p.loadout.noseLevel).toBe(11); // capped at the top power level
    expect(p.loadout.tail).toBe('tail.back-blaster'); // kept
    expect(p.loadout.hull).toBe('hull.scrapper'); // filled in
    expect(p.campaign.levelsOpen).toEqual(['rustfall-1']); // filled in
    expect(save.settings).toEqual(newSaveFile().settings);
  });

  it('gives Cadets the Dynamo and Aces the Battery Can', () => {
    expect(newProfile(1, 'A', 'hero-1', 'cadet').loadout.power).toBe('power.dynamo');
    expect(newProfile(1, 'A', 'hero-1', 'ace').loadout.power).toBe('power.battery-can');
  });

  it('runs migrations one version at a time', () => {
    const steps = {
      1: (old: Record<string, unknown>) => ({ ...old, addedIn2: true }),
      2: (old: Record<string, unknown>) => ({ ...old, addedIn3: old.addedIn2 === true }),
    };
    expect(migrate({ version: 1 }, 3, steps)).toEqual({ version: 3, addedIn2: true, addedIn3: true });
  });

  it('refuses to skip a missing migration', () => {
    expect(() => migrate({ version: 1 }, 3, {})).toThrow(/No migration/);
  });
});
