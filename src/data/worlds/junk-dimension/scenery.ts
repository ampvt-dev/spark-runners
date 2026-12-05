/**
 * SCENERY: each Junk Dimension level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * The Junk Dimension is a pocket of space where everything Emperor Null ever
 * tidied away ends up: a purple-and-gold void full of floating lost things.
 * Every level keeps a dark, calm lane down the middle (so the pink robot
 * bullets stand out), with the junk at the edges:
 *   The Lost Sock Nebula – purple swirls, gold sparkles, junk heaps drifting by
 *   The Odd Sock Drawer  – inside a giant wooden drawer, socks everywhere
 *   The Lost and Found   – the void again, lighter and golden, full of lost toys
 *   Topsy-Turvy Night    – Rustfall at night, scrolling the WRONG way (reverse)
 */
import type { Scenery } from '../../types';

const props = (names: string[]) => names.map((p) => `prop-junk-dimension-${p}`);

export const JUNK_DIMENSION_SCENERY: Record<string, Scenery> = {
  /** Level 1, The Lost Sock Nebula: the void, with heaps of junk at the edges. */
  'junk-dimension-nebula': {
    ground: 'bg-junk-dimension-far',
    mid: 'bg-junk-dimension-mid',
    props: props(['sock', 'shoe', 'teapot', 'duck', 'bolt', 'blocks']),
    clouds: 0.08,
    light: 'aurora', // slow shimmering curtains, gold instead of green
    lightColor: 0xffd277,
  },
  /** The Odd Sock Drawer: inside a giant wooden drawer. Socks, socks, socks. */
  'junk-dimension-drawer': {
    ground: 'bg-junk-dimension-drawer-far',
    props: props(['sock', 'sock', 'cushion', 'bolt', 'blocks', 'sock']),
    clouds: 0.1, // the shadows of more socks drifting overhead
  },
  /** The Lost and Found: the void, warmer and golden, full of lost toys. */
  'junk-dimension-lost-found': {
    ground: 'bg-junk-dimension-far',
    mid: 'bg-junk-dimension-mid',
    tint: 0xf0e0c8,
    props: props(['duck', 'blocks', 'teapot', 'cushion', 'shoe', 'bolt']),
    clouds: 0.06,
    light: 'sunbeams',
    lightColor: 0xffd277,
  },
  /**
   * Topsy-Turvy Night: Rustfall at night (the real night picture), but
   * everything scrolls UP the screen, as if you're flying backwards.
   */
  'junk-dimension-night': {
    ground: 'bg-rustfall-night-far',
    props: props(['sock', 'shoe', 'bolt', 'teapot', 'cushion']),
    propTint: 0x9a94d0, // moonlit
    clouds: 0.12,
    shade: { color: 0x0a0820, alpha: 0.12 },
    reverse: true,
  },
};
