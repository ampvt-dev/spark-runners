/**
 * SCENERY: each Coral Deep level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * Coral Deep is an ocean planet, seen from above through clear water. Every
 * level keeps a dark, calm lane of deep water down the middle (so the pink
 * robot bullets stand out), with the color at the edges:
 *   Glow Reef          – orange, purple, teal and yellow reefs, light rays, bubbles
 *   Kelp Forest        – tall green kelp swaying along both edges, greener light
 *   Shipwreck Shoals   – pale sand, sunken ships, barrels and chests
 *   The Bubbling Vents – a dark trench, glowing warm vents, Null's dredge pipes
 *   Pearl Grotto       – the secret: the reef ground tinted pearly, a soft shimmer
 *
 * The reefs are NEVER pink blobs: pink round things mean robot bullets.
 */
import type { Scenery } from '../../types';

const props = (names: string[]) => names.map((p) => `prop-coral-deep-${p}`);

/** A see-through sea-teal color over everything, so it feels like you're underwater. */
const WATER = { color: 0x0a4a5a, alpha: 0.16 };

export const CORAL_DEEP_SCENERY: Record<string, Scenery> = {
  /** Level 1, Glow Reef: bright reefs along the edges, deep blue water in the middle. */
  'coral-deep-reef': {
    ground: 'bg-coral-deep-far',
    mid: 'bg-coral-deep-mid',
    props: props(['brain-coral', 'fan-coral', 'tube-coral', 'shell', 'starfish']),
    clouds: 0.08, // the shadows of waves rolling by up above
    weather: 'bubbles',
    shade: WATER,
    light: 'sunbeams', // light rays slanting down through the water
    lightColor: 0xa8fff4,
  },
  /** Level 2, Kelp Forest: tall kelp swaying along both edges. */
  'coral-deep-kelp': {
    ground: 'bg-coral-deep-kelp-far',
    mid: 'bg-coral-deep-kelp-mid',
    props: props(['kelp', 'pebbles', 'shell', 'starfish', 'brain-coral']),
    clouds: 0.1,
    weather: 'bubbles',
    shade: { color: 0x0a4a3a, alpha: 0.18 },
    light: 'sunbeams',
    lightColor: 0xc8ffb0,
  },
  /** Level 3, Shipwreck Shoals: sandy shallows, old wrecks, everything stacked neatly. */
  'coral-deep-wreck': {
    ground: 'bg-coral-deep-wreck-far',
    mid: 'bg-coral-deep-mid',
    tint: 0xe0e8f0,
    props: props(['wreck', 'barrel', 'chest', 'anchor', 'pebbles']),
    clouds: 0.12,
    weather: 'bubbles',
    shade: WATER,
    light: 'sunbeams',
    lightColor: 0x9fe8ff,
  },
  /** Level 4, The Bubbling Vents: a deep dark trench, warm vents glowing at the edges. */
  'coral-deep-vents': {
    ground: 'bg-coral-deep-vents-far',
    mid: 'bg-coral-deep-trench-mid',
    props: props(['vent', 'pipe', 'warning-buoy', 'tube-coral']),
    clouds: 0,
    weather: 'bubbles',
    shade: { color: 0x061a30, alpha: 0.24 },
    light: 'furnace', // the vents glow and throb along the sides
    lightColor: 0x3fffd0,
  },
  /** Secret level, the Pearl Grotto: the reef ground tinted pearly, with a soft shimmer. */
  'coral-deep-grotto': {
    ground: 'bg-coral-deep-far',
    tint: 0xd8c8ff,
    props: props(['pearl', 'shell', 'chest', 'pearl', 'fan-coral']),
    clouds: 0,
    weather: 'bubbles',
    shade: { color: 0x1a1040, alpha: 0.2 },
    light: 'aurora',
    lightColor: 0xfff0d0,
  },
};
