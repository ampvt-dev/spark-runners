/**
 * ENDLESS RUN: everything Endless adds to the level scene, in one place, so
 * LevelScene.ts only needs a line here and there (each one says "Endless").
 *
 * The level scene flies an Endless run like any level, but:
 *  - its waves, ground targets and flyers come from the Endless timeline
 *    (src/systems/endlessTimeline.ts), which makes them up as you fly;
 *  - robots get tougher and shoot faster as heat rises (src/systems/endless.ts);
 *  - at the end of each world its guard (a boss) arrives, and beating it
 *    warps you to the next world: new scenery (src/game/endless/EndlessScenery.ts),
 *    new music, new robots;
 *  - the score and distance show at the top left (src/ui/EndlessHud.ts);
 *  - being knocked out ends the run, and the results screen shows the score
 *    (src/scenes/EndlessResultsScene.ts).
 *
 * It's always a solo run with the pilot's own ship. Supernova doesn't apply.
 */
import type Phaser from 'phaser';
import { DIFFICULTY, type Difficulty, type DifficultyId } from '../../data/difficulty';
import { getScenery } from '../../data/registry';
import type { Level } from '../../data/types';
import { BOSS_ARMOR_SHARE, ENDLESS_SCRAP_CAP, bankEndlessRun, endlessScore, endlessScrap, metresFlown, type EndlessReport } from '../../systems/endless';
import { evenOut, stretchAt, type Stretch } from '../../systems/endlessPlan';
import { EndlessGround, EndlessTimeline } from '../../systems/endlessTimeline';
import type { LevelLayout } from '../../systems/hudLayout';
import type { DroidTips } from '../../ui/DroidTips';
import { EndlessHud } from '../../ui/EndlessHud';
import type { Hud } from '../../ui/Hud';
import { loadBigArt } from '../art';
import { music } from '../music';
import { activeProfile, commit } from '../session';
import { EndlessScenery, bigArtOf } from './EndlessScenery';

/** What a run needs to know from the level each frame. */
export interface RunSoFar {
  scrapped: number; // robots scrapped (bosses too)
  collected: number; // scrap picked up
  closeCalls?: number; // robot bullets dodged by a whisker
}

/** The seed for the next run: picked in preload (to load the right pictures), used when the run starts. */
let nextSeed = 1;

export class EndlessRun {
  /** Call from the level's preload(): picks this run's seed and loads its first world's pictures. */
  static preload(scene: Phaser.Scene): void {
    nextSeed = 1 + Math.floor(Math.random() * 1_000_000_000);
    loadBigArt(scene, bigArtOf(getScenery(stretchAt(0, nextSeed).scenery)));
  }

  readonly timeline: EndlessTimeline;
  readonly ground: EndlessGround;
  /** The level the scene flies: a shell whose world, robots, scenery and boss change at every warp. */
  readonly level: Level;
  private readonly base: Difficulty; // Cadet or Ace, before heat
  private readonly best: number; // the pilot's best score when the run began
  private bosses = 0;
  private scenery: EndlessScenery | null = null;
  private hud: Hud | null = null;
  private tips: DroidTips | null = null;
  private scoreHud: EndlessHud | null = null;
  private nextReady = false; // the next world's pictures have loaded
  private waiting: Stretch | null = null; // a warp waiting for its pictures to load
  private bestBeaten = false;
  private binFull = false;

  constructor(
    private scene: Phaser.Scene,
    difficulty: DifficultyId,
  ) {
    this.base = DIFFICULTY[difficulty];
    this.timeline = new EndlessTimeline(nextSeed, difficulty, this.base.waveDensity);
    this.ground = new EndlessGround(this.timeline);
    this.level = this.timeline.level;
    this.best = activeProfile().endless.best;
    this.enter(this.timeline.stretch);
  }

  /** The first background (the level uses this instead of its usual one), and starts loading the next world's. */
  makeScenery(): EndlessScenery {
    this.scenery = new EndlessScenery(this.scene, getScenery(this.level.scenery));
    this.loadNext();
    return this.scenery;
  }

  /** Call once the HUD and droid exist: adds the score at the top left. */
  start(hud: Hud, tips: DroidTips, layout: LevelLayout): void {
    this.hud = hud;
    this.tips = tips;
    this.scoreHud = new EndlessHud(this.scene, layout, this.best);
  }

  /** How much tougher robots are right now: heat, evened out for their world. */
  get toughness(): number {
    return this.timeline.heat.toughness * evenOut(this.level.world);
  }

  /** The same for a boss (Endless bosses have a bit more than half their armor). */
  get bossToughness(): number {
    return this.toughness * BOSS_ARMOR_SHARE;
  }

  /**
   * Every frame while flying: warps when it's time, updates the score, and
   * hands back how the robots shoot right now (Cadet or Ace, with heat on top).
   */
  tick(run: RunSoFar): Difficulty {
    const warp = this.timeline.takeWarp();
    if (warp) this.arrive(warp);

    const score = this.report(run).score;
    this.scoreHud?.update(score, metresFlown(this.timeline.time));
    if (!this.bestBeaten && this.best > 0 && score > this.best) {
      this.bestBeaten = true;
      this.hud?.banner('New best!', '#FFD277');
    }
    if (!this.binFull && run.collected >= ENDLESS_SCRAP_CAP) {
      this.binFull = true;
      this.tips?.say(`Scrap bin full! You keep ${ENDLESS_SCRAP_CAP.toLocaleString('en-US')} from this run.`);
    }
    const heat = this.timeline.heat;
    return {
      ...this.base,
      bulletSpeed: this.base.bulletSpeed * heat.bulletSpeed,
      enemyFireRate: this.base.enemyFireRate * heat.fireRate,
      punch: this.base.punch * heat.punch,
    };
  }

  /** The level beat this world's guard (and cleared it away): warp on to the next world. */
  bossBeaten(): void {
    this.bosses++;
    this.timeline.bossBeaten();
    const next = this.timeline.next.world.name;
    this.hud?.hideBoss(next);
    this.tips?.say(`Guard down! Warping to ${next}...`, { mood: 'happy' });
  }

  /** The scrap counter in the top bar stops at the bin's size (that's all you keep). */
  shownScrap(collected: number): number {
    return endlessScrap(collected);
  }

  /** Everything about the run so far. */
  report(run: RunSoFar): EndlessReport {
    const secs = this.timeline.time;
    const robots = Math.max(0, run.scrapped - this.bosses);
    return {
      score: endlessScore({ robots, bosses: this.bosses, secs }),
      metres: metresFlown(secs),
      robots,
      bosses: this.bosses,
      secs,
      collected: run.collected,
      closeCalls: run.closeCalls ?? 0,
    };
  }

  /** Knocked out: the run is over. On to the results. */
  finish(run: RunSoFar): void {
    this.scene.scene.start('EndlessResults', this.report(run));
  }

  /** Leaving from the pause menu: the run still counts (scrap and best score), it just isn't offered to the leaderboard. */
  bank(run: RunSoFar): void {
    bankEndlessRun(activeProfile(), this.report(run));
    commit();
  }

  // --- Warping ---------------------------------------------------------------------------

  /** Points the level at a stretch's world: its robots, its guard, its name. */
  private enter(s: Stretch): void {
    this.level.world = s.world.id;
    this.level.name = s.world.name; // (short, so it fits the top bar on a phone; the score shows it's Endless)
    this.level.flyers.enemies = [...s.world.flyers];
    this.level.scenery = s.scenery;
    this.level.music = s.music;
    this.level.boss = s.boss;
  }

  /** A new world's waves begin: new robots now, and new scenery as soon as its pictures are in. */
  private arrive(s: Stretch): void {
    this.enter(s);
    this.hud?.banner(`Warp to ${s.world.name}!`, '#8FF3FF');
    music.play(this.scene, s.music);
    if (this.nextReady) this.swap(s);
    else this.waiting = s;
  }

  private swap(s: Stretch): void {
    this.waiting = null;
    this.scene.cameras.main.flash(450, 170, 220, 255);
    this.scenery?.swapTo(getScenery(s.scenery));
    this.loadNext();
  }

  /** Loads the next world's pictures in the background, while you fly. */
  private loadNext(): void {
    this.nextReady = false;
    this.scenery?.load(getScenery(this.timeline.next.scenery), () => {
      this.nextReady = true;
      if (this.waiting) this.swap(this.waiting);
    });
  }
}
