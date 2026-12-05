/**
 * THE FAR RIFT, World 7: a crackling tear in space, past the Null Citadel.
 * SUPERNOVA ONLY: it opens when you beat Emperor Null in Supernova mode,
 * and it's hidden on the campaign's galaxy map (src/systems/supernova.ts).
 *
 * Inside: glitchy robots that have listened to the crackly signal too long,
 * and the signal itself, Static Prime. Beat it for the TRUE ENDING.
 * Everything the Far Rift adds to the game is in this folder:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Far Rift robots          bosses.ts  the Loading Wheel and Static Prime
 *   story.ts   Chapter 7 and the true ending scenery.ts each level's background layers
 *   music.ts   the songs                     assets.ts  the pictures and sounds (for ASSETS.md),
 *                                                       plus Supernova's shop parts and the legendary hull
 *   looks/     code-drawn placeholder art (the game loads it; see ../looks.ts)
 */
import type { WorldModule } from '../../types';
import { FAR_RIFT_ASSETS } from './assets';
import { FAR_RIFT_BOSSES } from './bosses';
import { FAR_RIFT_ENEMIES, FAR_RIFT_GROUND_TARGETS } from './enemies';
import { FAR_RIFT_1 } from './levels/far-rift-1';
import { FAR_RIFT_2 } from './levels/far-rift-2';
import { FAR_RIFT_3 } from './levels/far-rift-3';
import { FAR_RIFT_4 } from './levels/far-rift-4';
import { FAR_RIFT_SONGS } from './music';
import { FAR_RIFT_SCENERY } from './scenery';
import { FAR_RIFT_STORY } from './story';

export const FAR_RIFT: WorldModule = {
  world: {
    id: 'far-rift',
    name: 'The Far Rift',
    blurb: 'A crackling tear in space. Something in there keeps calling...',
    backdrop: 'bg-far-rift-far',
    levels: ['far-rift-1', 'far-rift-2', 'far-rift-3', 'far-rift-4'],
    supernovaOnly: true, // hidden in the campaign; opens by its own rule in Supernova
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [FAR_RIFT_1, FAR_RIFT_2, FAR_RIFT_3, FAR_RIFT_4],
  enemies: FAR_RIFT_ENEMIES,
  groundTargets: FAR_RIFT_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: FAR_RIFT_BOSSES,
  story: FAR_RIFT_STORY,
  scenery: FAR_RIFT_SCENERY,
  songs: FAR_RIFT_SONGS,
  assets: FAR_RIFT_ASSETS,
};
