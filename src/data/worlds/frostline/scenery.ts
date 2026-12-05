/**
 * SCENERY: each Frostline level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * Frostline is an icy blue moon, split by deep canyon cracks. Each level
 * has its own place and mood:
 *   Crackle Plains   – bright snowfields and long blue cracks, gentle snow
 *   Frozen Lake      – smooth dark ice under the northern lights
 *   Whiteout         – a grey-white blizzard, snow blowing sideways
 *   The Ice Fortress – dark blue walls, cold cyan glow, warning beacons
 *   Crystal Cave     – the secret: purple crystals glittering in the dark
 */
import type { Scenery } from '../../types';

const props = (names: string[]) => names.map((p) => `prop-frostline-${p}`);

export const FROSTLINE_SCENERY: Record<string, Scenery> = {
  /** Level 1, Crackle Plains: white snowfields split by long canyon cracks. */
  'frostline-cracks': {
    ground: 'bg-frostline-far',
    mid: 'bg-frostline-mid',
    props: props(['ice-rock', 'crystals', 'wreck', 'geyser', 'drift']),
    clouds: 0.1,
    weather: 'snow',
  },
  /** Level 2, Frozen Lake: glassy dark-blue ice, holes and floes, the aurora overhead. */
  'frostline-lake': {
    ground: 'bg-frostline-lake-far',
    props: props(['hole', 'floe', 'snowbot', 'drift', 'crystals']),
    clouds: 0.06,
    weather: 'snow',
    shade: { color: 0x1a2a5a, alpha: 0.18 },
    light: 'aurora',
  },
  /** Level 3, Whiteout: the plains again, lost in a howling blizzard. */
  'frostline-storm': {
    ground: 'bg-frostline-storm-far',
    mid: 'bg-frostline-mid',
    tint: 0xc8d0dc,
    props: props(['pylon', 'drift', 'sled', 'ice-rock']),
    clouds: 0.35,
    weather: 'blizzard',
    shade: { color: 0xdfe6f0, alpha: 0.12 },
  },
  /** Level 4, The Ice Fortress: dark blue ice walls, frost cannons, a cold cyan glow. */
  'frostline-fortress': {
    ground: 'bg-frostline-fortress-far',
    mid: 'bg-frostline-fortress-mid',
    props: props(['pillar', 'cannon', 'vent', 'warning']),
    clouds: 0.15,
    weather: 'snow',
    shade: { color: 0x0a1a3a, alpha: 0.2 },
    light: 'furnace',
    lightColor: 0x4fd8ff,
  },
  /** Secret level, the Crystal Cave: the plains' ground tinted purple, glittering crystals. */
  'frostline-cave': {
    ground: 'bg-frostline-far',
    tint: 0xb49cff,
    props: props(['crystals', 'ice-rock', 'crystals', 'floe']),
    clouds: 0,
    shade: { color: 0x1a0a3a, alpha: 0.2 },
    light: 'aurora',
    lightColor: 0xd08cff,
  },
};
