/**
 * CO-OP IN A LEVEL: the level scene's go-between with the co-pilots' iPads.
 *
 * About 15 times a second it sends a "tick": our ship, our clock, and the
 * robots we hit. It hands what the co-pilots send back to the level scene,
 * with the seat each message came from. On a guest's iPad it also works out
 * how fast to run the game, so the guest's clock stays with the HOST's (see
 * clockWarp in src/systems/coop.ts). Other guests' clocks don't count.
 */
import { HOST_SEAT, HitBatch, PendingHits, TICKS_PER_SEC, clockWarp, hostTimeNow, outOfStep, type BossHealth } from '../../systems/coop';
import { coop } from './coopSession';
import type { CoopMsg } from './protocol';

export type Tick = Extract<CoopMsg, { type: 'tick' }>;
type MyShip = Pick<Tick, 'time' | 'x' | 'y' | 'armor' | 'alive' | 'nose' | 'tail'>;

/** What the level scene gives (and hears) through this helper. */
export interface CoopLevelHooks {
  myShip(): MyShip;
  bossHealth(): BossHealth | null;
  levelTime(): number;
  onTick(tick: Tick, from: number): void;
  onMessage(msg: CoopMsg, from: number): void;
  /** A co-pilot left the game (closed the app, lost the Wi-Fi...). */
  onPilotGone(seat: number): void;
  /**
   * We can't fly together any more:
   *   lost         – our connection is gone
   *   host-left    – (guest) the host left the game
   *   alone        – (host) every co-pilot left
   *   out-of-step  – (guest) our clock drifted too far from the host's
   */
  onCutOff(why: CutOff): void;
}

export type CutOff = 'lost' | 'host-left' | 'alone' | 'out-of-step';

const nowSecs = () => performance.now() / 1000;

export class CoopLevel {
  readonly isHost = coop.isHost;
  readonly seat = coop.seat;
  /** Our hits since the last tick. */
  readonly hits = new HitBatch();
  /** The co-pilots' hits on robots that haven't appeared on our screen yet. */
  readonly early = new PendingHits();
  /** Guest only: how fast to run the game (1 = normal). */
  warp = 1;
  private sendIn = 0;
  private hostClock: { time: number; at: number } | null = null;
  private stops: (() => void)[];

  constructor(private hooks: CoopLevelHooks) {
    this.stops = [
      coop.on((msg, from) => this.receive(msg, from)),
      coop.onLeft((seat) => {
        if (seat === HOST_SEAT && !this.isHost) hooks.onCutOff('host-left');
        else hooks.onPilotGone(seat);
      }),
      coop.onStatus((status) => {
        if (status === 'partner-left') hooks.onCutOff(this.isHost ? 'alone' : 'host-left');
        if (status === 'lost' || status === 'closed') hooks.onCutOff('lost');
      }),
    ];
  }

  /** Every frame, with real seconds (not warped). */
  update(realDt: number): void {
    this.sendIn -= realDt;
    if (this.sendIn <= 0) {
      this.sendIn = Math.max(0, this.sendIn + 1 / TICKS_PER_SEC);
      this.sendTick();
    }
    if (!this.isHost && this.hostClock) {
      const hostNow = hostTimeNow(this.hostClock.time, coop.rttMs, nowSecs() - this.hostClock.at);
      const error = hostNow - this.hooks.levelTime();
      if (outOfStep(error)) return this.hooks.onCutOff('out-of-step');
      this.warp = clockWarp(error);
    }
    this.early.expire(nowSecs());
  }

  send(msg: CoopMsg): void {
    coop.send(msg);
  }

  /** After a pause, forget the old clock reading (it's from before the pause). */
  resetClock(): void {
    this.hostClock = null;
    this.warp = 1;
  }

  /** Keeps a hit for a robot we haven't seen yet. */
  hitLater(robotId: string, damage: number): void {
    this.early.add(robotId, damage, nowSecs());
  }

  /** Stop listening (the level is closing, or we're flying on alone). */
  stop(): void {
    for (const stop of this.stops) stop();
    this.stops = [];
  }

  private sendTick(): void {
    const { hits, boss, parts } = this.hits.take();
    const tick: Tick = { type: 'tick', ...this.hooks.myShip(), hits, boss };
    if (parts.length > 0) tick.partHits = parts; // hits on the boss's parts
    if (this.isHost) {
      const health = this.hooks.bossHealth();
      if (health) tick.bossState = [health.phase, Math.round(health.armor * 10) / 10];
      if (health?.parts?.length) tick.bossParts = health.parts.map((armor) => Math.round(armor * 10) / 10);
    }
    coop.send(tick);
  }

  private receive(msg: CoopMsg, from: number): void {
    if (msg.type === 'tick') {
      if (!this.isHost && from === HOST_SEAT) this.hostClock = { time: msg.time, at: nowSecs() };
      this.hooks.onTick(msg, from);
    } else {
      this.hooks.onMessage(msg, from);
    }
  }
}
