/**
 * BOSSES: the Far Rift's big robots. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 *
 *   Loading Wheel (mini-boss, Buffer Zone): a giant spinning "please wait"
 *     wheel. It sprays spirals of shots while it loads, and calls in Blips.
 *   Static Prime (boss, The Signal): the crackly signal from deep space, a
 *     huge old TV-set robot with rabbit-ear antennas and a screen full of
 *     static. Spooky-silly: it's very loud, and very lonely.
 *     Its LAST phase hides behind a Spark shield: only a Spark Burst breaks it.
 *     So nobody gets stuck, it calls in Spark Plugs (each drops a Spark shard),
 *     and {mentor} beams down more shards (src/systems/sparkShield.ts).
 *
 * The Far Rift is only in Supernova, so these bosses are already tough:
 * Static Prime gets no extra Supernova phase (`supernovaPhase: 'none'`).
 * The Loading Wheel gets the usual one (src/systems/elites.ts).
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Loading Wheel: a giant loading bar SWEEPS down the lanes.
 *   Static Prime: its two volume knobs are WEAK POINTS: shoot them off
 *     before it can be hurt. A scan line SWEEPS down the screen, then it
 *     CHARGES at you, then it DROPS blobs of static that pop. Its last phase
 *     (the Spark shield) has no move: there's enough to do already.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots (`at`) and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Loading Wheel's loading bar: "please wait" blue. */
const LOADING_BAR = 0x8fd8ff;
/** Static Prime's scan line: crackly lilac. */
const SCAN_LINE = 0xc9b8ff;

/** Static Prime's volume knobs, under its screen. Weak points: they guard it. Turn it down! */
const VOLUME_KNOBS: BossPart[] = [
  { id: 'knob-left', sprite: 'bosspart-far-rift-knob', x: -112, y: 145, hitRadius: 34, share: 0.12, weakPoint: true, stub: true },
  { id: 'knob-right', sprite: 'bosspart-far-rift-knob', x: 112, y: 145, hitRadius: 34, share: 0.12, weakPoint: true, stub: true, flip: true },
];

export const FAR_RIFT_BOSSES: Boss[] = [
  {
    id: 'far-rift-loading-wheel',
    name: 'Loading Wheel',
    hitRadius: 90,
    scrap: 360,
    intro: "A Loading Wheel! It's loading... something bad. Probably bullets.",
    phases: [
      {
        // Loading: a spiral of shots from its spinning dots, and Blips on call
        armor: 150,
        sprite: 'miniboss-far-rift-loading-wheel',
        move: { y: 190, range: 220, rate: 0.6 },
        line: "It's still loading! Scrap it before it finishes!",
        attacks: [
          { kind: 'spiral', every: [0.24, 0.24], bulletSpeed: 190, arms: 3, turn: 21 },
          { kind: 'aimed', every: [1.3, 1.7], bulletSpeed: 330, at: [{ x: -60, y: 60 }, { x: 60, y: 60 }] },
          { kind: 'summon', every: [9, 11], enemy: 'far-rift-blip', count: 4, formation: 'v', path: 'glitch' },
          // Signature move: a giant loading bar sweeps down every lane, with one gap
          { kind: 'sweep', every: [7, 9], gap: 210, color: LOADING_BAR, say: 'A loading bar sweeps down! Fly through the gap!' },
        ],
      },
      {
        // 99%: it spins faster, rings out, and calls an Echo Bot
        armor: 170,
        sprite: 'miniboss-far-rift-loading-wheel',
        move: { y: 210, range: 250, rate: 0.9 },
        line: 'Ninety-nine percent! Hurry, before it finishes loading!',
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 200, arms: 4, turn: 15 },
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 180, count: 16 },
          { kind: 'summon', every: [11, 13], enemy: 'far-rift-echo', count: 1, formation: 'single', path: 'sway' },
          { kind: 'sweep', every: [6, 7.5], gap: 190, color: LOADING_BAR },
        ],
      },
    ],
  },
  {
    id: 'far-rift-static-prime',
    name: 'Static Prime',
    hitRadius: 170,
    scrap: 900,
    music: 'static-prime',
    intro: 'Static Prime! The loudest thing in space. Cover your ears!',
    supernovaPhase: 'none', // it only lives in Supernova: its four phases are plenty
    needsSparkBurst: true, // its last phase starts behind a Spark shield
    phases: [
      {
        // Tuning in: fans of static from its two speakers, a shot from its mouth slot, Blips on call
        armor: 260,
        sprite: 'boss-far-rift-static-prime-1',
        move: { y: 180, range: 150, rate: 0.5 },
        line: 'Turn it down! Shoot its volume knobs off first!',
        parts: VOLUME_KNOBS, // weak points: they guard it
        attacks: [
          { kind: 'spread', every: [1.7, 2.2], bulletSpeed: 270, count: 4, angle: 13, at: [{ x: -120, y: 40 }, { x: 120, y: 40 }] },
          { kind: 'aimed', every: [1.1, 1.5], bulletSpeed: 340, at: [{ x: 0, y: 140 }] },
          { kind: 'summon', every: [9, 11], enemy: 'far-rift-blip', count: 4, formation: 'v', path: 'glitch' },
          // Signature move: a scan line rolls down the screen, with one gap
          { kind: 'sweep', every: [8, 10], gap: 200, color: SCAN_LINE, say: 'A scan line rolls down the screen! Find the gap!' },
        ],
      },
      {
        // Channel surfing: it flips channels, and every channel is a spiral of shots
        armor: 280,
        sprite: 'boss-far-rift-static-prime-2',
        move: { y: 190, range: 220, rate: 0.8 },
        line: 'Channel surfing! Every channel is the bullet channel!',
        attacks: [
          { kind: 'spiral', every: [0.21, 0.21], bulletSpeed: 195, arms: 4, turn: 17 },
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 180, count: 16 },
          { kind: 'summon', every: [10, 12], enemy: 'far-rift-scrambler', count: 4, formation: 'v', path: 'swoop' },
          // It flips to the "coming at you" channel: it charges down, then back
          { kind: 'charge', every: [7, 9], say: 'Here it comes! Get out of its lane!' },
        ],
      },
      {
        // Full volume: its noise pushes you back, and the static comes in rings
        armor: 300,
        sprite: 'boss-far-rift-static-prime-3',
        move: { y: 200, range: 230, rate: 0.95 },
        pull: -60, // negative: the noise pushes you AWAY from it
        line: 'Full volume! The noise pushes us back. Fly in close!',
        attacks: [
          { kind: 'ring', every: [2.0, 2.5], bulletSpeed: 185, count: 20 },
          { kind: 'spiral', every: [0.19, 0.19], bulletSpeed: 200, arms: 3, turn: 23 },
          { kind: 'summon', every: [12, 14], enemy: 'far-rift-echo', count: 1, formation: 'single', path: 'sway' },
          // Blobs of static fall, blink, and pop into shots
          { kind: 'drop', every: [8, 10], sprite: 'bosspart-far-rift-static', count: 3, shots: 6, say: 'Static blobs! They pop, so keep your distance!' },
        ],
      },
      {
        // THE SPARK SHIELD: gentler shots, so there's time to grab Spark shards.
        // Spark Plugs keep coming: scrap them for shards, fill the meter, tap SPARK!
        armor: 260,
        sprite: 'boss-far-rift-static-prime-4',
        move: { y: 200, range: 200, rate: 0.7 },
        line: 'Scrap the Spark Plugs! They drop Spark shards!',
        attacks: [
          { kind: 'aimed', every: [1.5, 2.0], bulletSpeed: 300, at: [{ x: -120, y: 40 }, { x: 120, y: 40 }] },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 260, count: 5, angle: 12, at: [{ x: 0, y: 140 }] },
          { kind: 'summon', every: [5, 6], enemy: 'far-rift-spark-plug', count: 2, formation: 'line', path: 'sway' },
        ],
      },
    ],
  },
];
