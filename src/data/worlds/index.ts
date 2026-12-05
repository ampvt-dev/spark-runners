/**
 * ALL THE WORLDS, in the order you play them.
 *
 * Each world has its own folder here (rustfall/, frostline/...) with its
 * levels, robots, bosses, story, scenery, songs and art list. This file just
 * puts them all together, so the rest of the game can find everything.
 *
 * TO ADD A WORLD:
 *   1. Make its folder (copy frostline/ and rename things).
 *   2. Add it to the END of WORLD_MODULES below.
 *   3. Add its looks (code-drawn pictures) to ./looks.ts.
 *
 * IMPORTANT: save codes number levels and secrets by their place in these
 * lists. So worlds only ever go at the END, and a world's own `levels` list
 * only grows at its end. (An older world can't get new levels once a newer
 * world exists, or old save codes would read wrong. The tests check this.)
 */
import type { WorldModule } from '../types';
import { FROSTLINE } from './frostline';
import { RUSTFALL } from './rustfall';
import { VERDANCE } from './verdance';
import { CORAL_DEEP } from './coral-deep';
import { NEON_BAZAAR } from './neon-bazaar';
import { NULL_CITADEL } from './null-citadel';
import { JUNK_DIMENSION } from './junk-dimension';
import { FAR_RIFT } from './far-rift';

export const WORLD_MODULES: WorldModule[] = [RUSTFALL, FROSTLINE, VERDANCE, CORAL_DEEP, NEON_BAZAAR, NULL_CITADEL, JUNK_DIMENSION,
  FAR_RIFT, // World 7, Supernova only
];

/** The worlds, in the order you play them. */
export const WORLDS = WORLD_MODULES.map((m) => m.world);

/** Every level, world after world. Save codes number levels by their place in this list. */
export const LEVELS = WORLD_MODULES.flatMap((m) => m.levels);

/** Every robot in Emperor Null's army. */
export const ENEMIES = WORLD_MODULES.flatMap((m) => m.enemies);

/** Every scrap heap, gun turret and little base on the worlds' grounds (src/systems/groundTargets.ts). */
export const GROUND_TARGETS = WORLD_MODULES.flatMap((m) => m.groundTargets ?? []);

/** Every boss and mini-boss. */
export const BOSSES = WORLD_MODULES.flatMap((m) => m.bosses);

/** Every story scene, chapter after chapter. */
export const STORY = WORLD_MODULES.flatMap((m) => m.story);

/** Every level's background layers, by scenery id. */
export const SCENERY = Object.assign({}, ...WORLD_MODULES.map((m) => m.scenery)) as WorldModule['scenery'];

/** The worlds' own songs (src/data/music.ts adds the shared ones). */
export const WORLD_SONGS = WORLD_MODULES.flatMap((m) => m.songs ?? []);

/** The worlds' own art and sounds (src/data/assets.ts adds the shared ones). */
export const WORLD_ASSETS = WORLD_MODULES.flatMap((m) => m.assets ?? []);
