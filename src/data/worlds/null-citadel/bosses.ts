/**
 * BOSSES: the Null Citadel's big robots. Knock out one phase's armor and the
 * boss changes what it does. The health bar shows one segment per phase.
 *
 *   Cuckoo Clock (mini-boss, The Clock Tower): a giant clock with a swinging
 *     pendulum. Then CUCKOO! the bird pops out, and shots spin round like
 *     clock hands. It calls in Tidy-Bots, then Alarm Clocks.
 *
 *   Emperor Null (the FINAL boss, The Throne Room): five phases, and each one
 *     borrows a trick from a world you've already saved:
 *       1. TIDY UP (Rustfall): mop arms, and Rustfall's drones on call.
 *       2. SNIP SNIP (Verdance): hedge clippers, and Cube Bots that split.
 *       3. HELPERS (Coral Deep): he pulls you in, and calls his sea helpers.
 *       4. ATTENTION! (Neon Bazaar): his very loud speaker blasts you back.
 *       5. KZZT (Frostline): the crackly signal scrambles him. One last push!
 *     He shouts each phase's name over the loudspeaker (`shout`). He's never
 *     destroyed: beaten, he reboots as little NUL-1 (see story.ts).
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Cuckoo Clock: its pendulum SWEEPS down the lanes, then CUCKOO! the bird
 *     springs out at you on its spring (a LUNGE).
 *   Emperor Null borrows a move for each phase, too:
 *     1. his mop arms are WEAK POINTS, and each one shoots out on a chain (LUNGE)
 *     2. he CHARGES at you with the hedge clippers
 *     3. he DROPS barnacle mines, like the Tide Dredger
 *     4. his megaphone is a WEAK POINT (it makes the rings of sound), and he
 *        SWEEPS a wall of noise down the lanes
 *     5. a glitchy scan line SWEEPS down the screen
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Cuckoo Clock's swinging pendulum: polished brass. */
const PENDULUM = 0xd9a441;
/** Emperor Null's wall of noise: loudspeaker orange. */
const NOISE_WALL = 0xffb347;
/** Emperor Null's glitchy scan line: crackly lilac (the Far Rift's signal). */
const GLITCH_LINE = 0xc9b8ff;

/**
 * Emperor Null's cleaning arms: a mop on his left, a feather duster on his right
 * (both drawn on him too). Weak points: they guard his middle. Each can shoot out on a chain.
 */
const MOP_ARMS: BossPart[] = [
  {
    id: 'mop-left',
    sprite: 'bosspart-null-citadel-mop',
    x: -123, // on the mop drawn on his left arm
    y: 78,
    hitRadius: 38,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'lunge', every: [6, 8], reach: 540, say: 'His mop arm shoots out on a chain! Dodge!' },
  },
  {
    id: 'mop-right',
    sprite: 'bosspart-null-citadel-duster',
    x: 136, // on the feather duster drawn on his right arm
    y: 96,
    hitRadius: 38,
    share: 0.15,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'lunge', every: [6, 8], reach: 540 },
  },
];

/**
 * Emperor Null's megaphone (phase 4). A weak point: it guards his middle,
 * and it blasts the rings of sound, so shooting it off makes it quieter.
 */
const MEGAPHONE: BossPart[] = [
  {
    id: 'megaphone',
    sprite: 'bosspart-null-citadel-megaphone',
    x: 0, // on the megaphone drawn on his chest
    y: 105,
    hitRadius: 56,
    share: 0.2,
    weakPoint: true,
    stub: true, // its picture is on the boss too: leave a broken stub
    attack: { kind: 'ring', every: [2.1, 2.6], bulletSpeed: 190, count: 18 },
  },
];

export const NULL_CITADEL_BOSSES: Boss[] = [
  {
    id: 'null-citadel-cuckoo-clock',
    name: 'Cuckoo Clock',
    hitRadius: 95,
    scrap: 360,
    intro: 'A giant Cuckoo Clock! When the bird pops out, dodge!',
    phases: [
      {
        // Tick, tock: fans of shots from the pendulum, aimed shots from the clock's corners
        armor: 150,
        sprite: 'miniboss-null-citadel-cuckoo-clock',
        move: { y: 190, range: 240, rate: 0.7 },
        line: 'Tick, tock! Shoot it between the pendulum swings!',
        attacks: [
          { kind: 'spread', every: [1.3, 1.8], bulletSpeed: 280, count: 5, angle: 12, at: [{ x: 0, y: 100 }] },
          { kind: 'aimed', every: [1.0, 1.4], bulletSpeed: 340, at: [{ x: -70, y: 40 }, { x: 70, y: 40 }] },
          { kind: 'summon', every: [9, 11], enemy: 'null-citadel-tidy', count: 4, formation: 'v', path: 'sway' },
          // Signature move: the pendulum swings down across every lane, with one gap
          { kind: 'sweep', every: [7, 9], gap: 210, color: PENDULUM, say: 'The pendulum swings down! Fly through the gap!' },
        ],
      },
      {
        // CUCKOO! Two streams of shots turn like clock hands, a ring of twelve
        // (one for every hour), and an Alarm Clock ticking down to join in
        armor: 180,
        sprite: 'miniboss-null-citadel-cuckoo-clock-cuckoo',
        move: { y: 210, range: 260, rate: 0.95 },
        line: 'Cuckoo! The bird is out! Watch the spinning hands!',
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 205, arms: 2, turn: 24 },
          { kind: 'ring', every: [3.0, 3.6], bulletSpeed: 180, count: 12 },
          { kind: 'summon', every: [11, 13], enemy: 'null-citadel-alarm', count: 1, formation: 'single', path: 'tick' },
          // CUCKOO! The bird springs out at you, then back into its little door
          { kind: 'lunge', every: [5, 7], reach: 540, sprite: 'bosspart-null-citadel-cuckoo', from: { x: 0, y: -60 }, say: 'Cuckoo! The bird springs out at us! Dodge!' },
        ],
      },
    ],
  },
  {
    id: 'null-citadel-emperor-null',
    name: 'Emperor Null',
    hitRadius: 150,
    scrap: 800,
    music: 'emperor-null',
    intro: "It's Emperor Null himself! Let's un-tidy this emperor!",
    phases: [
      {
        // 1. TIDY UP (a Rustfall trick): mop arms swish fans of shots, and Rustfall drones on call
        armor: 170,
        sprite: 'boss-null-citadel-emperor-null',
        move: { y: 180, range: 170, rate: 0.5 },
        line: 'Shoot off his mop arms first! Then his middle!',
        shout: 'TIME TO TIDY UP!',
        parts: MOP_ARMS, // weak points: they guard his middle, and they lunge on chains
        attacks: [
          { kind: 'spread', every: [1.6, 2.1], bulletSpeed: 270, count: 4, angle: 12, at: [{ x: -123, y: 78 }, { x: 136, y: 96 }] },
          { kind: 'aimed', every: [1.1, 1.5], bulletSpeed: 340, at: [{ x: 0, y: 120 }] },
          { kind: 'summon', every: [9, 11], enemy: 'rustfall-drone', count: 5, formation: 'v', path: 'sway' },
        ],
      },
      {
        // 2. SNIP SNIP (a Verdance trick): hedge clippers, a whirl of shots, and Cube Bots that split
        armor: 185,
        sprite: 'boss-null-citadel-emperor-null-snip',
        move: { y: 190, range: 210, rate: 0.7 },
        line: "Hedge clippers! He wants to trim us into cubes!",
        shout: 'SNIP SNIP! EVERYTHING INTO CUBES!',
        attacks: [
          { kind: 'spiral', every: [0.22, 0.22], bulletSpeed: 200, arms: 4, turn: 15 },
          { kind: 'spread', every: [2.0, 2.6], bulletSpeed: 290, count: 3, angle: 10, at: [{ x: -90, y: 120 }, { x: 90, y: 120 }] },
          { kind: 'summon', every: [10, 12], enemy: 'verdance-cube', count: 2, formation: 'line', path: 'sway' },
          // Big Snip's trick: he runs down at you, clippers first
          { kind: 'charge', every: [7, 9], say: "He's charging with the clippers! Out of the lane!" },
        ],
      },
      {
        // 3. HELPERS (a Coral Deep trick): he pulls you in, sends out rings, and calls his sea helpers
        armor: 195,
        sprite: 'boss-null-citadel-emperor-null-helpers',
        move: { y: 200, range: 220, rate: 0.75 },
        pull: 40, // positive: it drags you IN, toward him
        line: "He's pulling us in! Scrap the helpers and keep back!",
        shout: 'CALLING ALL HELPERS!',
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 185, count: 16 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 330, at: [{ x: -100, y: 100 }, { x: 100, y: 100 }] },
          { kind: 'summon', every: [8, 10], enemy: 'coral-deep-buffer', count: 5, formation: 'v', path: 'sway' },
          { kind: 'summon', every: [13, 15], enemy: 'coral-deep-puffer', count: 1, formation: 'single', path: 'sway' },
          // The Tide Dredger's trick: barnacle mines that land, blink, and pop
          { kind: 'drop', every: [8, 10], sprite: 'bosspart-coral-deep-barnacle', count: 3, shots: 6, say: 'Barnacle mines, like the Tide Dredger! Keep back!' },
        ],
      },
      {
        // 4. ATTENTION! (a Neon Bazaar trick): his very loud speaker blasts rings of sound that push you away
        armor: 205,
        sprite: 'boss-null-citadel-emperor-null-loud',
        move: { y: 190, range: 210, rate: 0.75 },
        pull: -70, // negative: the blast pushes you AWAY
        line: 'Too loud! Shoot his megaphone off first, then fly in close!',
        shout: 'ATTENTION! ATTENTION! ATTENTION!',
        parts: MEGAPHONE, // a weak point: his rings of sound come from it
        attacks: [
          { kind: 'spiral', every: [0.22, 0.22], bulletSpeed: 200, arms: 3, turn: 19 },
          { kind: 'summon', every: [10, 12], enemy: 'neon-bazaar-tag', count: 5, formation: 'v', path: 'sway' },
          // A wall of noise rolls down the lanes, with one quiet gap
          { kind: 'sweep', every: [8, 10], gap: 210, color: NOISE_WALL, say: 'A wall of noise! Fly through the quiet gap!' },
        ],
      },
      {
        // 5. KZZT (the crackly signal from Frostline): he glitches, his crown slips,
        //    and he sprays everything. One last push!
        armor: 215,
        sprite: 'boss-null-citadel-emperor-null-glitch',
        move: { y: 200, range: 250, rate: 1.0 },
        line: "He's glitching! One last push, we've got this!",
        shout: 'KZZT... TIDY... EVERYTHING... KZZT!',
        attacks: [
          { kind: 'spiral', every: [0.18, 0.18], bulletSpeed: 200, arms: 5, turn: 13 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 270, count: 7, angle: 12, at: [{ x: 0, y: 140 }] },
          { kind: 'summon', every: [11, 13], enemy: 'frostline-flurry', count: 4, formation: 'v', path: 'sway' },
          // KZZT! A glitchy scan line rolls down the screen
          { kind: 'sweep', every: [6, 8], gap: 200, color: GLITCH_LINE, say: 'A glitchy scan line! Fly through the gap!' },
        ],
      },
    ],
  },
];
