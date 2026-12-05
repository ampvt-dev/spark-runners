/**
 * SCENERY: each Neon Bazaar level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * Neon Bazaar is a night-market city planet, seen from above. Neon belongs
 * at the EDGES (signs, trim lines, shapes); the middle is always a dark
 * street, so robot shots are easy to see. Two things are new here:
 *   rain  – rain streaking down (0.4 is a drizzle, 1 a downpour)
 *   neon  – props named 'sign-...' glow in these colors and flicker now and then
 *
 *   Rooftop Run      – rooftops with vents and water tanks, the street far below, drizzle
 *   Market Lanes     – striped stall awnings, hover-carts and neon puddles
 *   Midnight Madness – the big plaza: giant screens, a rainstorm and lightning
 *   Billboard Sky    – high up between tower tops and billboards, a violet glow
 *   The Secret Shop  – the secret: a dusty old shop, warm lamplight, no rain
 */
import type { Scenery } from '../../types';
import { NEON_AMBER, NEON_CYAN, NEON_VIOLET } from './colors';

const props = (names: string[]) => names.map((p) => `prop-neon-bazaar-${p}`);

/** The sign colors: mostly cyan and violet, with a bit of amber. */
const NEON = [NEON_CYAN, NEON_VIOLET, NEON_CYAN, NEON_VIOLET, NEON_AMBER];

/** Night: a see-through dark blue-violet over everything. */
const NIGHT_SHADE = { color: 0x0a0620, alpha: 0.2 };

export const NEON_BAZAAR_SCENERY: Record<string, Scenery> = {
  /** Level 1, Rooftop Run: rooftops along the edges, the dark street far below. */
  'neon-bazaar-rooftops': {
    ground: 'bg-neon-bazaar-far',
    mid: 'bg-neon-bazaar-mid',
    props: props(['ac-unit', 'water-tank', 'antenna', 'sign-arrow', 'sign-soda']),
    clouds: 0.12,
    shade: NIGHT_SHADE,
    rain: 0.4,
    neon: NEON,
  },
  /** Level 2, Market Lanes: rows of stalls with striped awnings, puddles shining with neon. */
  'neon-bazaar-lanes': {
    ground: 'bg-neon-bazaar-lanes-far',
    props: props(['stall', 'umbrella', 'crates', 'handcart', 'sign-gear', 'puddle', 'sign-soda']),
    clouds: 0.08,
    shade: NIGHT_SHADE,
    rain: 0.45,
    neon: NEON,
  },
  /** Level 3, Midnight Madness: the big plaza in a rainstorm, giant screens and lightning. */
  'neon-bazaar-plaza': {
    ground: 'bg-neon-bazaar-plaza-far',
    props: props(['screen', 'puddle', 'sign-arrow', 'umbrella', 'sign-gear']),
    clouds: 0.25,
    shade: { color: 0x0a0620, alpha: 0.26 },
    light: 'lightning',
    rain: 0.85,
    neon: NEON,
  },
  /** Level 4, Billboard Sky: tower tops far below, billboards and dishes, a violet glow at the edges. */
  'neon-bazaar-towers': {
    ground: 'bg-neon-bazaar-towers-far',
    mid: 'bg-neon-bazaar-towers-mid',
    props: props(['billboard', 'dish', 'antenna', 'sign-soda']),
    clouds: 0.3,
    shade: NIGHT_SHADE,
    light: 'furnace',
    lightColor: NEON_VIOLET,
    rain: 0.5,
    neon: NEON,
  },
  /** Secret level, the Secret Shop: the lanes' ground in warm dusty lamplight, indoors. */
  'neon-bazaar-shop': {
    ground: 'bg-neon-bazaar-lanes-far',
    tint: 0xd8b890,
    props: props(['crates', 'shelf', 'cushion', 'shelf', 'sign-gear']),
    propTint: 0xf0dcc0,
    clouds: 0,
    shade: { color: 0x2a1408, alpha: 0.2 },
    light: 'furnace',
    lightColor: NEON_AMBER,
    neon: [NEON_AMBER, NEON_VIOLET],
  },
};
