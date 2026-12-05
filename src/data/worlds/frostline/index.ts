/**
 * FROSTLINE, World 2: an icy blue moon split by deep canyon cracks.
 *
 * Everything Frostline adds to the game, in one place. A new world can copy
 * this folder and rename things:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Frostline robots      bosses.ts  the Blizzard Blower and the Cryo Sentinel
 *   story.ts   Chapter 2                 scenery.ts each level's background layers
 *   music.ts   the songs                 assets.ts  the pictures and sounds (for ASSETS.md)
 *   looks.ts   code-drawn placeholder art (the game loads it; see ../looks.ts)
 *
 * You reach Frostline by clearing Rustfall's last level (src/systems/unlocks.ts).
 */
import type { WorldModule } from '../../types';
import { FROSTLINE_ASSETS } from './assets';
import { FROSTLINE_BOSSES } from './bosses';
import { FROSTLINE_ENEMIES, FROSTLINE_GROUND_TARGETS } from './enemies';
import { FROSTLINE_1 } from './levels/frostline-1';
import { FROSTLINE_2 } from './levels/frostline-2';
import { FROSTLINE_3 } from './levels/frostline-3';
import { FROSTLINE_4 } from './levels/frostline-4';
import { FROSTLINE_CAVE } from './levels/frostline-cave';
import { FROSTLINE_SONGS } from './music';
import { FROSTLINE_SCENERY } from './scenery';
import { FROSTLINE_STORY } from './story';

export const FROSTLINE: WorldModule = {
  world: {
    id: 'frostline',
    name: 'Frostline',
    blurb: 'An icy blue moon with deep canyon cracks. Brr!',
    backdrop: 'bg-frostline-far',
    levels: ['frostline-1', 'frostline-2', 'frostline-3', 'frostline-4'],
    secretLevels: ['frostline-cave'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [FROSTLINE_1, FROSTLINE_2, FROSTLINE_3, FROSTLINE_4, FROSTLINE_CAVE],
  enemies: FROSTLINE_ENEMIES,
  groundTargets: FROSTLINE_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: FROSTLINE_BOSSES,
  story: FROSTLINE_STORY,
  scenery: FROSTLINE_SCENERY,
  songs: FROSTLINE_SONGS,
  assets: FROSTLINE_ASSETS,
};
