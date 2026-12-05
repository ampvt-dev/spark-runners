/**
 * BOSS FIGHT HELPER: the level scene's go-between for boss PARTS and
 * SIGNATURE MOVES, so LevelScene.ts only needs a line here and there.
 *
 *  - Shots, missile blasts, saw bites and Spark Bursts on a boss's parts.
 *  - The "clink!" when a shot bounces off a core that a weak point guards.
 *  - Bolts flying when a part pops off, and "Core open!" when the last
 *    weak point goes.
 *  - The droid explains each signature move the first time it comes.
 *  - CO-OP: our hits on parts go in our tick; the host's moves go to the guest.
 *
 * The boss itself is in src/game/objects/Boss.ts.
 */
import type Phaser from 'phaser';
import type { SignatureMove } from '../data/types';
import { BULLET_DAMAGE } from '../config/tuning';
import type { MovePlan } from '../systems/bossMoves';
import type { Blade } from '../systems/saw';
import { bladeTouches } from '../systems/saw';
import type { DroidTips } from '../ui/DroidTips';
import type { Hud } from '../ui/Hud';
import { playSound } from './audio';
import type { CoopLevel } from './coop/CoopLevel';
import type { Effects } from './fx';
import type { BossRobot } from './objects/Boss';
import type { BossPartSprite } from './objects/BossPart';
import type { Bullet } from './objects/Bullet';

/** What the helper needs from the level scene. */
export interface BossFightKit {
  fx: Effects;
  tips: DroidTips;
  hud: Hud;
  net: () => CoopLevel | null; // the co-op link (null when flying alone)
  floor: number; // the lowest the ship can fly
}

/** What the droid says the first time a shot bounces off. */
export const CLINK_LINE = 'Clink! It bounces off. Shoot the glowing parts first!';
/** What the droid says when the last weak point pops off. */
export const OPEN_LINE = 'Its weak points are gone! Now hit the middle!';

export class BossFight {
  private lastClink = -9999; // when the last "CLINK!" floated up (ms)
  private clinkTold = false; // the droid explained the clink already (this fight)
  private moveTold = new Set<SignatureMove>(); // moves the droid has explained (this fight)

  constructor(
    private scene: Phaser.Scene,
    private boss: BossRobot,
    private kit: BossFightKit,
  ) {
    boss.floor = kit.floor;
    boss.follower = !!kit.net() && !kit.net()!.isHost; // a co-op guest follows the host's moves
    boss.fight = {
      moveStart: (phase, slot, plan) => this.moveStart(phase, slot, plan),
      moveWarn: (move) => this.moveWarn(move),
      partPopped: (part, opened) => this.partPopped(part, opened),
    };
  }

  /**
   * A bullet reached the boss: does it hit a part? `mine` is false for the
   * co-pilot's bullets (they only spark here; their iPad sends the real hit).
   * Returns true if a part took it (then the bullet is used up).
   */
  shotPart(b: Bullet, mine: boolean): boolean {
    const part = this.boss.partAt(b.x, b.y, b.radius);
    if (!part) return false;
    this.kit.fx.hitSpark(b.x, b.y - 6);
    b.hits.push(part); // so a missile's blast doesn't hit it twice
    if (mine) {
      this.hitPart(part, b.damage);
      playSound(this.scene, 'sfx-hit');
    }
    return true;
  }

  /** A shot bounced off the guarded core: a "clink!", and the droid explains (once a fight). */
  clink(x: number, y: number): void {
    this.kit.fx.hitSpark(x, y - 6);
    playSound(this.scene, 'sfx-boss-clink');
    const now = this.scene.time.now;
    if (now - this.lastClink > 1100) {
      this.lastClink = now;
      this.kit.hud.floatText(x, y - 20, 'CLINK!', '#DDE6F2');
    }
    if (!this.clinkTold) {
      this.clinkTold = true;
      this.kit.tips.say(CLINK_LINE, { mood: 'worried' });
    }
  }

  /** A missile's blast reaches parts too (not the one it hit head-on). */
  blast(b: Bullet, radius: number, damage: number): void {
    for (const part of this.boss.partsIn(b.x, b.y, radius)) {
      if (!b.hits.includes(part)) this.hitPart(part, damage);
    }
  }

  /** A saw blade bites every part it touches (call this only when the blade took a bite). */
  bite(blade: Blade, mine: boolean): void {
    for (const part of this.boss.liveParts) {
      if (!bladeTouches(blade, { x: part.x, y: part.y, radius: part.radius })) continue;
      this.kit.fx.hitSpark((blade.x + part.x) / 2, (blade.y + part.y) / 2);
      if (mine) this.hitPart(part, blade.damage);
    }
  }

  /** A Spark Burst hits every part still on. */
  spark(damage: number): void {
    for (const part of this.boss.liveParts) this.hitPart(part, damage);
  }

  /** The co-pilot's hits on parts (from their tick). */
  partnerHits(hits: [string, number][] | undefined): void {
    for (const [key, damage] of hits ?? []) this.boss.hitPartByKey(key, damage);
  }

  /** Does a signature move touch our ship? Then it hurts like a bullet. */
  touchesShip(x: number, y: number, r: number): number {
    return this.boss.moveTouches(x, y, r) ? BULLET_DAMAGE : 0;
  }

  /** We hit a part: here, and (in co-op) on the co-pilot's iPad too. */
  private hitPart(part: BossPartSprite, damage: number): void {
    this.kit.net()?.hits.addPart(part.key, damage);
    this.boss.hitPart(part, damage);
  }

  /** Host: tell the guest's boss to do the same move, the same way. */
  private moveStart(phase: number, slot: number, plan: MovePlan): void {
    const net = this.kit.net();
    if (net?.isHost) net.send({ type: 'bossMove', phase, slot, at: plan.at, pace: plan.pace });
  }

  /** A move is winding up: a warning beep, and the droid explains it the first time. */
  private moveWarn(move: SignatureMove): void {
    playSound(this.scene, 'sfx-boss-move');
    if (!move.say || this.moveTold.has(move)) return;
    this.moveTold.add(move);
    this.kit.tips.say(move.say, { mood: 'worried' });
  }

  /** A part popped off: a burst of bolts. The last weak point opens the core. */
  private partPopped(part: BossPartSprite, opened: boolean): void {
    this.kit.fx.burst(part.x, part.y, part.size);
    playSound(this.scene, 'sfx-explode');
    this.scene.cameras.main.shake(160, 0.005);
    if (!opened) return;
    this.kit.hud.banner('Core open!', '#FFD277');
    this.kit.tips.say(OPEN_LINE, { mood: 'happy' });
  }
}
