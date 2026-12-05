/**
 * CORAL DEEP LOOKS: every Coral Deep picture drawn by code, by its asset key.
 * The game uses these until the designer's real pictures arrive.
 *
 * Only the game imports this (through ../../looks.ts), because drawing needs
 * Phaser and the tests run without it. The drawings themselves live in:
 *   kit.ts      shared colors and helpers
 *   grounds.ts  the far grounds and see-through middle layers
 *   props.ts    the corals, shells and shipwreck bits along the edges
 *   robots.ts   Null's helper robots
 *   bosses.ts   Octo-Mop and the Tide Dredger
 *   parts.ts    boss parts: the mop, the claw scoops, the barnacle mines
 */
import type { Drawer } from '../../../../game/drawKit';
import { drawDredger, drawOctoMop } from './bosses';
import { drawKelpGround, drawKelpMid, drawReefGround, drawReefMid, drawTrenchMid, drawVentsGround, drawWreckGround } from './grounds';
import { CORAL_DEEP_PROPS } from './props';
import { drawBuffer, drawCrab, drawJelly, drawPeeker, drawPuffer, drawRowBot, drawSub, drawSubTurret } from './robots';
import { CORAL_DEEP_GROUND_LOOKS } from './groundTargets';
import { CORAL_DEEP_PART_LOOKS } from './parts';

/** Each prop's asset key is "prop-coral-deep-" plus its name. */
const propLooks = Object.fromEntries(Object.entries(CORAL_DEEP_PROPS).map(([name, draw]) => [`prop-coral-deep-${name}`, draw]));

export const CORAL_DEEP_LOOKS: Record<string, Drawer> = {
  ...CORAL_DEEP_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  // Grounds (far) and middle layers
  'bg-coral-deep-far': drawReefGround,
  'bg-coral-deep-kelp-far': drawKelpGround,
  'bg-coral-deep-wreck-far': drawWreckGround,
  'bg-coral-deep-vents-far': drawVentsGround,
  'bg-coral-deep-mid': drawReefMid,
  'bg-coral-deep-kelp-mid': drawKelpMid,
  'bg-coral-deep-trench-mid': drawTrenchMid,
  // Props
  ...propLooks,
  // Robots
  'enemy-coral-deep-buffer': drawBuffer,
  'enemy-coral-deep-rowbot': drawRowBot,
  'enemy-coral-deep-jelly': drawJelly,
  'enemy-coral-deep-puffer': drawPuffer,
  'enemy-coral-deep-sub': drawSub,
  'enemy-coral-deep-sub-turret': drawSubTurret,
  'enemy-coral-deep-crab': drawCrab,
  'enemy-coral-deep-peeker': drawPeeker,
  // Bosses
  'miniboss-coral-deep-octo-mop': drawOctoMop,
  'boss-coral-deep-tide-dredger': (g, w, h, ink) => drawDredger(g, w, h, ink, 'base'),
  'boss-coral-deep-tide-dredger-attack': (g, w, h, ink) => drawDredger(g, w, h, ink, 'attack'),
  'boss-coral-deep-tide-dredger-damaged': (g, w, h, ink) => drawDredger(g, w, h, ink, 'damaged'),
  // Boss parts (and the pieces bosses throw)
  ...CORAL_DEEP_PART_LOOKS,
};
