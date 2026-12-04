/**
 * SCENERY: each level's background, built from layers.
 *
 * From far to near:
 *   1. ground   – the far layer, scrolls slowest
 *   2. mid      – a see-through layer (ridges, canyon walls) that scrolls faster
 *   3. props    – things along the edges (tires, towers...)
 *   4. clouds   – soft shadows drifting over everything
 *   5. weather  – dust or sand flying past, fastest of all
 *   6. shade    – a see-through color on top, for the time of day
 *
 * Mix and match! The speeds are in src/config/tuning.ts.
 */
import type { Scenery } from './types';

const RUSTFALL_PROPS = ['tires', 'gear', 'wreck', 'tower', 'pipes', 'rock'].map((p) => `prop-rustfall-${p}`);

export const SCENERY: Record<string, Scenery> = {
  /** Bright desert day. */
  'rustfall-day': {
    ground: 'bg-rustfall-far',
    mid: 'bg-rustfall-mid',
    props: RUSTFALL_PROPS,
    clouds: 0.18,
    weather: 'dust',
  },
  /** Deep canyon: tall walls along the edges, a little darker. */
  'rustfall-canyon': {
    ground: 'bg-rustfall-far',
    tint: 0xe0c0b0,
    mid: 'bg-rustfall-canyon',
    props: ['prop-rustfall-rock', 'prop-rustfall-pipes', 'prop-rustfall-wreck', 'prop-rustfall-tower'],
    propTint: 0xd8b8a8,
    clouds: 0.1,
    weather: 'dust',
    shade: { color: 0x3a1f2e, alpha: 0.12 },
  },
  /** A sandstorm: orange sky, sand whipping past. */
  'rustfall-storm': {
    ground: 'bg-rustfall-far',
    tint: 0xffd0a0,
    mid: 'bg-rustfall-mid',
    props: RUSTFALL_PROPS,
    propTint: 0xf0c090,
    clouds: 0.3,
    weather: 'storm',
    shade: { color: 0xc8682a, alpha: 0.16 },
  },
  /** Dusk at Scrapjaw's den: purple light and glowing embers. */
  'rustfall-dusk': {
    ground: 'bg-rustfall-far',
    tint: 0xb0a0c8,
    mid: 'bg-rustfall-canyon',
    props: ['prop-rustfall-tower', 'prop-rustfall-wreck', 'prop-rustfall-gear', 'prop-rustfall-pipes'],
    propTint: 0xa898c0,
    clouds: 0.22,
    weather: 'embers',
    shade: { color: 0x2a1a4a, alpha: 0.22 },
  },
};
