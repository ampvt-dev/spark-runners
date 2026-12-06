/**
 * ENDLESS PLAN: what Endless is built from. Nothing new is invented here:
 * it borrows each world's own waves, set pieces, flyers, ground targets,
 * scenery, songs and bosses.
 *
 * A run is a string of STRETCHES. Each stretch is one world:
 *   1. STRETCH_SECS seconds of that world's robots (bunches of waves cut out
 *      of its own levels, called chunks),
 *   2. then the world's guard: one of its bosses,
 *   3. then a WARP to the next world (new scenery and music).
 * The worlds come in the order you met them in the campaign, then round again.
 *
 * Robots from early worlds are written weaker than the Far Rift's, so in
 * Endless each world's robots get EVEN_OUT extra armor: then they're all
 * about as tough as each other, and only heat (src/systems/endless.ts)
 * makes the run harder.
 *
 * Everything random comes from a seeded random number maker, so the same seed
 * gives the same run (the tests rely on that).
 *
 * No Phaser here, so tests/endlessPlan.test.ts can check it.
 */
import type { Level, Wave, WorldModule } from '../data/types';
import { WORLD_MODULES } from '../data/worlds';
import { ENDLESS_LEVEL_ID } from './endless';

/** The worlds Endless flies through, in this order (then round again). */
export const ENDLESS_WORLDS = ['rustfall', 'frostline', 'verdance', 'coral-deep', 'neon-bazaar', 'null-citadel', 'junk-dimension', 'far-rift'];

/** Seconds of robots in each world before its guard (a boss) turns up. */
export const STRETCH_SECS = 70;

/** Seconds of quiet while the ship warps to the next world. */
export const WARP_SECS = 4;

/**
 * Bosses Endless leaves out: the two finales are story fights (Emperor Null
 * makes speeches, and Static Prime needs the whole Spark shield story).
 */
export const SKIPPED_BOSSES = ['null-citadel-emperor-null', 'far-rift-static-prime'];

/**
 * Extra armor for each world's robots in Endless, so they're all about as
 * tough as the Far Rift's (whose robots are written toughest). Rustfall's
 * robots are written about 2.5 times weaker, so they get 2.5 times the armor.
 * tests/endlessPlan.test.ts checks these against the robots' real numbers.
 */
export const EVEN_OUT: Record<string, number> = {
  rustfall: 2.5,
  frostline: 2.3,
  verdance: 2.1,
  'coral-deep': 1.6,
  'neon-bazaar': 1.5,
  'null-citadel': 1.4,
  'junk-dimension': 2.6,
  'far-rift': 1,
};

/** Waves this close together (in seconds) arrive as one bunch. */
const BUNCH_GAP = 1.2;
/** A set piece's waves stay in one bunch for up to this many seconds. */
const SET_PIECE_SPAN = 4;
/** The most robots a formation grows to with heat's extra robots. */
export const MAX_FORMATION = 10;

// --- Random numbers you can repeat -------------------------------------------------------

/** A random number maker from a seed (mulberry32): the same seed always gives the same numbers. */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One item from a list, picked with `rng`. */
export function pick<T>(list: readonly T[], rng: () => number): T {
  return list[Math.floor(rng() * list.length) % list.length];
}

// --- Chunks: bunches of waves cut out of a world's levels ---------------------------------

/** A bunch of waves that arrive together. Their `at` counts from the start of the chunk. */
export interface Chunk {
  waves: Wave[];
  length: number; // seconds from its first wave to its last
}

/**
 * Cuts levels' waves into chunks. Secret robots (tagged waves) and
 * Supernova-only waves are left out. Waves less than BUNCH_GAP apart are one
 * chunk, and so are all of one set piece's waves (a crossfire's second row
 * comes 2.5 s after its first).
 */
export function chunksOf(levels: Level[]): Chunk[] {
  const chunks: Chunk[] = [];
  for (const level of levels) {
    const waves = level.waves.filter((w) => !w.tag && !w.supernovaOnly).sort((a, b) => a.at - b.at);
    let bunch: Wave[] = [];
    const close = () => {
      if (bunch.length === 0) return;
      const start = bunch[0].at;
      chunks.push({ waves: bunch.map((w) => ({ ...w, at: Math.round((w.at - start) * 10) / 10 })), length: bunch[bunch.length - 1].at - start });
      bunch = [];
    };
    for (const wave of waves) {
      const last = bunch[bunch.length - 1];
      const samePiece = !!last && !!wave.setPiece && wave.setPiece === last.setPiece && wave.at - bunch[0].at <= SET_PIECE_SPAN;
      if (last && wave.at - last.at > BUNCH_GAP && !samePiece) close();
      bunch.push(wave);
    }
    close();
  }
  return chunks;
}

/**
 * Heat's extra robots: a plain formation grows by `extra` (up to
 * MAX_FORMATION). Set pieces stay as they are, so a wall keeps its gap.
 */
export function growWave(wave: Wave, extra: number): Wave {
  if (extra <= 0 || wave.setPiece || wave.formation === 'single' || wave.path === 'parked') return wave;
  return { ...wave, count: Math.max(wave.count, Math.min(MAX_FORMATION, wave.count + extra)) };
}

// --- What each world brings ------------------------------------------------------------------

/** One world's part of Endless. */
export interface EndlessWorld {
  id: string;
  name: string;
  chunks: Chunk[];
  flyers: string[]; // robots that cross the screen on their own
  ground: string[]; // ground target ids (heaps, turrets, bases)
  looks: { scenery: string; music: string }[]; // backgrounds (with their level's song) to pick from
  bosses: string[]; // its guards, smallest first
}

/** Scenery Endless can't use: upside-down levels (the ground runs the wrong way) and lightning (it keeps its own timer). */
function usableScenery(mod: WorldModule, id: string): boolean {
  const s = mod.scenery[id];
  return !!s && !s.reverse && s.light !== 'lightning';
}

/** Builds one world's part of Endless from its module. */
export function endlessWorld(mod: WorldModule): EndlessWorld {
  const trail = mod.levels.filter((l) => mod.world.levels.includes(l.id)); // secret levels are treasure rooms: not those
  const flyers = [...new Set(trail.flatMap((l) => l.flyers.enemies))];
  const looks: EndlessWorld['looks'] = [];
  for (const l of mod.levels) {
    if (usableScenery(mod, l.scenery) && !looks.some((look) => look.scenery === l.scenery)) looks.push({ scenery: l.scenery, music: l.music });
  }
  const bosses = mod.bosses
    .filter((b) => !SKIPPED_BOSSES.includes(b.id))
    .sort((a, b) => a.phases.length - b.phases.length)
    .map((b) => b.id);
  return {
    id: mod.world.id,
    name: mod.world.name,
    chunks: chunksOf(trail),
    flyers,
    ground: (mod.groundTargets ?? []).map((g) => g.id),
    looks,
    bosses,
  };
}

/** Every world Endless flies through, in order. */
export const ENDLESS_WORLD_LIST: EndlessWorld[] = ENDLESS_WORLDS.map((id) => {
  const mod = WORLD_MODULES.find((m) => m.world.id === id);
  if (!mod) throw new Error(`Endless: no world called "${id}"`);
  return endlessWorld(mod);
});

// --- Stretches ----------------------------------------------------------------------------------

/** One stretch of a run: a world, its scenery and song, and its guard. */
export interface Stretch {
  index: number; // 0 = the first world of the run
  world: EndlessWorld;
  scenery: string;
  music: string;
  boss: string;
}

/**
 * Stretch number `index` of the run with this seed. The world goes round
 * ENDLESS_WORLDS. The guard swaps between the world's small and big boss each
 * stretch, and the other way round on the next lap, so you meet them all.
 */
export function stretchAt(index: number, seed: number, worlds: EndlessWorld[] = ENDLESS_WORLD_LIST): Stretch {
  const world = worlds[index % worlds.length];
  const lap = Math.floor(index / worlds.length);
  const rng = seededRng(seed * 7919 + index * 104729);
  const look = pick(world.looks, rng);
  const boss = world.bosses[(index + lap) % world.bosses.length];
  return { index, world, scenery: look.scenery, music: look.music, boss };
}

/** How tough this world's robots are made in Endless, before heat: see EVEN_OUT. */
export function evenOut(worldId: string): number {
  return EVEN_OUT[worldId] ?? 1;
}

/**
 * The Level that Endless runs as. It's a shell: its waves come from the
 * Endless timeline as you fly, not from this list. Its world, flyers,
 * scenery and music change at every warp (see src/game/endless/EndlessRun.ts).
 */
export function endlessLevel(first: Stretch): Level {
  return {
    id: ENDLESS_LEVEL_ID,
    name: 'Endless',
    world: first.world.id,
    lengthSecs: 24 * 60 * 60, // a whole day: it never ends by itself
    checkpoints: [],
    waves: [],
    flyers: { enemies: [...first.world.flyers], every: [3, 6], quietNear: 1.5 },
    scenery: first.scenery,
    music: first.music,
    intro: 'Endless run! How far can you fly?',
    clearLine: '',
  };
}
