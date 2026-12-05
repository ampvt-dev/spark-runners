/**
 * JUNK DIMENSION LOOKS: every Junk Dimension picture drawn by code, by its
 * asset key. The game uses these until the designer's real pictures arrive.
 * (Sir Lintsalot, the Odd Drone, the spark keys, the cracked wall and the
 * night ground are real pictures already: see design/notes/junk-dimension.md.)
 *
 * Only the game imports this (through ../../looks.ts), because drawing needs
 * Phaser and the tests run without it. The drawings themselves live in:
 *   kit.ts      shared colors and helpers
 *   grounds.ts  the void, the giant drawer, and the junk heaps
 *   props.ts    lost things along the edges
 *   robots.ts   the junk robots
 *   shop.ts     the Vac Pup and the Couch Cushion
 *   parts.ts    boss parts: Sir Lintsalot's brushes and lint balls
 */
import type { Drawer } from '../../../../game/drawKit';
import { drawDrawerGround, drawJunkMid, drawVoidGround } from './grounds';
import { JUNK_DIMENSION_PROPS } from './props';
import { drawBoot, drawDustBunny, drawSock, drawWindup } from './robots';
import { drawCouchCushionIcon, drawVacPup } from './shop';
import { JUNK_DIMENSION_GROUND_LOOKS } from './groundTargets';
import { JUNK_DIMENSION_PART_LOOKS } from './parts';

/** Each prop's asset key is "prop-junk-dimension-" plus its name. */
const propLooks = Object.fromEntries(Object.entries(JUNK_DIMENSION_PROPS).map(([name, draw]) => [`prop-junk-dimension-${name}`, draw]));

export const JUNK_DIMENSION_LOOKS: Record<string, Drawer> = {
  ...JUNK_DIMENSION_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  // Grounds (far) and the middle layer
  'bg-junk-dimension-far': drawVoidGround,
  'bg-junk-dimension-drawer-far': drawDrawerGround,
  'bg-junk-dimension-mid': drawJunkMid,
  // Props
  ...propLooks,
  // Robots
  'enemy-junk-dimension-sock': drawSock,
  'enemy-junk-dimension-dust-bunny': drawDustBunny,
  'enemy-junk-dimension-windup': drawWindup,
  'enemy-junk-dimension-boot': drawBoot,
  // Shop parts
  'wing-vac-pup': drawVacPup,
  'icon-shield-couch-cushion': drawCouchCushionIcon,
  // Boss parts (and the pieces bosses throw)
  ...JUNK_DIMENSION_PART_LOOKS,
};
