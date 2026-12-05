/**
 * VERDANCE, World 3: a jungle planet of giant leaves, vines, glowing
 * mushrooms and waterfalls. Null's robots are "tidying" it by trimming
 * every tree and bush into a neat cube.
 *
 * Everything Verdance adds to the game, in one place (built the same way as
 * frostline/, so a new world can copy either one):
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Verdance robots       bosses.ts  Big Snip and the Logger Walker
 *   story.ts   Chapter 3                 scenery.ts each level's background layers
 *   music.ts   the songs                 assets.ts  the pictures and sounds (for ASSETS.md)
 *   looks.ts   code-drawn placeholder art (the game loads it; see ../looks.ts),
 *              with the drawings themselves in draw/
 *
 * You reach Verdance by clearing Frostline's last level (src/systems/unlocks.ts).
 * Its shop parts (Seed Spitter, Bark Shield, Bumble Bot) are in
 * src/data/tailGuns.ts, cores.ts and wingbots.ts.
 */
import type { WorldModule } from '../../types';
import { VERDANCE_ASSETS } from './assets';
import { VERDANCE_BOSSES } from './bosses';
import { VERDANCE_ENEMIES, VERDANCE_GROUND_TARGETS } from './enemies';
import { VERDANCE_1 } from './levels/verdance-1';
import { VERDANCE_2 } from './levels/verdance-2';
import { VERDANCE_3 } from './levels/verdance-3';
import { VERDANCE_4 } from './levels/verdance-4';
import { VERDANCE_GROTTO } from './levels/verdance-grotto';
import { VERDANCE_SONGS } from './music';
import { VERDANCE_SCENERY } from './scenery';
import { VERDANCE_STORY } from './story';

export const VERDANCE: WorldModule = {
  world: {
    id: 'verdance',
    name: 'Verdance',
    blurb: 'A jungle planet. Who keeps trimming trees into cubes?',
    backdrop: 'bg-verdance-far',
    levels: ['verdance-1', 'verdance-2', 'verdance-3', 'verdance-4'],
    secretLevels: ['verdance-grotto'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [VERDANCE_1, VERDANCE_2, VERDANCE_3, VERDANCE_4, VERDANCE_GROTTO],
  enemies: VERDANCE_ENEMIES,
  groundTargets: VERDANCE_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: VERDANCE_BOSSES,
  story: VERDANCE_STORY,
  scenery: VERDANCE_SCENERY,
  songs: VERDANCE_SONGS,
  assets: VERDANCE_ASSETS,
};
