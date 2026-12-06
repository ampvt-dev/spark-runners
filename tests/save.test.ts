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

  it('loads a save from before play time with the play-time defaults', () => {
    // A real version-1 save from before break reminders and daily limits
    const old = newSaveFile() as unknown as Record<string, unknown>;
    const p = newProfile(1, 'Mo', 'hero-2', 'cadet') as unknown as Record<string, unknown>;
    delete p.playTime;
    old.profiles = [p, null];
    old.settings = { music: 0.4, sfx: 0.8 };
    const { save, status } = loadSave(fakeStore({ [SAVE_KEY]: JSON.stringify(old) }));
    expect(status).toBe('loaded');
    expect(save.settings).toEqual({ music: 0.4, sfx: 0.8, breakEveryMins: 30, onlineScores: true }); // reminders on, every 30 minutes (and online scores on, once approved: see leaderboard.ts)
    expect(save.profiles[0]!.playTime).toEqual({ day: '', secs: 0, extraMins: 0, limitMins: 0 }); // no limit
    expect(save.profiles[0]!.name).toBe('Mo');
  });

  it('keeps play time and the break choice when saved and loaded', () => {
    const store = fakeStore();
    const save = newSaveFile();
    save.settings.breakEveryMins = 45;
    const p = newProfile(2, 'Ada', 'hero-1', 'ace');
    p.playTime = { day: '2026-12-05', secs: 1234, extraMins: 15, limitMins: 60 };
    save.profiles[1] = p;
    writeSave(store, save);
    expect(loadSave(store).save).toEqual(save);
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

describe('the garage in saves', () => {
  /** A save from before the garage: only the parts on the ship, and the old "paid" list for trade-ins. */
  function saveFromBeforeTheGarage(): string {
    const old = newSaveFile() as unknown as Record<string, unknown>;
    const p = newProfile(1, 'Mo', 'hero-2', 'ace') as unknown as Record<string, unknown>;
    p.loadout = {
      hull: 'hull.scrapper',
      nose: 'nose.bolt-driver',
      noseLevel: 4,
      tail: 'tail.back-blaster',
      tailLevel: 2,
      shield: 'shield.tin-dome',
      power: 'power.battery-can',
      wingL: 'wing.buzz-drone',
      wingR: null,
    };
    p.paid = { nose: 1100, 'nose+2': 180, tail: 900 };
    delete p.partsOwned;
    delete p.gunLevels;
    old.profiles = [p, null];
    return JSON.stringify(old);
  }

  it('loads an old save without a version bump: the parts on the ship become owned', () => {
    expect(SAVE_VERSION).toBe(1); // the new fields fill in by themselves, no migration needed
    const { save, status } = loadSave(fakeStore({ [SAVE_KEY]: saveFromBeforeTheGarage() }));
    const p = save.profiles[0]!;
    expect(status).toBe('loaded');
    for (const id of ['hull.scrapper', 'nose.bolt-driver', 'tail.back-blaster', 'shield.tin-dome', 'power.battery-can', 'wing.buzz-drone']) {
      expect(p.partsOwned).toContain(id);
    }
    expect(p.partsOwned).not.toContain(null); // the empty right wing isn't a part
    expect(p.loadout.noseLevel).toBe(4); // power levels kept
    expect(p.loadout.tailLevel).toBe(2);
    expect(p.gunLevels).toEqual({});
    expect('paid' in p).toBe(false); // the old trade-in list is gone
  });

  it('tidies broken garage power levels', () => {
    const save = newSaveFile();
    const p = newProfile(1, 'Ada', 'hero-1', 'ace');
    p.loadout.nose = 'nose.scatter-pipe';
    p.partsOwned.push('nose.scatter-pipe', 7 as unknown as string);
    p.gunLevels = {
      'nose.rivet-blaster': 5, // fine: resting in the garage at power 5
      'nose.scatter-pipe': 3, // that gun is on the ship, so its level lives in the loadout
      'nose.bolt-driver': 1, // power 1 is the starting level, nothing to remember
      'tail.back-blaster': 99, // impossible
      'tail.back-splash': 6.8, // whole levels only
    };
    save.profiles[0] = p;
    const loaded = loadSave(fakeStore({ [SAVE_KEY]: JSON.stringify(save) })).save.profiles[0]!;
    expect(loaded.gunLevels).toEqual({ 'nose.rivet-blaster': 5, 'tail.back-splash': 6 });
    expect(loaded.partsOwned.every((id) => typeof id === 'string')).toBe(true);
  });

  it('keeps the garage when saved and loaded', () => {
    const store = fakeStore();
    const save = newSaveFile();
    const p = newProfile(2, 'Ada', 'hero-1', 'cadet');
    p.partsOwned.push('nose.scatter-pipe', 'tail.back-blaster', 'wing.buzz-drone');
    p.gunLevels = { 'nose.scatter-pipe': 3, 'tail.back-blaster': 7 };
    save.profiles[1] = p;
    writeSave(store, save);
    const loaded = loadSave(store);
    expect(loaded.status).toBe('loaded');
    expect(loaded.save).toEqual(save);
  });
});

describe('Star levels in saves', () => {
  /** A save from before Star levels: no stars anywhere. */
  function saveFromBeforeStars(): string {
    const old = newSaveFile() as unknown as Record<string, unknown>;
    const p = newProfile(1, 'Mo', 'hero-2', 'ace');
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2'];
    delete p.campaign.stars;
    delete p.supernova.stars;
    old.profiles = [p, null];
    return JSON.stringify(old);
  }

  it('loads an old save without a version bump: no stars yet, in the campaign or Supernova', () => {
    expect(SAVE_VERSION).toBe(1);
    const { save, status } = loadSave(fakeStore({ [SAVE_KEY]: saveFromBeforeStars() }));
    const p = save.profiles[0]!;
    expect(status).toBe('loaded');
    expect(p.campaign.stars).toEqual({});
    expect(p.supernova.stars).toEqual({});
    expect(p.campaign.levelsDone).toEqual(['rustfall-1', 'rustfall-2']);
  });

  it('tidies broken stars: 0 to 3 only, known levels only, beaten levels only', () => {
    const save = newSaveFile();
    const p = newProfile(1, 'Ada', 'hero-1', 'cadet');
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2', 'rustfall-3'];
    p.campaign.stars = { 'rustfall-1': 3, 'rustfall-2': 12, 'rustfall-3': -1, 'rustfall-4': 2, 'old-level': 1 };
    p.supernova.levelsDone = ['rustfall-1'];
    (p.supernova as unknown as Record<string, unknown>).stars = ['not', 'a', 'record'];
    save.profiles[0] = p;
    const loaded = loadSave(fakeStore({ [SAVE_KEY]: JSON.stringify(save) })).save.profiles[0]!;
    expect(loaded.campaign.stars).toEqual({ 'rustfall-1': 3, 'rustfall-2': 3 });
    expect(loaded.supernova.stars).toEqual({});
  });

  it('keeps stars (and a Star level checkpoint) when saved and loaded', () => {
    const store = fakeStore();
    const save = newSaveFile();
    const p = newProfile(2, 'Ada', 'hero-1', 'ace');
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2'];
    p.campaign.stars = { 'rustfall-1': 2, 'rustfall-2': 1 };
    p.campaign.checkpoint = { level: 'rustfall-2', time: 40, armor: 5, stars: 1 };
    p.supernova.levelsDone = ['rustfall-1'];
    p.supernova.stars = { 'rustfall-1': 3 };
    save.profiles[1] = p;
    writeSave(store, save);
    const loaded = loadSave(store);
    expect(loaded.status).toBe('loaded');
    expect(loaded.save).toEqual(save);
  });
});
