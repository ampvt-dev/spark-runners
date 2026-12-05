/**
 * SCENERY: each Rustfall level's background, built from layers.
 * Every level has its own place, colors and mood.
 *
 * From far to near:
 *   1. ground   – the far layer, scrolls slowest
 *   2. mid      – a see-through layer (ridges, canyon walls, girders) that scrolls faster
 *   3. props    – things along the edges (tires, drills, smokestacks...)
 *   4. clouds   – soft shadows drifting over everything
 *   5. weather  – dust, storm streaks, embers or snow flying past, fastest of all
 *   6. shade    – a see-through color on top, for the time of day
 *   7. light    – sunbeams, lightning, a furnace glow or the northern lights
 *
 * Mix and match! The speeds are in src/config/tuning.ts.
 */
import type { Scenery } from '../../types';

const props = (area: string, names: string[]) => names.map((p) => `prop-${area}-${p}`);

export const RUSTFALL_SCENERY: Record<string, Scenery> = {
  /** Level 1, Junk Run: golden junkyard dunes on a bright day. */
  'rustfall-day': {
    ground: 'bg-rustfall-far',
    mid: 'bg-rustfall-mid',
    props: props('rustfall', ['tires', 'gear', 'wreck', 'tower', 'pipes', 'rock']),
    clouds: 0.18,
    weather: 'dust',
  },
  /** Level 2, Crawler Canyon: deep red rock, mining drills, sunbeams slanting in. */
  'rustfall-canyon': {
    ground: 'bg-canyon-far',
    mid: 'bg-rustfall-canyon',
    props: props('canyon', ['boulder', 'drill', 'minecart', 'crystals', 'scaffold']),
    clouds: 0.08,
    weather: 'dust',
    shade: { color: 0x2a1840, alpha: 0.14 },
    light: 'sunbeams',
  },
  /** Level 3, Scrap Storm: grey storm flats, puddles, lightning rods and real lightning. */
  'rustfall-storm': {
    ground: 'bg-storm-far',
    mid: 'bg-rustfall-mid',
    tint: 0x9aa0a8,
    props: props('storm', ['rod', 'dish', 'fence', 'heap', 'tower']),
    clouds: 0.4,
    weather: 'storm',
    shade: { color: 0x1a2438, alpha: 0.22 },
    light: 'lightning',
  },
  /** Secret level, the Junk Vault: Kestrel's stash, a golden vault floor in warm light. */
  'rustfall-vault': {
    ground: 'bg-foundry-far',
    tint: 0xffd88a,
    props: props('foundry', ['barrels', 'conveyor', 'crane']).concat(props('rustfall', ['gear', 'tires'])),
    clouds: 0,
    light: 'sunbeams',
  },
  /** Level 4, Scrapjaw's Den: a dark foundry of steel plates and glowing molten metal. */
  'rustfall-foundry': {
    ground: 'bg-foundry-far',
    mid: 'bg-foundry-mid',
    props: props('foundry', ['stack', 'crusher', 'conveyor', 'barrels', 'warning', 'crane']),
    clouds: 0.25,
    weather: 'embers',
    shade: { color: 0x2a0a10, alpha: 0.18 },
    light: 'furnace',
  },
};
