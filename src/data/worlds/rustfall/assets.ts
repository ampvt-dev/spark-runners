/**
 * ASSETS: Rustfall's own pictures, for the designer's list.
 * `npm run assets` turns this into ASSETS.md.
 *
 * Most of Rustfall's art was listed before worlds had their own folders, so
 * it lives in src/data/assets.ts. New Rustfall art goes here.
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/rustfall/looks.ts), so nothing is blocked.
 */
import { section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const RF = WORLD_ACCENT.rustfall;

export const RUSTFALL_ASSETS = [
  ...section(2, 'Rustfall ground targets (things on the ground to blow up)', groundArt('rustfall', RF, {
    heap: ['junk-heap', 'Junk Heap: a low heap of rusty scrap on the sand (bent panels, a wheel, bolts, a spring), with bright bits that glint so it looks worth blasting. No eye: it is just junk.'],
    turret: [
      'gun-post',
      'Gun Post body: a squat round metal post bolted onto a sandy slab, rust streaks and rivets, one ring eye on its front edge (the bottom).',
      'Gun Post gun: a small round dome with one short, stubby barrel.',
    ],
    base: ['scrap-fort', 'Scrap Fort: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a gun slit at the front (the bottom) and one big ring eye on the roof.'],
  })),
];
