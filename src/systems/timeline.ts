/**
 * LEVEL TIMELINE: which waves arrive when, plus the random flyers in between.
 *
 * The level scene calls `update(dt)` every frame and spawns whatever comes back.
 * Starting from a checkpoint just skips the waves that already happened.
 * In a boss level, the boss arrives at the level's lengthSecs.
 */
import type { Level, Wave } from '../data/types';

/** A random number from 0 up to (not including) 1. Tests pass in a predictable one. */
export type Rng = () => number;

/** A wave that just arrived, and its number in the level (sorted by time), which names its robots in co-op. */
export interface SentWave {
  wave: Wave;
  index: number;
}

export interface TimelineEvents {
  waves: SentWave[];
  flyer: boolean; // true when a random flyer should appear now
  checkpoint: number | null; // the checkpoint just passed, if any
  boss: boolean; // true once, when the level's boss should arrive
}

export class LevelTimeline {
  time: number;
  private nextWave = 0;
  private bossSent = false;
  private flyerIn: number;
  private readonly waves: Wave[];

  constructor(
    readonly level: Level,
    startAt = 0,
    private flyerRate = 1, // more than 1 = more flyers (difficulty)
    private rng: Rng = Math.random,
  ) {
    this.time = startAt;
    this.waves = [...level.waves].sort((a, b) => a.at - b.at);
    while (this.nextWave < this.waves.length && this.waves[this.nextWave].at < startAt) this.nextWave++;
    this.flyerIn = this.rollFlyerGap();
  }

  update(dt: number): TimelineEvents {
    const before = this.time;
    this.time += dt;
    const events: TimelineEvents = { waves: [], flyer: false, checkpoint: null, boss: false };

    while (this.nextWave < this.waves.length && this.waves[this.nextWave].at <= this.time) {
      events.waves.push({ wave: this.waves[this.nextWave], index: this.nextWave });
      this.nextWave++;
    }

    for (const cp of this.level.checkpoints) {
      if (cp > before && cp <= this.time) events.checkpoint = cp;
    }

    if (this.level.boss && !this.bossSent && this.time >= this.level.lengthSecs) {
      this.bossSent = true;
      events.boss = true;
    }

    if (this.time < this.lastWaveAt) {
      this.flyerIn -= dt;
      if (this.flyerIn <= 0) {
        this.flyerIn = this.rollFlyerGap();
        events.flyer = !this.nearWave(this.time);
      }
    }
    return events;
  }

  /** 0 at the start, 1 at the end. Drives the progress bar. */
  get progress(): number {
    return Math.min(1, this.time / this.level.lengthSecs);
  }

  /** True once every wave has arrived. */
  get allWavesSent(): boolean {
    return this.nextWave >= this.waves.length;
  }

  /** The last checkpoint at or before `time` (0 = the start). */
  checkpointBefore(time: number): number {
    return this.level.checkpoints.filter((cp) => cp <= time).reduce((a, b) => Math.max(a, b), 0);
  }

  private get lastWaveAt(): number {
    return this.waves.length ? this.waves[this.waves.length - 1].at : 0;
  }

  private nearWave(time: number): boolean {
    const q = this.level.flyers.quietNear;
    return this.waves.some((w) => Math.abs(w.at - time) < q);
  }

  private rollFlyerGap(): number {
    const [min, max] = this.level.flyers.every;
    return (min + (max - min) * this.rng()) / Math.max(0.1, this.flyerRate);
  }
}
