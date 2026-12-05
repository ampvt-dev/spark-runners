/**
 * GALAXY MAP RULES: which worlds you can visit, how far you've got in each,
 * and where things sit on the maps.
 *
 *  - A world is open once its first level is open (clear the last level of
 *    one world and the next world opens; see src/systems/unlocks.ts).
 *  - Worlds you can't reach yet show as "???". A hidden world (the Junk
 *    Dimension) stays "???" until you've found enough secrets.
 *  - Each world shows its levels cleared, secrets left and Memory Chips found.
 */
import type { Level, World } from '../data/types';
import type { Progress } from './save';
import { isLevelOpen } from './unlocks';

export interface Spot {
  x: number;
  y: number;
}

export interface WorldStats {
  done: number; // trail levels cleared
  total: number; // trail levels
  secretsLeft: number; // secrets in this world not found yet
  chipsFound: number;
  chipsTotal: number;
}

/** Things with an id that live in a level (like Memory Chips). */
interface InLevel {
  id: string;
  levelId: string;
}

export function isWorldOpen(progress: Progress, worlds: World[], world: World): boolean {
  return world.levels.length > 0 && isLevelOpen(progress, worlds, world.levels[0]);
}

/** Every level in a world: the trail first, then the secret ones. */
export function worldLevelIds(world: World): string[] {
  return [...world.levels, ...(world.secretLevels ?? [])];
}

export function worldStats(progress: Progress, world: World, levels: Level[], chips: InLevel[]): WorldStats {
  const ids = worldLevelIds(world);
  const secrets = levels.filter((l) => ids.includes(l.id)).flatMap((l) => l.secrets ?? []);
  const chipsHere = chips.filter((c) => ids.includes(c.levelId));
  return {
    done: world.levels.filter((id) => progress.levelsDone.includes(id)).length,
    total: world.levels.length,
    secretsLeft: secrets.filter((s) => !progress.secretsFound.includes(s.id)).length,
    chipsFound: chipsHere.filter((c) => progress.memoryChips.includes(c.id)).length,
    chipsTotal: chipsHere.length,
  };
}

/**
 * The world to show first: the one with your checkpoint, or else the newest
 * open world that still has a level to clear, or else the last open one.
 * (A hidden world like the Junk Dimension is a side trip: it's only shown
 * first if your checkpoint is there.)
 */
export function currentWorld(progress: Progress, worlds: World[]): World {
  const checkpoint = progress.checkpoint?.level;
  const withCheckpoint = checkpoint ? worlds.find((w) => worldLevelIds(w).includes(checkpoint)) : undefined;
  if (withCheckpoint) return withCheckpoint;
  const open = worlds.filter((w) => !w.hidden && isWorldOpen(progress, worlds, w));
  const unfinished = open.filter((w) => w.levels.some((id) => !progress.levelsDone.includes(id)));
  return unfinished[unfinished.length - 1] ?? open[open.length - 1] ?? worlds[0];
}

/**
 * Where `count` level nodes sit on a world's map: a trail zig-zagging up the
 * screen from the bottom left. Fits up to about 7 nodes.
 */
export function trailSpots(count: number, top = 230, bottom = 680, left = 210, right = 540): Spot[] {
  if (count <= 0) return [];
  if (count === 1) return [{ x: (left + right) / 2, y: (top + bottom) / 2 }];
  const step = (bottom - top) / (count - 1);
  return Array.from({ length: count }, (_, i) => ({
    x: i % 2 === 0 ? left : right,
    y: Math.round(bottom - i * step),
  }));
}

/**
 * Where a secret level sits: beside the level whose secret opens it, out
 * toward the side of the screen with more room.
 */
export function secretSpot(source: Spot, screenW: number): Spot {
  const goRight = source.x < screenW / 2;
  return { x: goRight ? screenW - 110 : 110, y: source.y + 70 };
}

/** Where each world sits on the galaxy map: a winding path from the bottom up. */
export function galaxySpots(count: number, screenW: number, top = 250, bottom = 800): Spot[] {
  if (count <= 0) return [];
  const step = count > 1 ? (bottom - top) / (count - 1) : 0;
  // left, right, middle, again... The side lanes sit wide apart, so a planet's
  // name and stats never run into the planet in the middle lane next to it.
  const lanes = [0.2, 0.8, 0.5];
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(screenW * lanes[i % lanes.length]),
    y: Math.round(count > 1 ? bottom - i * step : (top + bottom) / 2),
  }));
}
