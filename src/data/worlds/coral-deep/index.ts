/**
 * CORAL DEEP, World 4: an ocean planet of glowing reefs, kelp forests,
 * shipwrecks and bubbling vents, seen from above through clear water.
 *
 * Emperor Null built helper robots to tidy it faster, and they follow orders
 * a bit too well. Everything Coral Deep adds to the game is in this folder:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Coral Deep robots     bosses.ts  Octo-Mop and the Tide Dredger
 *   story.ts   Chapter 4                 scenery.ts each level's background layers
 *   music.ts   the songs                 assets.ts  the pictures and sounds (for ASSETS.md)
 *   looks/     code-drawn placeholder art (the game loads it; see ../looks.ts)
 *
 * You reach Coral Deep by clearing the world before it (src/systems/unlocks.ts).
 */
import type { WorldModule } from '../../types';
import { CORAL_DEEP_ASSETS } from './assets';
import { CORAL_DEEP_BOSSES } from './bosses';
import { CORAL_DEEP_ENEMIES, CORAL_DEEP_GROUND_TARGETS } from './enemies';
import { CORAL_DEEP_1 } from './levels/coral-deep-1';
import { CORAL_DEEP_2 } from './levels/coral-deep-2';
import { CORAL_DEEP_3 } from './levels/coral-deep-3';
import { CORAL_DEEP_4 } from './levels/coral-deep-4';
import { CORAL_DEEP_GROTTO } from './levels/coral-deep-grotto';
import { CORAL_DEEP_SONGS } from './music';
import { CORAL_DEEP_SCENERY } from './scenery';
import { CORAL_DEEP_STORY } from './story';

export const CORAL_DEEP: WorldModule = {
  world: {
    id: 'coral-deep',
    name: 'Coral Deep',
    blurb: 'An ocean planet of glowing reefs and sunken ships. Splash!',
    backdrop: 'bg-coral-deep-far',
    levels: ['coral-deep-1', 'coral-deep-2', 'coral-deep-3', 'coral-deep-4'],
    secretLevels: ['coral-deep-grotto'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [CORAL_DEEP_1, CORAL_DEEP_2, CORAL_DEEP_3, CORAL_DEEP_4, CORAL_DEEP_GROTTO],
  enemies: CORAL_DEEP_ENEMIES,
  groundTargets: CORAL_DEEP_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: CORAL_DEEP_BOSSES,
  story: CORAL_DEEP_STORY,
  scenery: CORAL_DEEP_SCENERY,
  songs: CORAL_DEEP_SONGS,
  assets: CORAL_DEEP_ASSETS,
};
