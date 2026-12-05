/**
 * VERDANCE LOOKS: every Verdance picture the game draws by code, by its
 * asset key, until the designer's real pictures arrive.
 *
 * The drawings live in small files in draw/:
 *   kit.ts      the jungle colors and little shared helpers
 *   grounds.ts  the five grounds and three middle layers
 *   props.ts    leaves, mushrooms, cube trees, crates...
 *   robots.ts   the Verdance gang (and the secret Seed Snatcher)
 *   bosses.ts   Big Snip and the Logger Walker
 *   shop.ts     the Seed Spitter, Bark Shield and Bumble Bot
 *
 * Only the game loads this (through ../looks.ts): drawing needs Phaser.
 */
import type { Drawer } from '../../../game/drawKit';
import { drawBigSnip, drawLoggerWalker } from './draw/bosses';
import {
  drawCanopyGround,
  drawCanopyMid,
  drawFactoryGround,
  drawFactoryMid,
  drawFallsGround,
  drawFallsMid,
  drawGrottoGround,
  drawMazeGround,
} from './draw/grounds';
import { VERDANCE_PROPS } from './draw/props';
import { drawBlower, drawCube, drawCubelet, drawMower, drawMowerTurret, drawSnatcher, drawSnipper, drawTrimmer } from './draw/robots';
import { drawBarkShieldIcon, drawBumbleBot, drawSeedSpitterIcon, drawSeedSpitterMount } from './draw/shop';
import { VERDANCE_GROUND_LOOKS } from './draw/groundTargets';
import { VERDANCE_PART_LOOKS } from './draw/parts';

/** The props, under their full asset keys (like 'prop-verdance-fern'). */
const props: Record<string, Drawer> = {};
for (const [name, draw] of Object.entries(VERDANCE_PROPS)) {
  props[`prop-verdance-${name}`] = draw;
}

/** Every Verdance picture drawn by code, by its asset key. */
export const VERDANCE_LOOKS: Record<string, Drawer> = {
  ...VERDANCE_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  // Grounds and middle layers
  'bg-verdance-far': drawCanopyGround,
  'bg-verdance-falls-far': drawFallsGround,
  'bg-verdance-maze-far': drawMazeGround,
  'bg-verdance-factory-far': drawFactoryGround,
  'bg-verdance-grotto-far': drawGrottoGround,
  'bg-verdance-mid': drawCanopyMid,
  'bg-verdance-falls-mid': drawFallsMid,
  'bg-verdance-factory-mid': drawFactoryMid,
  ...props,
  // Robots
  'enemy-verdance-snipper': drawSnipper,
  'enemy-verdance-blower': drawBlower,
  'enemy-verdance-mower': drawMower,
  'enemy-verdance-mower-turret': drawMowerTurret,
  'enemy-verdance-trimmer': drawTrimmer,
  'enemy-verdance-cube': drawCube,
  'enemy-verdance-cubelet': drawCubelet,
  'enemy-verdance-snatcher': drawSnatcher,
  // Bosses
  'miniboss-verdance-big-snip': drawBigSnip,
  'boss-verdance-logger-walker': (g, w, h, ink) => drawLoggerWalker(g, w, h, ink, 'base'),
  'boss-verdance-logger-walker-attack': (g, w, h, ink) => drawLoggerWalker(g, w, h, ink, 'attack'),
  'boss-verdance-logger-walker-damaged': (g, w, h, ink) => drawLoggerWalker(g, w, h, ink, 'damaged'),
  // Shop parts
  'icon-tail-seed-spitter': drawSeedSpitterIcon,
  'mount-tail-seed-spitter': drawSeedSpitterMount,
  'icon-shield-bark-shield': drawBarkShieldIcon,
  'wing-bumble-bot': drawBumbleBot,
  // Boss parts (and the pieces bosses throw)
  ...VERDANCE_PART_LOOKS,
};
