/**
 * NEON BAZAAR, World 5: a night-market city planet, seen from above.
 * Rooftops, crowded market lanes, neon signs, stalls and hover-carts.
 * It's where Null bought his crown and a very loud speaker.
 *
 * Everything Neon Bazaar adds to the game, in one place (same layout as
 * src/data/worlds/frostline/):
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the shop-robots           bosses.ts  the Mega Register and the Ad-Bot Blimp
 *   story.ts   Chapter 5                 scenery.ts each level's background layers
 *   music.ts   the songs                 assets.ts  the pictures and sounds (for ASSETS.md)
 *   colors.ts  the neon colors           looks.ts   code-drawn placeholder art (the game loads it; see ../looks.ts)
 *
 * New here: shop-robots shout sales pitches, and a loudspeaker announces
 * silly sales during each level (src/systems/loudspeaker.ts).
 *
 * You reach Neon Bazaar by clearing the world before it (src/systems/unlocks.ts).
 */
import type { WorldModule } from '../../types';
import { NEON_BAZAAR_ASSETS } from './assets';
import { NEON_BAZAAR_BOSSES } from './bosses';
import { NEON_BAZAAR_ENEMIES, NEON_BAZAAR_GROUND_TARGETS } from './enemies';
import { NEON_BAZAAR_1 } from './levels/neon-bazaar-1';
import { NEON_BAZAAR_2 } from './levels/neon-bazaar-2';
import { NEON_BAZAAR_3 } from './levels/neon-bazaar-3';
import { NEON_BAZAAR_4 } from './levels/neon-bazaar-4';
import { NEON_BAZAAR_SHOP } from './levels/neon-bazaar-shop';
import { NEON_BAZAAR_SONGS } from './music';
import { NEON_BAZAAR_SCENERY } from './scenery';
import { NEON_BAZAAR_STORY } from './story';

export const NEON_BAZAAR: WorldModule = {
  world: {
    id: 'neon-bazaar',
    name: 'Neon Bazaar',
    blurb: 'A night-market city of neon signs. Everything is for sale!',
    backdrop: 'bg-neon-bazaar-far',
    levels: ['neon-bazaar-1', 'neon-bazaar-2', 'neon-bazaar-3', 'neon-bazaar-4'],
    secretLevels: ['neon-bazaar-shop'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [NEON_BAZAAR_1, NEON_BAZAAR_2, NEON_BAZAAR_3, NEON_BAZAAR_4, NEON_BAZAAR_SHOP],
  enemies: NEON_BAZAAR_ENEMIES,
  groundTargets: NEON_BAZAAR_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: NEON_BAZAAR_BOSSES,
  story: NEON_BAZAAR_STORY,
  scenery: NEON_BAZAAR_SCENERY,
  songs: NEON_BAZAAR_SONGS,
  assets: NEON_BAZAAR_ASSETS,
};
