/**
 * FAR RIFT 4: The Signal. The very heart of the Rift, where the crackly
 * signal comes from: a giant glowing tear, and a voice in the static.
 * A short dash, then the last boss of all: Static Prime.
 *
 * Its last phase hides behind a Spark shield. A Spark Burst breaks it, and
 * this level teaches that kindly: Spark Plugs (they always drop a Spark
 * shard) fly in early on, and in the fight Static Prime keeps calling them in.
 */
import type { Level } from '../../../types';
import { MID, w } from './helpers';

export const FAR_RIFT_4: Level = {
  id: 'far-rift-4',
  name: 'The Signal',
  world: 'far-rift',
  lengthSecs: 100,
  checkpoints: [50, 99],
  boss: 'far-rift-static-prime',
  scenery: 'far-rift-signal',
  music: 'the-signal',
  intro: "The signal is coming from right there. Let's answer it!",
  clearLine: 'We answered the signal! Best phone call ever.',
  story: { before: 'far-rift-4-before', after: 'far-rift-4-after' },
  flyers: { enemies: ['far-rift-scrambler', 'far-rift-blip'], every: [2.6, 4.0], quietNear: 2 },
  // The droid explains Spark Plugs the first time they show up (Cadets only)
  tagHints: { plugs: 'Spark Plugs! Each one drops a Spark shard!' },
  waves: [
    // --- Toward the signal (the Spark Plugs come early, so you know them) ---
    w(2, 'spark-plug', 3, 'line', 'sway', MID, { spacing: 200, tag: 'plugs' }),
    w(6, 'blip', 7, 'v', 'glitch', MID),
    w(10, 'scrambler', 5, 'v', 'swoop', 200, { mirror: true }),
    w(14, 'echo', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(18, 'hum', 1, 'single', 'hover', 220, { mirror: true }),
    w(23, 'blip', 8, 'box', 'glitch', MID, { spacing: 100 }),
    w(28, 'scrambler', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(33, 'echo', 1, 'single', 'sway', 200, { mirror: true }),
    w(37, 'blip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(42, 'hum', 1, 'single', 'hover', MID),
    w(43, 'scrambler', 3, 'v', 'zigzag', 160, { mirror: true }),
    w(47, 'blip', 6, 'v', 'glitch', MID), // one more glitchy flock, so the finale stays the hardest level of all

    // --- Checkpoint 1 (50 s): the signal gets louder ---
    w(52, 'scrambler', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(57, 'blip', 7, 'arc', 'glitch', MID, { spacing: 85 }),
    w(62, 'echo', 3, 'line', 'straight', MID, { spacing: 230 }),
    w(67, 'hum', 1, 'single', 'hover', 210, { mirror: true }),
    w(72, 'scrambler', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(78, 'blip', 6, 'pincer', 'glitch', MID, { spacing: 90 }),
    w(83, 'spark-plug', 2, 'line', 'sway', MID, { spacing: 260, tag: 'plugs' }),
    w(84, 'echo', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(90, 'scrambler', 4, 'v', 'zigzag', 190, { mirror: true }),

    // --- 100 s: Static Prime (checkpoint just before it) ---
  ],
};
