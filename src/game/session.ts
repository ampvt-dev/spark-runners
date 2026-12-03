/**
 * SESSION: the save file that's loaded right now.
 *
 *   activeProfile()  → the pilot who's playing
 *   commit()         → write everything to the iPad's storage
 *
 * The game also saves by itself when the app goes to the background.
 * Choosing between the two pilots arrives in M3; until then pilot 1 plays.
 */
import { loadSave, newProfile, writeSave, type KeyValueStore, type LoadStatus, type Profile, type SaveFile } from '../systems/save';

let save: SaveFile | null = null;
let status: LoadStatus = 'new';
let activeSlot: 0 | 1 = 0;

/** localStorage, or a stand-in that forgets on reload if the browser blocks storage. */
function storage(): KeyValueStore {
  try {
    const ls = window.localStorage;
    ls.getItem('test');
    return ls;
  } catch {
    const mem = new Map<string, string>();
    return { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => void mem.set(k, v) };
  }
}
const store = storage();

/** Loads the save. Call once when the game starts. */
export function initSession(): LoadStatus {
  ({ save, status } = loadSave(store));
  // Save when the iPad switches apps or closes the tab
  window.addEventListener('pagehide', commit);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') commit();
  });
  return status;
}

export function getSave(): SaveFile {
  if (!save) initSession();
  return save!;
}

/** The pilot who's playing. Makes a Cadet pilot the first time. */
export function activeProfile(): Profile {
  const s = getSave();
  if (!s.profiles[activeSlot]) s.profiles[activeSlot] = newProfile(activeSlot === 0 ? 1 : 2, 'Pilot', 'hero-1', 'cadet');
  return s.profiles[activeSlot]!;
}

/** Writes the save. If storage is full, the game keeps going. */
export function commit(): void {
  if (!save) return;
  try {
    writeSave(store, save);
  } catch (err) {
    console.warn('Could not save the game', err);
  }
}
