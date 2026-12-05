/**
 * THE NULL CITADEL, World 6: Emperor Null's clockwork space station, and
 * the end of the campaign. Polished floors, conveyor belts, giant gears,
 * filing cabinets: everything lined up perfectly.
 *
 * Everything the Null Citadel adds to the game is in this folder:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the office robots         bosses.ts  the Cuckoo Clock and Emperor Null
 *   story.ts   Chapter 6 and the ending  scenery.ts each level's background layers
 *   music.ts   the songs                 assets.ts  the pictures and sounds (for ASSETS.md)
 *   colors.ts  the Citadel's colors      credits.ts what the credits say at the very end
 *   looks/     code-drawn placeholder art (the game loads it; see ../looks.ts)
 *
 * New here: the 'tick' path (clockwork steps), Emperor Null shouting each
 * phase over the loudspeaker, cogs that turn, papers that flutter, the
 * reboot ending (NUL-1) and the credits. Beating Emperor Null on the last
 * level beats the campaign (FINAL_LEVEL in src/systems/unlocks.ts).
 *
 * You reach the Null Citadel by clearing the world before it (src/systems/unlocks.ts).
 */
import type { WorldModule } from '../../types';
import { NULL_CITADEL_ASSETS } from './assets';
import { NULL_CITADEL_BOSSES } from './bosses';
import { NULL_CITADEL_ENEMIES, NULL_CITADEL_GROUND_TARGETS } from './enemies';
import { NULL_CITADEL_1 } from './levels/null-citadel-1';
import { NULL_CITADEL_2 } from './levels/null-citadel-2';
import { NULL_CITADEL_3 } from './levels/null-citadel-3';
import { NULL_CITADEL_4 } from './levels/null-citadel-4';
import { NULL_CITADEL_SONGS } from './music';
import { NULL_CITADEL_SCENERY } from './scenery';
import { NULL_CITADEL_STORY } from './story';

export const NULL_CITADEL: WorldModule = {
  world: {
    id: 'null-citadel',
    name: 'Null Citadel',
    blurb: "Emperor Null's clockwork space station. Everything is SO tidy.",
    backdrop: 'bg-null-citadel-far',
    levels: ['null-citadel-1', 'null-citadel-2', 'null-citadel-3', 'null-citadel-4'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [NULL_CITADEL_1, NULL_CITADEL_2, NULL_CITADEL_3, NULL_CITADEL_4],
  enemies: NULL_CITADEL_ENEMIES,
  groundTargets: NULL_CITADEL_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: NULL_CITADEL_BOSSES,
  story: NULL_CITADEL_STORY,
  scenery: NULL_CITADEL_SCENERY,
  songs: NULL_CITADEL_SONGS,
  assets: NULL_CITADEL_ASSETS,
};
