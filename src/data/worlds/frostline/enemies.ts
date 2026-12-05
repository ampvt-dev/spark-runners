/**
 * ROBOTS: the Frostline gang. Null's robots, frosted over for the ice moon.
 * Numbers are for Ace; Cadet softens them (src/data/difficulty.ts).
 *
 * A bit tougher than Rustfall's robots, and one new trick: the Frost Mine,
 * which floats down slowly puffing rings of slow shots. Scrap it early!
 */
import type { Enemy, GroundTarget } from '../../types';

export const FROSTLINE_ENEMIES: Enemy[] = [
  {
    // The basic Frostline robot: a six-armed snowflake that flies in formation.
    id: 'frostline-flurry',
    name: 'Flurry',
    sprite: 'enemy-frostline-flurry',
    armor: 3,
    scrap: 6,
    speed: 160,
    hitRadius: 26,
    wobble: 50,
    attack: { kind: 'aimed', every: [1.7, 2.8], bulletSpeed: 310 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // Skates on two blades, swooping in curves. Fast, and it fires a shot as it passes.
    id: 'frostline-skater',
    name: 'Skater',
    sprite: 'enemy-frostline-skater',
    armor: 3,
    scrap: 7,
    speed: 320,
    hitRadius: 24,
    wobble: 0,
    attack: { kind: 'aimed', every: [2.6, 3.6], bulletSpeed: 290 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
  },
  {
    // A tank with a big plow blade, pushing through the snow. Its frost cannon turns to aim.
    id: 'frostline-plow',
    name: 'Snowplow',
    sprite: 'enemy-frostline-plow',
    armor: 10,
    scrap: 18,
    speed: 12, // a little faster than the ground scrolls
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'spread', every: [1.8, 2.6], bulletSpeed: 280, count: 2, angle: 10 },
    drops: [{ kind: 'repair', chance: 0.15 }],
    ground: true,
    turret: 'enemy-frostline-plow-turret',
  },
  {
    // Big, slow and armored, with a drill on its nose for breaking ice. Lots of scrap.
    id: 'frostline-icebreaker',
    name: 'Icebreaker',
    sprite: 'enemy-frostline-icebreaker',
    armor: 30,
    scrap: 50,
    speed: 75,
    hitRadius: 56,
    wobble: 50,
    attack: { kind: 'spread', every: [2.2, 3.0], bulletSpeed: 250, count: 5, angle: 14 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
  },
  {
    // THE NEW TRICK: a spiky ball that drifts down slowly, turning, and puffs
    // rings of slow shots. The longer it lives, the more rings fill the screen.
    id: 'frostline-mine',
    name: 'Frost Mine',
    sprite: 'enemy-frostline-mine',
    armor: 5,
    scrap: 12,
    speed: 55,
    hitRadius: 30,
    wobble: 30,
    attack: { kind: 'ring', every: [2.4, 3.2], bulletSpeed: 150, count: 8 },
    drops: [{ kind: 'shield', chance: 0.2 }],
    spin: 45,
  },
  {
    // SECRET: a radio tower Null built on the Frozen Lake's shore. It never shoots,
    // and it's bolted to the ice. Scrap all four to find a hidden level
    // (see secrets in levels/frostline-2.ts).
    id: 'frostline-jammer',
    name: 'Signal Jammer',
    sprite: 'enemy-frostline-jammer',
    armor: 12,
    scrap: 40,
    speed: 0, // bolted down: it scrolls past with the ice
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
    ground: true,
  },
];

/**
 * GROUND TARGETS: things sitting ON Frostline's ice, to blow up as you fly over.
 * They scroll past with the ground, and touching them never hurts.
 * (How they work: src/systems/groundTargets.ts. Where they sit: each level's `ground` list.)
 */
export const FROSTLINE_GROUND_TARGETS: GroundTarget[] = [
  {
    // Old scrap frozen into a lump of ice. Blast it and it bursts into scrap!
    id: 'frostline-ice-heap',
    name: 'Frozen Junk',
    kind: 'heap',
    sprite: 'ground-frostline-ice-heap',
    armor: 5,
    scrap: 18,
    hitRadius: 36,
  },
  {
    // A gun turret with an icicle barrel. It turns to aim at you.
    id: 'frostline-ice-turret',
    name: 'Icicle Turret',
    kind: 'turret',
    sprite: 'ground-frostline-ice-turret',
    gun: 'ground-frostline-ice-turret-gun',
    armor: 10,
    scrap: 14,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.4, 3.4], bulletSpeed: 260 },
  },
  {
    // A snow fort with a robot gun peeking over the wall. Tough! It fires a fan
    // of three, and always drops a power-up.
    id: 'frostline-snow-fort',
    name: 'Snow Fort',
    kind: 'base',
    sprite: 'ground-frostline-snow-fort',
    armor: 26,
    scrap: 34,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.4, 3.2], bulletSpeed: 250, count: 3, angle: 16 },
  },
];
