/**
 * SESSION: the save file that's loaded right now.
 *
 *   activeProfile()  → the pilot who's playing
 *   commit()         → write everything to the iPad's storage
 *
 * The game also saves by itself when the app goes to the background.
 * Two pilots can each have their own save: pick one on the Pilots screen.
 */
import { DIFFICULTY, type DifficultyId } from '../data/difficulty';
import { shipCost } from '../systems/hangar';
import { shipLook, shipValue, type ShipLook } from '../systems/shipLook';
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

/** Picks which pilot (0 or 1) is playing. */
export function setActiveSlot(slot: 0 | 1): void {
  activeSlot = slot;
}

export function activeSlotIndex(): 0 | 1 {
  return activeSlot;
}

/** Makes a new pilot in a slot, saves, and makes them the active pilot. */
export function createProfile(slot: 0 | 1, name: string, avatar: string, difficulty: DifficultyId): Profile {
  const s = getSave();
  const profile = newProfile(slot === 0 ? 1 : 2, name, avatar, difficulty);
  s.profiles[slot] = profile;
  activeSlot = slot;
  commit();
  return profile;
}

/** The pilot who's playing. (Makes a Cadet pilot if the slot is somehow empty.) */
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

/** How much the parts on this pilot's ship are worth (at Ace prices), which picks its look. */
export function shipValueOf(profile: Profile): number {
  return shipValue(shipCost(profile.loadout, profile.difficulty), DIFFICULTY[profile.difficulty].priceMult);
}

/** This pilot's ship look, 1 (junky) to 4 (high-tech). */
export function shipLookOf(profile: Profile): ShipLook {
  return shipLook(shipValueOf(profile));
}
