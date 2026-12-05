/**
 * CO-OP IN A LEVEL: the level scene's go-between with the co-pilot's iPad.
 *
 * About 15 times a second it sends a "tick": our ship, our clock, and the
 * robots we hit. It hands what the co-pilot sends back to the level scene.
 * On the guest's iPad it also works out how fast to run the game, so the
 * guest's clock stays with the host's (see clockWarp in src/systems/coop.ts).
 */
import { HitBatch, PendingHits, TICKS_PER_SEC, clockWarp, hostTimeNow, type BossHealth } from '../../systems/coop';
import { coop } from './coopSession';
import type { CoopMsg } from './protocol';

export type Tick = Extract<CoopMsg, { type: 'tick' }>;
type MyShip = Pick<Tick, 'time' | 'x' | 'y' | 'armor' | 'alive' | 'nose' | 'tail'>;

/** What the level scene gives (and hears) through this helper. */
export interface CoopLevelHooks {
  myShip(): MyShip;
  bossHealth(): BossHealth | null;
  levelTime(): number;
  onTick(tick: Tick): void;
  onMessage(msg: CoopMsg): void;
  onPartnerGone(): void;
}

const nowSecs = () => performance.now() / 1000;

export class CoopLevel {
  readonly isHost = coop.isHost;
  /** Our hits since the last tick. */
  readonly hits = new HitBatch();
  /** The co-pilot's hits on robots that haven't appeared on our screen yet. */
  readonly early = new PendingHits();
  /** Guest only: how fast to run the game (1 = normal). */
  warp = 1;
  private sendIn = 0;
  private hostClock: { time: number; at: number } | null = null;
  private stops: (() => void)[];

  constructor(private hooks: CoopLevelHooks) {
    this.stops = [
      coop.on((msg) => this.receive(msg)),
      coop.onStatus((status) => {
        if (status === 'partner-left' || status === 'lost' || status === 'closed') hooks.onPartnerGone();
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
      this.warp = clockWarp(hostNow - this.hooks.levelTime());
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

  /** Stop listening (the level is closing). */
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

  private receive(msg: CoopMsg): void {
    if (msg.type === 'tick') {
      if (!this.isHost) this.hostClock = { time: msg.time, at: nowSecs() };
      this.hooks.onTick(msg);
    } else {
      this.hooks.onMessage(msg);
    }
  }
}
