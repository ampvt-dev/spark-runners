/**
 * SAVE MANAGER v1
 *
 * Keeps both pilots' progress in the browser's localStorage.
 *
 * Safety rules:
 *  - Every save file has a version number. When the shape changes, bump
 *    SAVE_VERSION and add a migration that upgrades the old shape.
 *  - A broken or unreadable save is copied to a backup key, never just
 *    thrown away, and the game starts fresh.
 *  - Missing fields are filled in with defaults, so a slightly old save
 *    still loads.
 *  - Saves from before the garage (December 2026) only knew the parts on the
 *    ship. Those parts become owned when the save loads (see repairProfile).
 *  - Saves from before Star levels have no stars: they're filled in empty,
 *    and tidied every load (repairStars in src/systems/stars.ts).
 *
 * No Phaser in here: the storage is passed in, so tests can use a fake one.
 */
import { DIFFICULTY, type DifficultyId } from '../data/difficulty';
import { DEFAULT_BREAK_MINS, newPlayTime, type PlayTime } from './playTime';
import { newEndlessRecord, type EndlessRecord } from './endless';
import { repairStars } from './stars';
import { newPlayStats, repairMilestones, type PlayStats } from './milestones';

export const SAVE_VERSION = 1;
export const SAVE_KEY = 'spark-runners.save';
export const BACKUP_KEY = 'spark-runners.save.backup';

/** The parts of localStorage we use. A Map-based fake works in tests. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface Loadout {
  hull: string;
  nose: string;
  noseLevel: number; // 1–11
  tail: string | null;
  tailLevel: number;
  tailMode: number; // 0 or 1: which of the Tail Gun's two modes
  shield: string;
  power: string;
  wingL: string | null;
  wingR: string | null;
  paint: string;
  decal: string | null;
}

export interface Checkpoint {
  level: string;
  time: number; // seconds into the level
  armor: number;
  stars?: number; // a Star level's stars (src/systems/stars.ts), so "Continue!" picks up at the same star
}

export interface Progress {
  levelsDone: string[];
  levelsOpen: string[];
  secretsFound: string[];
  memoryChips: string[];
  checkpoint?: Checkpoint;
  // Star levels (src/systems/stars.ts): the most stars cleared on each level, by level id (1–3; no entry = 0).
  // Always there once a save loads; optional only so older code that builds a Progress still works.
  stars?: Record<string, number>;
}

export interface Profile {
  slot: 1 | 2;
  name: string;
  avatar: string;
  difficulty: DifficultyId;
  scrap: number;
  loadout: Loadout;
  partsOwned: string[]; // every part in this pilot's garage, the ones on the ship too (src/systems/hangar.ts)
  gunLevels: Record<string, number>; // power levels of guns resting in the garage, by part id (the guns on the ship keep theirs in the loadout)
  cosmeticsOwned: string[];
  campaign: Progress;
  supernova: Progress & { unlocked: boolean; farRiftUnlocked: boolean; trueEnding: boolean; playing: boolean };
  // supernova.playing: true while the pilot has the galaxy map's Supernova switch on (src/systems/supernova.ts)
  campaignBeaten: boolean;
  tutorialsSeen: string[];
  shopSeen: string[]; // parts this pilot has already seen in the shop (the rest get a NEW badge)
  storySeen: string[]; // story scenes this pilot has watched (each plays once; Missions can replay them)
  stats: PlayStats; // counts over all play: robots, scrap, close calls... (src/systems/milestones.ts)
  playTime: PlayTime; // today's play and the daily limit (on this iPad only, never in save codes; see playTime.ts)
  endless: EndlessRecord; // Endless mode: best score and leaderboard callsign (on this iPad only, never in save codes; see endless.ts)
}

export interface SaveFile {
  version: number;
  profiles: [Profile | null, Profile | null];
  settings: {
    music: number;
    sfx: number;
    breakEveryMins: number; // a stretch reminder after this many minutes of play; 0 = off (see playTime.ts)
    onlineScores: boolean; // a grown-up can switch the world leaderboard off for this iPad (see src/systems/leaderboard.ts)
  };
}

/** What happened when we loaded, so the game can tell the player if needed. */
export type LoadStatus = 'loaded' | 'new' | 'recovered' | 'migrated';

// --- Making fresh data ----------------------------------------------------------

export const FIRST_LEVEL = 'rustfall-1';

function newProgress(): Progress {
  return { levelsDone: [], levelsOpen: [FIRST_LEVEL], secretsFound: [], memoryChips: [], stars: {} };
}

export function newProfile(slot: 1 | 2, name: string, avatar: string, difficulty: DifficultyId): Profile {
  const loadout: Loadout = {
    hull: 'hull.scrapper',
    nose: 'nose.rivet-blaster',
    noseLevel: 1,
    tail: null,
    tailLevel: 1,
    tailMode: 0,
    shield: 'shield.tin-dome',
    power: DIFFICULTY[difficulty].startPowerCore,
    wingL: null,
    wingR: null,
    paint: 'paint.amber',
    decal: null,
  };
  return {
    slot,
    name,
    avatar,
    difficulty,
    scrap: 0,
    loadout,
    partsOwned: [loadout.hull, loadout.nose, loadout.shield, loadout.power], // the starter ship is yours
    gunLevels: {},
    cosmeticsOwned: [],
    campaign: newProgress(),
    supernova: { ...newProgress(), levelsOpen: [], unlocked: false, farRiftUnlocked: false, trueEnding: false, playing: false },
    campaignBeaten: false,
    tutorialsSeen: [],
    shopSeen: [],
    storySeen: [],
    stats: newPlayStats(),
    playTime: newPlayTime(),
    endless: newEndlessRecord(),
  };
}

export function newSaveFile(): SaveFile {
  return { version: SAVE_VERSION, profiles: [null, null], settings: { music: 0.7, sfx: 0.8, breakEveryMins: DEFAULT_BREAK_MINS, onlineScores: true } };
}

// --- Migrations -------------------------------------------------------------------

/**
 * One function per version step: MIGRATIONS[1] turns a version-1 save into
 * version 2, and so on. Empty for now, because version 1 is the first.
 */
export type Migration = (old: Record<string, unknown>) => Record<string, unknown>;
export const MIGRATIONS: Record<number, Migration> = {};

/** Runs every migration needed to bring `data` up to `target`. */
export function migrate(
  data: Record<string, unknown>,
  target = SAVE_VERSION,
  migrations: Record<number, Migration> = MIGRATIONS,
): Record<string, unknown> {
  let current = data;
  let version = Number(current.version);
  while (version < target) {
    const step = migrations[version];
    if (!step) throw new Error(`No migration from save version ${version}`);
    current = { ...step(current), version: version + 1 };
    version++;
  }
  return current;
}

// --- Repairing ----------------------------------------------------------------------

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Fills anything missing or the wrong type with the default.
 * Works field by field, all the way down, so one bad value doesn't lose a whole profile.
 */
function fillDefaults<T>(value: unknown, fallback: T): T {
  if (Array.isArray(fallback)) return (Array.isArray(value) ? value : fallback) as T;
  if (isObject(fallback)) {
    if (!isObject(value)) return fallback;
    const out: Record<string, unknown> = { ...value };
    for (const [key, def] of Object.entries(fallback)) out[key] = fillDefaults(value[key], def);
    return out as T;
  }
  if (fallback === null) return (value === undefined ? null : value) as T; // null = "nothing equipped"
  return (typeof value === typeof fallback ? value : fallback) as T;
}

function repairProfile(raw: unknown, slot: 1 | 2): Profile | null {
  if (!isObject(raw)) return null;
  const difficulty: DifficultyId = raw.difficulty === 'ace' ? 'ace' : 'cadet';
  const profile = fillDefaults(raw, newProfile(slot, 'Pilot', 'hero-1', difficulty));
  profile.slot = slot;
  profile.scrap = Math.max(0, Math.floor(profile.scrap));
  profile.loadout.noseLevel = Math.min(11, Math.max(1, Math.floor(profile.loadout.noseLevel)));
  profile.loadout.tailLevel = Math.min(11, Math.max(1, Math.floor(profile.loadout.tailLevel)));
  profile.loadout.tailMode = profile.loadout.tailMode === 1 ? 1 : 0;
  repairGarage(profile);
  repairStars(profile.campaign);
  repairStars(profile.supernova);
  repairMilestones(profile); // and hands out paints and stickers already earned
  return profile;
}

/**
 * Keeps the garage tidy, and moves old saves over to it:
 *  - Every part on the ship is owned. (Before the garage, a save only knew
 *    what was on the ship, so this is how an old pilot's parts become theirs.
 *    Their power levels are already in the loadout.)
 *  - gunLevels only keeps whole numbers from 2 to 11, and never the guns on
 *    the ship (the loadout has those).
 *  - The old record of what was paid for each part (profile.paid) isn't
 *    needed any more: nothing is sold back now.
 */
function repairGarage(profile: Profile): void {
  const l = profile.loadout;
  profile.partsOwned = profile.partsOwned.filter((id) => typeof id === 'string');
  for (const id of [l.hull, l.nose, l.tail, l.shield, l.power, l.wingL, l.wingR]) {
    if (id && !profile.partsOwned.includes(id)) profile.partsOwned.push(id);
  }
  for (const [id, value] of Object.entries(profile.gunLevels)) {
    const level = Math.floor(Number(value));
    const onShip = id === l.nose || id === l.tail;
    if (onShip || !(level >= 2 && level <= 11)) delete profile.gunLevels[id];
    else profile.gunLevels[id] = level;
  }
  delete (profile as unknown as Record<string, unknown>).paid;
}

/** Checks and repairs an already-migrated save. Throws if it isn't a save at all. */
export function repairSave(data: Record<string, unknown>): SaveFile {
  if (!Array.isArray(data.profiles)) throw new Error('Not a Spark Runners save');
  const fresh = newSaveFile();
  return {
    version: SAVE_VERSION,
    profiles: [repairProfile(data.profiles[0], 1), repairProfile(data.profiles[1], 2)],
    settings: fillDefaults(data.settings, fresh.settings),
  };
}

// --- Loading and writing ---------------------------------------------------------------

/** Reads the save. Never throws: anything broken is backed up and replaced. */
export function loadSave(store: KeyValueStore): { save: SaveFile; status: LoadStatus } {
  const text = store.getItem(SAVE_KEY);
  if (text === null) return { save: newSaveFile(), status: 'new' };
  try {
    const parsed: unknown = JSON.parse(text);
    if (!isObject(parsed) || typeof parsed.version !== 'number') throw new Error('No version number');
    if (parsed.version > SAVE_VERSION) throw new Error('Save is from a newer version of the game');
    const migrated = migrate(parsed);
    const save = repairSave(migrated);
    return { save, status: parsed.version < SAVE_VERSION ? 'migrated' : 'loaded' };
  } catch {
    store.setItem(BACKUP_KEY, text); // keep the broken one, just in case
    return { save: newSaveFile(), status: 'recovered' };
  }
}

export function writeSave(store: KeyValueStore, save: SaveFile): void {
  store.setItem(SAVE_KEY, JSON.stringify(save));
}
