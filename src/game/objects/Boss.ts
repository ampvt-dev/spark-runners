/**
 * A BOSS: a big robot with phases.
 *
 * It slides in from the top, sways side to side and attacks. When one
 * phase's armor runs out, it flashes, changes (new picture, new attacks)
 * and the next phase begins. It can't be hurt while sliding in or changing.
 * Beat the last phase and it bursts into a shower of scrap.
 *
 * SUPERNOVA: a phase can glow a color (`glow`, like the gold extra phase).
 * A boss with `needsSparkBurst` (Static Prime) starts its last phase behind
 * a Spark shield: bullets bounce off until a Spark Burst breaks it.
 */
import Phaser from 'phaser';
import { GAME_W } from '../../config/display';
import { BOSS_ENTER_SECS, BOSS_PHASE_SECS } from '../../config/tuning';
import type { Boss, BossAttack, BossPhase, GunSpot } from '../../data/types';
import type { BossHealth } from '../../systems/coop';
import type { Point } from '../../systems/motion';
import { addArt, artScale, displaySize, tex } from '../art';
import { fireAimed, fireFan, fireRing } from '../attacks';
import type { BulletPool } from './Bullet';
import { SparkShield } from './SparkShield';

export interface BossEvents {
  summon(attack: Extract<BossAttack, { kind: 'summon' }>, x: number): void;
  phaseStart(phase: BossPhase, index: number): void;
  defeated(x: number, y: number): void;
}

type State = 'entering' | 'fighting' | 'changing' | 'dying' | 'gone';

export class BossRobot {
  readonly sprite: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image;
  private state: State = 'entering';
  private phaseIndex = 0;
  private armor: number;
  private phaseArmor: number;
  private timer = 0; // seconds in the current state
  private t = 0; // seconds since it arrived, for swaying
  private attackIn: number[] = [];
  private spiralAngle = 0;
  private flash = 0;
  private swayX = 0;
  private shield: SparkShield | null = null; // Static Prime's Spark shield, while it's up

  constructor(
    private scene: Phaser.Scene,
    readonly data: Boss,
    private armorMult: number,
    private events: BossEvents,
  ) {
    const first = data.phases[0];
    const size = displaySize(first.sprite)[1];
    this.sprite = addArt(scene, GAME_W / 2, -size / 2, first.sprite).setDepth(12);
    this.shadow = addArt(scene, GAME_W / 2 + 30, -size / 2 + 40, first.sprite).setTintFill(0x000000).setAlpha(0.22).setDepth(11);
    this.phaseArmor = this.armor = Math.round(first.armor * armorMult);
    this.resetAttacks();
    this.restoreTint();
    this.raiseShieldIfLast();
  }

  get x(): number {
    return this.sprite.x;
  }
  get y(): number {
    return this.sprite.y;
  }
  get phase(): BossPhase {
    return this.data.phases[this.phaseIndex];
  }
  /** True when bullets hurt it (not while its Spark shield is up). */
  get vulnerable(): boolean {
    return this.state === 'fighting' && !this.shield;
  }
  /** True while its Spark shield is up (only a Spark Burst breaks it). */
  get shielded(): boolean {
    return this.shield !== null;
  }
  /** True while it's on screen and solid (bullets bounce off even when it can't be hurt). */
  get solid(): boolean {
    return this.state !== 'dying' && this.state !== 'gone';
  }
  get gone(): boolean {
    return this.state === 'gone';
  }
  /** For the health bar: which phase, and how much of its armor is left (0–1). */
  get health(): { phase: number; fraction: number } {
    return { phase: this.phaseIndex, fraction: this.state === 'dying' || this.state === 'gone' ? 0 : this.armor / this.phaseArmor };
  }
  /** Sideways pull toward the boss (Magnet Crane), units per second. */
  get pull(): number {
    return this.state === 'fighting' ? (this.phase.pull ?? 0) : 0;
  }

  /** `fireRate` comes from the difficulty: 1.3 means its attacks come 30% more often. */
  step(dt: number, player: Point, bullets: BulletPool, speedScale: number, fireRate = 1): void {
    this.timer += dt;
    const move = this.phase.move;

    switch (this.state) {
      case 'entering': {
        // Slide down from above the screen, gently slowing down
        const k = Math.min(1, this.timer / BOSS_ENTER_SECS);
        const startY = -displaySize(this.phase.sprite)[1] / 2;
        this.sprite.y = startY + (move.y - startY) * (1 - (1 - k) * (1 - k));
        if (k >= 1) {
          this.state = 'fighting';
          this.timer = 0;
          this.events.phaseStart(this.phase, 0);
        }
        break;
      }
      case 'fighting':
        this.t += dt;
        this.sway(dt, move);
        this.attack(dt * fireRate, player, bullets, speedScale);
        break;
      case 'changing':
        this.sway(dt, move);
        this.sprite.setAlpha(Math.floor(this.timer * 12) % 2 ? 0.5 : 1);
        if (this.timer >= BOSS_PHASE_SECS) {
          this.sprite.setAlpha(1);
          this.state = 'fighting';
          this.timer = 0;
          this.events.phaseStart(this.phase, this.phaseIndex);
        }
        break;
      case 'dying':
        // Shake while it pops, then it's gone
        this.sprite.x = this.swayX + Math.sin(this.timer * 60) * 6;
        if (this.timer >= 1.8) {
          this.state = 'gone';
          this.sprite.setVisible(false);
          this.shadow.setVisible(false);
          this.events.defeated(this.sprite.x, this.sprite.y);
        }
        break;
    }

    if (this.flash > 0) {
      this.flash -= dt;
      if (this.flash <= 0) this.restoreTint();
    }
    this.shadow.setPosition(this.sprite.x + 30, this.sprite.y + 40);
    this.shield?.update(this.sprite.x, this.sprite.y, dt);
  }

  /** Back to its own colors after a hit flash: its phase's glow, if it has one. */
  private restoreTint(): void {
    const glow = this.phase.glow;
    if (glow !== undefined) this.sprite.setTint(glow);
    else this.sprite.clearTint();
  }

  /** Static Prime: its last phase starts behind a Spark shield. */
  private raiseShieldIfLast(): void {
    const last = this.phaseIndex === this.data.phases.length - 1;
    if (!this.data.needsSparkBurst || !last || this.shield) return;
    this.shield = new SparkShield(this.scene, this.data.hitRadius * 1.15, this.sprite.depth + 1);
  }

  /** A Spark Burst hit it. Returns true if that broke its Spark shield. */
  breakShield(): boolean {
    if (!this.shield) return false;
    this.shield.pop();
    this.shield = null;
    return true;
  }

  private sway(dt: number, move: BossPhase['move']): void {
    const targetX = GAME_W / 2 + Math.sin(this.t * move.rate) * move.range;
    this.swayX += (targetX - this.swayX) * Math.min(1, dt * 3);
    this.sprite.x = this.swayX;
    this.sprite.y += (move.y + Math.sin(this.t * 1.3) * 12 - this.sprite.y) * Math.min(1, dt * 2);
  }

  private resetAttacks(): void {
    this.attackIn = this.phase.attacks.map((a) => (a.kind === 'none' ? Infinity : Phaser.Math.FloatBetween(...a.every) * 0.5));
  }

  private attack(dt: number, player: Point, bullets: BulletPool, speedScale: number): void {
    this.phase.attacks.forEach((a, i) => {
      this.attackIn[i] -= dt;
      if (this.attackIn[i] > 0 || a.kind === 'none') return;
      this.attackIn[i] = Phaser.Math.FloatBetween(...a.every);
      this.fire(a, player, bullets, speedScale);
    });
  }

  private guns(spots: GunSpot[] | undefined): Point[] {
    const list = spots ?? [{ x: 0, y: this.data.hitRadius * 0.6 }];
    return list.map((g) => ({ x: this.x + g.x, y: this.y + g.y }));
  }

  private fire(a: BossAttack, player: Point, bullets: BulletPool, speedScale: number): void {
    switch (a.kind) {
      case 'aimed':
        for (const from of this.guns(a.at)) fireAimed(bullets, from, player, a.bulletSpeed * speedScale);
        break;
      case 'spread':
        for (const from of this.guns(a.at)) fireFan(bullets, from, player, a.bulletSpeed * speedScale, a.count, a.angle);
        break;
      case 'ring':
        fireRing(bullets, this, a.bulletSpeed * speedScale, a.count);
        break;
      case 'spiral':
        this.spiralAngle += Phaser.Math.DegToRad(a.turn);
        fireRing(bullets, this, a.bulletSpeed * speedScale, a.arms, this.spiralAngle);
        break;
      case 'summon':
        this.events.summon(a, this.x);
        break;
    }
  }

  /** Takes damage. Returns true if this hit finished a phase. */
  hit(damage: number): boolean {
    if (!this.vulnerable) return false;
    this.armor -= damage;
    this.flash = 0.05;
    this.sprite.setTintFill(0xffffff);
    if (this.armor > 0) return false;

    if (this.phaseIndex + 1 < this.data.phases.length) this.goToPhase(this.phaseIndex + 1);
    else this.startDying();
    return true;
  }

  /** On to another phase: new picture, new armor, new attacks, and a moment of flashing. */
  private goToPhase(index: number): void {
    this.phaseIndex = index;
    const next = this.phase;
    this.phaseArmor = this.armor = Math.round(next.armor * this.armorMult);
    this.sprite.setTexture(tex(this.scene, next.sprite)).setScale(artScale(this.scene, next.sprite));
    this.shadow.setTexture(next.sprite).setScale(this.sprite.scale);
    this.resetAttacks();
    this.restoreTint();
    this.raiseShieldIfLast();
    this.state = 'changing';
    this.timer = 0;
  }

  private startDying(): void {
    this.shield?.destroy();
    this.shield = null;
    this.state = 'dying';
    this.swayX = this.sprite.x;
    this.timer = 0;
  }

  /** Co-op: which phase it's on (the number of phases once beaten) and the armor left. */
  get healthState(): BossHealth {
    const beaten = this.state === 'dying' || this.state === 'gone';
    return { phase: beaten ? this.data.phases.length : this.phaseIndex, armor: Math.max(0, this.armor) };
  }

  /** Co-op: the host's boss is further along, so this one catches up (see reconcileBoss). */
  syncTo(h: BossHealth): void {
    if (this.state === 'dying' || this.state === 'gone') return;
    if (h.phase >= this.data.phases.length) {
      this.startDying();
    } else if (h.phase > this.phaseIndex) {
      this.goToPhase(h.phase);
      this.armor = Math.min(this.armor, h.armor);
    } else if (h.phase === this.phaseIndex) {
      this.armor = Math.min(this.armor, h.armor);
    }
  }

  get dying(): boolean {
    return this.state === 'dying';
  }

  destroy(): void {
    this.sprite.destroy();
    this.shadow.destroy();
    this.shield?.destroy();
  }
}
