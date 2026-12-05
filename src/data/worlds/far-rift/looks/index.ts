/**
 * FAR RIFT LOOKS: every Far Rift (and Supernova shop) picture drawn by code,
 * by its asset key. The game uses these until the designer's real pictures arrive.
 *
 * Only the game imports this (through ../../looks.ts), because drawing needs
 * Phaser and the tests run without it. The drawings themselves live in:
 *   kit.ts      shared colors and helpers (old TVs, crystals, cracks of light)
 *   grounds.ts  the far grounds and the see-through middle layer
 *   props.ts    crystals, broken TVs, dishes and little tears along the edges
 *   robots.ts   the glitchy robots
 *   bosses.ts   the Loading Wheel and Static Prime
 *   parts.ts    boss parts: Static Prime's volume knobs and static blobs
 *   extras.ts   Static Prime's portraits and the Supernova Hangar parts
 */
import type { Drawer } from '../../../../game/drawKit';
import { drawLoadingWheel, drawStaticPrime } from './bosses';
import { drawHaloIcon, drawStarShot, drawStarShowerIcon, drawStarShowerMount, drawStaticPortrait, drawTwinkle } from './extras';
import { drawBufferGround, drawRiftMid, drawSignalGround, drawSnowGround, drawTearGround } from './grounds';
import { FAR_RIFT_PROPS } from './props';
import { drawBlip, drawEcho, drawHum, drawRabbitEars, drawRabbitEarsTurret, drawScrambler, drawSparkPlug } from './robots';
import { FAR_RIFT_GROUND_LOOKS } from './groundTargets';
import { FAR_RIFT_PART_LOOKS } from './parts';

/** Each prop's asset key is "prop-far-rift-" plus its name. */
const propLooks = Object.fromEntries(Object.entries(FAR_RIFT_PROPS).map(([name, draw]) => [`prop-far-rift-${name}`, draw]));

export const FAR_RIFT_LOOKS: Record<string, Drawer> = {
  ...FAR_RIFT_GROUND_LOOKS, // ground targets: a heap, a turret and its gun, and a little base
  // Grounds (far) and the middle layer
  'bg-far-rift-far': drawTearGround,
  'bg-far-rift-snow-far': drawSnowGround,
  'bg-far-rift-buffer-far': drawBufferGround,
  'bg-far-rift-signal-far': drawSignalGround,
  'bg-far-rift-mid': drawRiftMid,
  // Props
  ...propLooks,
  // Robots
  'enemy-far-rift-blip': drawBlip,
  'enemy-far-rift-scrambler': drawScrambler,
  'enemy-far-rift-rabbit-ears': drawRabbitEars,
  'enemy-far-rift-rabbit-ears-turret': drawRabbitEarsTurret,
  'enemy-far-rift-echo': drawEcho,
  'enemy-far-rift-hum': drawHum,
  'enemy-far-rift-spark-plug': drawSparkPlug,
  // Bosses (Static Prime: one look per phase)
  'miniboss-far-rift-loading-wheel': drawLoadingWheel,
  'boss-far-rift-static-prime-1': (g, w, h, ink, _c, key) => drawStaticPrime(g, w, h, ink, 1, key),
  'boss-far-rift-static-prime-2': (g, w, h, ink, _c, key) => drawStaticPrime(g, w, h, ink, 2, key),
  'boss-far-rift-static-prime-3': (g, w, h, ink, _c, key) => drawStaticPrime(g, w, h, ink, 3, key),
  'boss-far-rift-static-prime-4': (g, w, h, ink, _c, key) => drawStaticPrime(g, w, h, ink, 4, key),
  // Story portraits
  'portrait-static-prime-neutral': drawStaticPortrait,
  'portrait-static-prime-happy': drawStaticPortrait,
  'portrait-static-prime-worried': drawStaticPortrait,
  // Supernova Hangar tier
  'icon-nose-star-shower': drawStarShowerIcon,
  'mount-nose-star-shower': drawStarShowerMount,
  'shot-player-star': drawStarShot,
  'icon-shield-halo': drawHaloIcon,
  'wing-twinkle': drawTwinkle,
  // Boss parts (and the pieces bosses throw)
  ...FAR_RIFT_PART_LOOKS,
};
