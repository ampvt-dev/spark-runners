/**
 * THE JUNK DIMENSION, the secret world: a pocket of space where everything
 * Emperor Null ever tidied "away" ends up. Odd socks, lone shoes, broken
 * toys, bolts that fit nothing, all floating in a purple-and-gold void.
 *
 * It's HIDDEN: a "???" planet on the galaxy map, off the flight path, until
 * you've found 5 secrets anywhere in the galaxy (World.hidden, and
 * hiddenWorldOpen in src/systems/unlocks.ts). Three of its doors hide in
 * Rustfall: the Odd Drone in Junk Run, three spark keys in Scrap Storm, and a
 * cracked wall in Scrapjaw's Den. Every level here breaks a rule.
 *
 * Everything the Junk Dimension adds to the game is in this folder:
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the junk robots (and the secret Odd Drone)
 *   bosses.ts  Sir Lintsalot, the giant robot vacuum
 *   story.ts   the Secret Chapter       scenery.ts each level's background layers
 *   music.ts   the songs                assets.ts  the pictures and sounds (for ASSETS.md)
 *   looks/     code-drawn placeholder art (the game loads it; see ../looks.ts)
 */
import type { WorldModule } from '../../types';
import { JUNK_DIMENSION_ASSETS } from './assets';
import { JUNK_DIMENSION_BOSSES } from './bosses';
import { JUNK_DIMENSION_ENEMIES, JUNK_DIMENSION_GROUND_TARGETS } from './enemies';
import { JUNK_DIMENSION_1 } from './levels/junk-dimension-1';
import { JUNK_DIMENSION_DRAWER } from './levels/junk-dimension-drawer';
import { JUNK_DIMENSION_LOST_FOUND } from './levels/junk-dimension-lost-found';
import { JUNK_DIMENSION_NIGHT } from './levels/junk-dimension-night';
import { JUNK_DIMENSION_SONGS } from './music';
import { JUNK_DIMENSION_SCENERY } from './scenery';
import { JUNK_DIMENSION_STORY } from './story';

/**
 * THE THRESHOLD: how many secrets (from anywhere) open the Junk Dimension.
 * The game has 8 secrets so far (Rustfall alone has 4), so a pilot can miss
 * a few and still get in.
 */
export const JUNK_DIMENSION_SECRETS_NEEDED = 5;

export const JUNK_DIMENSION: WorldModule = {
  world: {
    id: 'junk-dimension',
    name: 'The Junk Dimension',
    blurb: 'Where everything Null threw away ends up. Odd socks ahoy!',
    backdrop: 'bg-junk-dimension-far',
    levels: ['junk-dimension-1'],
    secretLevels: ['junk-dimension-drawer', 'junk-dimension-lost-found', 'junk-dimension-night'],
    hidden: { secretsNeeded: JUNK_DIMENSION_SECRETS_NEEDED },
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [JUNK_DIMENSION_1, JUNK_DIMENSION_DRAWER, JUNK_DIMENSION_LOST_FOUND, JUNK_DIMENSION_NIGHT],
  enemies: JUNK_DIMENSION_ENEMIES,
  groundTargets: JUNK_DIMENSION_GROUND_TARGETS, // heaps, turrets and little bases on the ground
  bosses: JUNK_DIMENSION_BOSSES,
  story: JUNK_DIMENSION_STORY,
  scenery: JUNK_DIMENSION_SCENERY,
  songs: JUNK_DIMENSION_SONGS,
  assets: JUNK_DIMENSION_ASSETS,
};
