/**
 * RUSTFALL, World 1: a desert planet made of junk. Home sweet home!
 *
 * Everything Rustfall adds to the game, in one place:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Rustfall robots       bosses.ts  the Magnet Crane and Scrapjaw
 *   story.ts   the prologue + Chapter 1  scenery.ts each level's background layers
 *   looks.ts   code-drawn grounds and props (the game loads it; see ../looks.ts)
 *
 * Rustfall's songs and most of its art list came first, so they still live in the shared
 * files (src/data/music.ts and src/data/assets.ts) next to the title and Hangar ones.
 * New Rustfall art (like its ground targets) goes in assets.ts here.
 */
import type { WorldModule } from '../../types';
import { RUSTFALL_ASSETS } from './assets';
import { RUSTFALL_BOSSES } from './bosses';
import { RUSTFALL_ENEMIES, RUSTFALL_GROUND_TARGETS } from './enemies';
import { RUSTFALL_1 } from './levels/rustfall-1';
import { RUSTFALL_2 } from './levels/rustfall-2';
import { RUSTFALL_3 } from './levels/rustfall-3';
import { RUSTFALL_4 } from './levels/rustfall-4';
import { RUSTFALL_VAULT } from './levels/rustfall-vault';
import { RUSTFALL_SCENERY } from './scenery';
import { RUSTFALL_STORY } from './story';

export const RUSTFALL: WorldModule = {
  world: {
    id: 'rustfall',
    name: 'Rustfall',
    blurb: 'A desert planet made of junk. Home sweet home!',
    backdrop: 'bg-rustfall-far',
    levels: ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'],
    secretLevels: ['rustfall-vault'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [RUSTFALL_1, RUSTFALL_2, RUSTFALL_3, RUSTFALL_4, RUSTFALL_VAULT],
  enemies: RUSTFALL_ENEMIES,
  groundTargets: RUSTFALL_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: RUSTFALL_BOSSES,
  story: RUSTFALL_STORY,
  scenery: RUSTFALL_SCENERY,
  assets: RUSTFALL_ASSETS, // new Rustfall art (the rest is in src/data/assets.ts)
};
