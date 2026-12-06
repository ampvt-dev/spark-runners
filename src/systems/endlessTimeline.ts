/**
 * ENDLESS TIMELINE: sends Endless robots as you fly, forever.
 *
 * It works like a level's timeline (src/systems/timeline.ts), and the level
 * scene uses it the same way, but instead of reading a list of waves it
 * makes them up as it goes, from the plan (src/systems/endlessPlan.ts):
 *
 *   WAVES: for STRETCH_SECS seconds, chunks of the world's own waves, with
 *          a quiet gap between them that shrinks as heat rises, and formations
 *          that grow. Ground targets and loose flyers come too.
 *   BOSS:  then the world's guard arrives (the `boss` event). Nothing else
 *          comes until the level scene says it's beaten (bossBeaten()).
 *   WARP:  WARP_SECS of quiet while the ship warps, then the next world's
 *          waves begin.
 *
 * Heat (how hard it is) comes from src/systems/endless.ts and the time flown.
 * No Phaser here, so tests/endlessTimeline.test.ts can fly a whole run.
 */
import type { DifficultyId } from '../data/difficulty';
import type { Wave } from '../data/types';
import { heatAt, type HeatNumbers } from './endless';
import { STRETCH_SECS, WARP_SECS, endlessLevel, growWave, pick, seededRng, stretchAt, type Stretch } from './endlessPlan';
import { GroundPlan, groundRobotId, groundStartY, type GroundArrival } from './groundTargets';
import { LevelTimeline, type TimelineEvents } from './timeline';

export type EndlessPhase = 'waves' | 'boss' | 'warp';

/** Seconds between ground targets. */
export const GROUND_EVERY: [number, number] = [9, 15];
/** Ground targets sit this far in from the edges (the middle is where the action is, but they can go anywhere). */
const GROUND_MARGIN = 110;
/** The first chunk of a stretch comes this many seconds after it starts. */
const FIRST_CHUNK_AFTER = 1.5;
/** Seconds between loose flyers, before heat and difficulty. */
const FLYER_EVERY: [number, number] = [3, 6];
/** No flyer this close (in seconds) to a chunk arriving. */
const FLYER_QUIET = 1.5;

export class EndlessTimeline extends LevelTimeline {
  phase: EndlessPhase = 'waves';
  stretch: Stretch;
  /** The stretch after this one (known from the start, so its pictures can load early). */
  next: Stretch;
  private stretchStart = 0; // when this stretch's waves began
  private warpUntil = 0;
  private nextChunkAt = FIRST_CHUNK_AFTER;
  private pending: Wave[] = []; // waves picked, waiting for their time
  private sent = 0; // waves sent so far (names their robots)
  private groundIn: number;
  private groundSent = 0;
  private groundDue: GroundArrival[] = [];
  private flyerClock: number;
  private warped: Stretch | null = null;
  private readonly dice: () => number; // this run's random numbers (from its seed)

  constructor(
    private seed: number,
    private difficulty: DifficultyId,
    private flyerDensity = 1, // Cadet or Ace's flyer rate (waveDensity)
  ) {
    const first = stretchAt(0, seed);
    const rng = seededRng(seed);
    super(endlessLevel(first), 0, flyerDensity, rng);
    this.dice = rng;
    this.stretch = first;
    this.next = stretchAt(1, seed);
    this.groundIn = this.roll(GROUND_EVERY);
    this.flyerClock = this.roll(FLYER_EVERY);
  }

  /** How hard it is right now (src/systems/endless.ts). */
  get heat(): HeatNumbers {
    return heatAt(this.time, this.difficulty);
  }

  update(dt: number): TimelineEvents {
    this.time += dt;
    const events: TimelineEvents = { waves: [], flyer: false, checkpoint: null, boss: false };

    if (this.phase === 'waves') {
      // Pick chunks until the next one is in the future
      while (this.nextChunkAt <= this.time && this.nextChunkAt < this.stretchStart + STRETCH_SECS) this.addChunk();
      // The stretch is over: the guard comes (once the last picked waves have gone out)
      if (this.time >= this.stretchStart + STRETCH_SECS && this.pending.length === 0) {
        this.phase = 'boss';
        events.boss = true;
      }
      this.updateGround(dt);
      this.updateFlyers(dt, events);
    } else if (this.phase === 'warp' && this.time >= this.warpUntil) {
      this.startStretch();
    }

    // Waves whose time has come
    while (this.pending.length > 0 && this.pending[0].at <= this.time) {
      events.waves.push({ wave: this.pending.shift()!, index: this.sent++ });
    }
    return events;
  }

  /** The level scene beat the guard: warp to the next world. */
  bossBeaten(): void {
    if (this.phase !== 'boss') return;
    this.phase = 'warp';
    this.warpUntil = this.time + WARP_SECS;
  }

  /** The stretch that just began after a warp, once (then null). The level changes scenery and music for it. */
  takeWarp(): Stretch | null {
    const w = this.warped;
    this.warped = null;
    return w;
  }

  /** Ground targets whose time has come (EndlessGround hands these to the level). */
  takeGround(): GroundArrival[] {
    const due = this.groundDue;
    this.groundDue = [];
    return due;
  }

  /** The progress bar: how far through this world's stretch you are (full while the guard is here). */
  get progress(): number {
    if (this.phase === 'boss') return 1;
    if (this.phase === 'warp') return 0;
    return Math.min(1, (this.time - this.stretchStart) / STRETCH_SECS);
  }

  /** An endless timeline never runs out of waves. */
  get allWavesSent(): boolean {
    return false;
  }

  /** Endless has no checkpoints. */
  checkpointBefore(): number {
    return 0;
  }

  // --- Inside ---------------------------------------------------------------------------

  private startStretch(): void {
    this.stretch = this.next;
    this.next = stretchAt(this.stretch.index + 1, this.seed);
    this.phase = 'waves';
    this.stretchStart = this.time;
    this.nextChunkAt = this.time + FIRST_CHUNK_AFTER;
    this.groundIn = this.roll(GROUND_EVERY);
    this.warped = this.stretch;
  }

  /** Picks one of the world's chunks, grows its formations with heat, and queues its waves. */
  private addChunk(): void {
    const heat = this.heat;
    const chunk = pick(this.stretch.world.chunks, this.dice);
    const start = this.nextChunkAt;
    for (const wave of chunk.waves) this.pending.push({ ...growWave(wave, heat.extraRobots), at: start + wave.at });
    this.pending.sort((a, b) => a.at - b.at);
    this.nextChunkAt = start + chunk.length + heat.gap;
  }

  private updateGround(dt: number): void {
    if (this.stretch.world.ground.length === 0) return;
    this.groundIn -= dt;
    if (this.groundIn > 0) return;
    this.groundIn = this.roll(GROUND_EVERY);
    const target = pick(this.stretch.world.ground, this.dice);
    const x = Math.round(GROUND_MARGIN + this.dice() * (768 - GROUND_MARGIN * 2));
    this.groundDue.push({ target, x, y: groundStartY(1), id: groundRobotId(this.groundSent++) });
  }

  private updateFlyers(dt: number, events: TimelineEvents): void {
    if (this.stretch.world.flyers.length === 0) return;
    this.flyerClock -= dt;
    if (this.flyerClock > 0) return;
    this.flyerClock = this.roll(FLYER_EVERY) / Math.max(0.1, this.flyerDensity * this.heat.flyerRate);
    const nearChunk = Math.abs(this.nextChunkAt - this.time) < FLYER_QUIET || this.pending.some((w) => Math.abs(w.at - this.time) < FLYER_QUIET);
    events.flyer = !nearChunk;
  }

  private roll([min, max]: [number, number]): number {
    return min + (max - min) * this.dice();
  }
}

/**
 * Endless's ground targets, in the shape the level scene expects (a level's
 * GroundPlan). They come from the Endless timeline instead of a list.
 */
export class EndlessGround extends GroundPlan {
  constructor(private timeline: EndlessTimeline) {
    super(timeline.level);
  }

  due(): GroundArrival[] {
    return this.timeline.takeGround();
  }

  get allSent(): boolean {
    return false;
  }
}
