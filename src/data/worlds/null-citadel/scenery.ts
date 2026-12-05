/**
 * SCENERY: each Null Citadel level's background, built from layers.
 * (How the layers work: see the top of src/data/worlds/rustfall/scenery.ts.)
 *
 * The Null Citadel is Emperor Null's clockwork space station, seen from
 * above. Everything is polished and lined up perfectly. The middle of every
 * level is a long dark violet carpet, so robot shots are easy to see.
 * Two things are new here:
 *   cogs    – props named '...cog...' turn slowly, this many degrees a second
 *   papers  – a drift of paper sheets fluttering down from the filing cabinets
 *
 *   Polished Halls  – shiny checker floors, filing cabinets, a violet carpet
 *   Conveyor Works  – conveyor belts full of boxes, robot arms and turning cogs
 *   The Clock Tower – giant gears turning under a glass floor, pendulums and bells
 *   The Throne Room – the grandest carpet of all, banners, statues and flying papers
 */
import type { Scenery } from '../../types';
import { BRASS, VIOLET } from './colors';

const props = (names: string[]) => names.map((p) => `prop-null-citadel-${p}`);

export const NULL_CITADEL_SCENERY: Record<string, Scenery> = {
  /** Level 1, Polished Halls: checker floors and filing cabinets, light from the skylights. */
  'null-citadel-halls': {
    ground: 'bg-null-citadel-far',
    mid: 'bg-null-citadel-mid',
    props: props(['cabinet', 'potted-cube', 'sign-tidy', 'mop-bucket', 'water-cooler']),
    clouds: 0,
    light: 'sunbeams',
    lightColor: 0xe8dcff,
    neon: [VIOLET], // the tidy signs glow softly
  },
  /** Level 2, Conveyor Works: belts of boxes along the edges, robot arms, turning cogs. */
  'null-citadel-conveyor': {
    ground: 'bg-null-citadel-conveyor-far',
    props: props(['box', 'robot-arm', 'cog', 'sign-arrow', 'box', 'cog-big']),
    clouds: 0,
    shade: { color: 0x140c24, alpha: 0.12 },
    light: 'furnace',
    lightColor: BRASS,
    neon: [VIOLET, BRASS],
    cogs: 45,
  },
  /** Level 3, The Clock Tower: giant brass gears under a glass floor, pendulums and bells. */
  'null-citadel-clock': {
    ground: 'bg-null-citadel-clock-far',
    mid: 'bg-null-citadel-clock-mid',
    props: props(['cog', 'pendulum', 'bell', 'cog-big', 'cog']),
    clouds: 0,
    shade: { color: 0x140c24, alpha: 0.16 },
    light: 'sunbeams',
    lightColor: 0xffe2a8,
    cogs: 30,
  },
  /** Level 4, The Throne Room: the grandest carpet, banners and statues, papers fluttering down. */
  'null-citadel-throne': {
    ground: 'bg-null-citadel-throne-far',
    mid: 'bg-null-citadel-mid',
    props: props(['banner', 'statue', 'cabinet', 'sign-tidy', 'potted-cube']),
    clouds: 0,
    shade: { color: 0x140c24, alpha: 0.14 },
    light: 'furnace',
    lightColor: VIOLET,
    drift: 'papers',
    neon: [VIOLET, BRASS],
  },
};
