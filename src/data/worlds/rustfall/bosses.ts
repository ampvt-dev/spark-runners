/**
 * BOSSES: big robots with phases. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 * These are Rustfall's: the Magnet Crane (mini-boss) and Scrapjaw.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Magnet Crane: its magnet wave SWEEPS down the lanes. Fly through the gap!
 *   Scrapjaw: armor plates bolted on his jaws are WEAK POINTS: shoot them off
 *     before his middle can be hurt. He fires his chomper jaw on a chain at
 *     you (a LUNGE), and when he's falling apart he DROPS junk that pops.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Magnet Crane's magnet wave: a crackly violet beam. */
const MAGNET_WAVE = 0x9b8cff;

/** Scrapjaw's chomper: a little jaw on a chain that shoots out from between his big jaws. */
const CHOMPER = 'bosspart-rustfall-scrapjaw-chomper';

/** The armor plates bolted onto Scrapjaw's two big jaws. Weak points: they guard his middle. */
const JAW_PLATES: BossPart[] = [
  { id: 'plate-left', sprite: 'bosspart-rustfall-scrapjaw-plate', x: -68, y: 116, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'plate-right', sprite: 'bosspart-rustfall-scrapjaw-plate', x: 68, y: 116, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

export const RUSTFALL_BOSSES: Boss[] = [
  {
    id: 'rustfall-magnet-crane',
    name: 'Magnet Crane',
    hitRadius: 80,
    scrap: 200,
    intro: "A Magnet Crane! Don't let it pull you in!",
    phases: [
      {
        armor: 80,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 180, range: 200, rate: 0.6 },
        pull: 45,
        line: 'Fly against the pull! Like swimming upstream. In space.',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 250, count: 3, angle: 16 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 300, at: [{ x: -60, y: 60 }, { x: 60, y: 60 }] },
          // Signature move: its magnet wave sweeps down every lane, with one gap
          { kind: 'sweep', every: [7, 9], gap: 210, color: MAGNET_WAVE, say: 'Its magnet wave sweeps down! Fly into the gap!' },
        ],
      },
      {
        armor: 90,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 200, range: 240, rate: 0.85 },
        pull: 75,
        line: "It's mad now! Its magnet got stronger!",
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 200, count: 10 },
          { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 270, count: 5, angle: 14 },
          { kind: 'sweep', every: [6, 7.5], gap: 190, color: MAGNET_WAVE },
        ],
      },
    ],
  },
  {
    id: 'rustfall-scrapjaw',
    name: 'Scrapjaw',
    hitRadius: 150,
    scrap: 400,
    intro: 'Scrapjaw! It eats ships for breakfast. And lunch.',
    phases: [
      {
        armor: 150,
        sprite: 'boss-rustfall-scrapjaw',
        move: { y: 190, range: 150, rate: 0.5 },
        line: 'Shoot the plates off his jaws first! Then his middle!',
        parts: JAW_PLATES, // shoot these off first: they guard his middle
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 240, count: 5, angle: 14, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [8, 10], enemy: 'rustfall-swooper', count: 3, formation: 'v', path: 'swoop' },
          // Signature move: CHOMP! His chomper shoots out on a chain, then reels back
          { kind: 'lunge', every: [5, 7], reach: 560, sprite: CHOMPER, from: { x: 0, y: 120 }, say: 'He fires his jaw on a chain! Dodge sideways!' },
        ],
      },
      {
        armor: 170,
        sprite: 'boss-rustfall-scrapjaw-attack',
        move: { y: 210, range: 190, rate: 0.7 },
        line: 'Its mouth is open! Gross. Keep shooting!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 200, count: 14 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 300, at: [{ x: -110, y: 120 }, { x: 110, y: 120 }] },
          { kind: 'lunge', every: [4, 5.5], reach: 600, sprite: CHOMPER, from: { x: 0, y: 110 } }, // mouth wide open: CHOMP more often
        ],
      },
      {
        armor: 190,
        sprite: 'boss-rustfall-scrapjaw-damaged',
        move: { y: 190, range: 220, rate: 0.9 },
        line: "It's falling apart! One more big push!",
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 200, arms: 3, turn: 17 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 260, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [10, 12], enemy: 'rustfall-drone', count: 4, formation: 'line', path: 'sway' },
          // Falling apart: he drops lumps of junk that land, blink, and pop into shots
          { kind: 'drop', every: [7, 9], sprite: 'bosspart-rustfall-junk', count: 3, shots: 6, say: "He's dropping junk! It pops, so keep back!" },
        ],
      },
    ],
  },
];
