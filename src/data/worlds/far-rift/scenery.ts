/**
 * SCENERY: each Far Rift level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * The Far Rift is a crackling tear in space: a deep violet void with
 * floating crystal shards and bits of old broken TVs. Glow and sparkle
 * belong at the EDGES; the middle is always a dark, calm lane, so robot
 * shots are easy to see. New here:
 *   weather: 'static' – TV-snow specks and glitchy lines at the edges (under the robots)
 *
 *   The Tear        – violet void, crystal shards, a light sprinkle of static
 *   Channel Snow    – a blizzard of static, pale and fuzzy at the edges
 *   Buffer Zone     – half-loaded crystals and dotted rings, a pale blue glow
 *   The Signal      – the heart of the rift: a glowing tear, the brightest static
 */
import type { Scenery } from '../../types';

const props = (names: string[]) => names.map((p) => `prop-far-rift-${p}`);

/** Rift light: a soft blue-violet glow. */
const RIFT_GLOW = 0x8897ff;

export const FAR_RIFT_SCENERY: Record<string, Scenery> = {
  /** Level 1, The Tear: the violet void, crystal shards floating along the edges. */
  'far-rift-tear': {
    ground: 'bg-far-rift-far',
    mid: 'bg-far-rift-mid',
    props: props(['crystal', 'shards', 'old-tv', 'pixels', 'mini-tear']),
    clouds: 0,
    weather: 'static',
    light: 'aurora',
    lightColor: RIFT_GLOW,
  },
  /** Level 2, Channel Snow: thick TV snow, the ground pale and fuzzy at the edges. */
  'far-rift-snow': {
    ground: 'bg-far-rift-snow-far',
    props: props(['old-tv', 'dish', 'pixels', 'crystal', 'old-tv']),
    clouds: 0.15,
    weather: 'static',
    shade: { color: 0x1a1430, alpha: 0.12 },
  },
  /** Level 3, Buffer Zone: half-drawn crystals and dotted "loading" rings, a pale glow. */
  'far-rift-buffer': {
    ground: 'bg-far-rift-buffer-far',
    mid: 'bg-far-rift-mid',
    props: props(['loading-ring', 'shards', 'pixels', 'crystal']),
    clouds: 0,
    weather: 'static',
    light: 'furnace',
    lightColor: 0x9fc8ff,
  },
  /** Level 4, The Signal: the heart of the rift, a glowing tear and the brightest static. */
  'far-rift-signal': {
    ground: 'bg-far-rift-signal-far',
    mid: 'bg-far-rift-mid',
    props: props(['mini-tear', 'dish', 'crystal', 'shards', 'old-tv']),
    clouds: 0,
    weather: 'static',
    light: 'lightning',
    shade: { color: 0x0c0820, alpha: 0.15 },
  },
};
