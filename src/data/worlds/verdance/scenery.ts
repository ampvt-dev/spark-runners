/**
 * SCENERY: each Verdance level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * Verdance is a jungle planet. Each level has its own place and mood, and
 * each one keeps a dark, calm lane down the middle so pink bullets stand out:
 *   Canopy Run       – giant leaves at the edges, a dark river in the middle, sunbeams
 *   Waterfall Gorge  – mossy cliffs with waterfalls, a deep dark pool
 *   The Hedge Maze   – rows of trimmed cube hedges and stripy mowed lawns
 *   The Cube Factory – conveyor belts of cubes, green sap glowing at the edges
 *   Glowcap Grotto   – the secret: a dark cave full of glowing mushrooms
 *
 * `drift` adds floaty bits: 'leaves' twirl down, 'spores' glow and float up.
 */
import type { Scenery } from '../../types';

const props = (names: string[]) => names.map((p) => `prop-verdance-${p}`);

export const VERDANCE_SCENERY: Record<string, Scenery> = {
  /** Level 1, Canopy Run: the jungle roof from above, a dark river winding through it. */
  'verdance-canopy': {
    ground: 'bg-verdance-far',
    mid: 'bg-verdance-mid',
    props: props(['giant-leaf', 'mushrooms', 'cube-tree', 'fern', 'log']),
    clouds: 0.12,
    light: 'sunbeams',
    lightColor: 0xd8ffa0, // green-gold light through the leaves
    drift: 'leaves',
  },
  /** Level 2, Waterfall Gorge: mossy cliffs, white waterfalls, a dark pool below. */
  'verdance-falls': {
    ground: 'bg-verdance-falls-far',
    mid: 'bg-verdance-falls-mid',
    props: props(['rock', 'lily', 'pool', 'fern', 'mushrooms']),
    clouds: 0.05,
    shade: { color: 0x0a2a2a, alpha: 0.12 },
    drift: 'leaves',
  },
  /** Level 3, The Hedge Maze: the "tidied" jungle, all cubes and stripes. */
  'verdance-maze': {
    ground: 'bg-verdance-maze-far',
    props: props(['cube-bush', 'cube-tree', 'clippings', 'sign']),
    clouds: 0.2,
    light: 'sunbeams',
    lightColor: 0xf0ffc8,
  },
  /** Level 4, The Cube Factory: conveyor belts, saw blades and glowing green sap. */
  'verdance-factory': {
    ground: 'bg-verdance-factory-far',
    mid: 'bg-verdance-factory-mid',
    props: props(['crate', 'saw', 'warning', 'clippings']),
    clouds: 0.15,
    shade: { color: 0x0a1a0a, alpha: 0.18 },
    light: 'furnace',
    lightColor: 0x7aff6a, // glowing green sap
  },
  /** Secret level, Glowcap Grotto: a dark cave, glowing mushrooms, spores floating up. */
  'verdance-grotto': {
    ground: 'bg-verdance-grotto-far',
    props: props(['glowcap', 'mushrooms', 'pool', 'glowcap']),
    clouds: 0,
    shade: { color: 0x061a1a, alpha: 0.15 },
    light: 'aurora',
    lightColor: 0x7affb0,
    drift: 'spores',
  },
};
