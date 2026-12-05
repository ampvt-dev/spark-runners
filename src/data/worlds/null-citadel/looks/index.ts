/**
 * NULL CITADEL LOOKS: every Null Citadel picture drawn by code, by its asset key.
 * The game uses these until the designer's real pictures arrive.
 *
 * Only the game imports this (through ../../looks.ts), because drawing needs
 * Phaser and the tests run without it. The drawings themselves live in:
 *   kit.ts      shared colors and helpers (cogs, crowns, ring eyes)
 *   grounds.ts  the far grounds and see-through middle layers
 *   props.ts    the cabinets, cogs, bells and banners along the edges
 *   robots.ts   Null's office robots
 *   bosses.ts   the Cuckoo Clock and Emperor Null (five phases)
 *   parts.ts    boss parts: Null's mops and megaphone, the cuckoo bird
 *   items.ts    NUL-1's portraits and the shop items
 */
import type { Drawer } from '../../../../game/drawKit';
import { drawCuckooClock, drawEmperorNull } from './bosses';
import { drawClockGround, drawClockMid, drawConveyorGround, drawHallsGround, drawPillarsMid, drawThroneGround } from './grounds';
import { drawBrassBellIcon, drawCogCannonIcon, drawCogMount, drawCogShot, drawCuckooWing, drawNul1 } from './items';
import { NULL_CITADEL_PROPS } from './props';
import { drawAlarm, drawCabinetTank, drawCabinetTurret, drawCogSpinner, drawCrawler, drawStapler, drawTidy } from './robots';
import { NULL_CITADEL_GROUND_LOOKS } from './groundTargets';
import { NULL_CITADEL_PART_LOOKS } from './parts';

/** Each prop's asset key is "prop-null-citadel-" plus its name. */
const propLooks = Object.fromEntries(Object.entries(NULL_CITADEL_PROPS).map(([name, draw]) => [`prop-null-citadel-${name}`, draw]));

export const NULL_CITADEL_LOOKS: Record<string, Drawer> = {
  ...NULL_CITADEL_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  // Grounds (far) and middle layers
  'bg-null-citadel-far': drawHallsGround,
  'bg-null-citadel-conveyor-far': drawConveyorGround,
  'bg-null-citadel-clock-far': drawClockGround,
  'bg-null-citadel-throne-far': drawThroneGround,
  'bg-null-citadel-mid': drawPillarsMid,
  'bg-null-citadel-clock-mid': drawClockMid,
  // Props
  ...propLooks,
  // Robots
  'enemy-null-citadel-tidy': drawTidy,
  'enemy-null-citadel-stapler': drawStapler,
  'enemy-null-citadel-cabinet': drawCabinetTank,
  'enemy-null-citadel-cabinet-turret': drawCabinetTurret,
  'enemy-null-citadel-cog': drawCogSpinner,
  'enemy-null-citadel-crawler': drawCrawler,
  'enemy-null-citadel-alarm': drawAlarm,
  // Bosses
  'miniboss-null-citadel-cuckoo-clock': (g, w, h, ink) => drawCuckooClock(g, w, h, ink, false),
  'miniboss-null-citadel-cuckoo-clock-cuckoo': (g, w, h, ink) => drawCuckooClock(g, w, h, ink, true),
  'boss-null-citadel-emperor-null': (g, w, h, ink) => drawEmperorNull(g, w, h, ink, 'tidy'),
  'boss-null-citadel-emperor-null-snip': (g, w, h, ink) => drawEmperorNull(g, w, h, ink, 'snip'),
  'boss-null-citadel-emperor-null-helpers': (g, w, h, ink) => drawEmperorNull(g, w, h, ink, 'helpers'),
  'boss-null-citadel-emperor-null-loud': (g, w, h, ink) => drawEmperorNull(g, w, h, ink, 'loud'),
  'boss-null-citadel-emperor-null-glitch': (g, w, h, ink) => drawEmperorNull(g, w, h, ink, 'glitch'),
  // The ending: NUL-1
  'portrait-nul1-happy': (g, w, h, ink) => drawNul1(g, w, h, ink, false),
  'portrait-nul1-worried': (g, w, h, ink) => drawNul1(g, w, h, ink, true),
  // Shop items
  'icon-shield-brass-bell': drawBrassBellIcon,
  'icon-nose-cog-cannon': drawCogCannonIcon,
  'mount-nose-cog-cannon': drawCogMount,
  'shot-player-cog': drawCogShot,
  'wing-cuckoo': drawCuckooWing,
  // Boss parts (and the pieces bosses throw)
  ...NULL_CITADEL_PART_LOOKS,
};
