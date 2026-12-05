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
 *
 * PARTS (BossParts.ts): a phase can bolt on parts, like armor plates. While a
 * WEAK POINT is still on, shots on the core bounce off. A part's armor is a
 * share of the phase's armor, so the phase is just as tough as before.
 * SIGNATURE MOVES (src/game/bossMoves/): its big tricks (lunge, sweep,
 * charge, drop). While one is on, the boss keeps still and waits to shoot.
 * In co-op the host's boss picks the moves; the guest's boss follows them.
 */
import Phaser from 'phaser';
import { GAME_W } from '../../config/display';
import { BOSS_ENTER_SECS, BOSS_PHASE_SECS } from '../../config/tuning';
import type { Boss, BossAttack, BossPhase, GunSpot, SignatureMove } from '../../data/types';
import { MOVES, type Field, type MovePlan, type MoveSlot, isSignature, moveFrom, moveSlots, planMove } from '../../systems/bossMoves';
import { phaseLeft } from '../../systems/bossParts';
import type { BossHealth } from '../../systems/coop';
import type { Point } from '../../systems/motion';
import { addArt, artScale, displaySize, tex } from '../art';
import { fireAimed, fireFan, fireRing } from '../attacks';
import { BossMoves } from '../bossMoves/BossMoves';
import { WINDUP_TINT } from '../bossMoves/draw';
import type { BossPartSprite } from './BossPart';
import { BossParts } from './BossParts';
import type { BulletPool } from './Bullet';
import { SparkShield } from './SparkShield';

export interface BossEvents {
  summon(attack: Extract<BossAttack, { kind: 'summon' }>, x: number): void;
  phaseStart(phase: BossPhase, index: number): void;
  defeated(x: number, y: number): void;
}

/** What the boss tells the fight helper (src/game/BossFight.ts) about parts and moves. */
export interface BossFightEvents {
  /** Alone or host: a signature move starts, with this plan (co-op sends it to the guest). */
  moveStart(phase: number, slot: number, plan: MovePlan): void;
  /** A signature move starts its warning (on both iPads). */
  moveWarn(move: SignatureMove): void;
  /** A part popped off. `opened`: it was the last weak point, so the core can be hurt now. */
  partPopped(part: BossPartSprite, opened: boolean): void;
}

/** One attack the boss can make, and the part it comes from (null: the boss itself). */
interface AttackSpot {
  attack: BossAttack;
  part: BossPartSprite | null;
  slot: number; // its signature-move number (see moveSlots), or -1 for plain shots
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
  private parts: BossParts; // this phase's parts (armor plates, arm cannons...)
  private moves: BossMoves; // its signature move, while one is on
  private slots: MoveSlot[] = []; // this phase's signature moves, numbered
  private attackList: AttackSpot[] = []; // this phase's attacks, then its parts' attacks
  private moveRest = 0; // seconds before another signature move may start
  private pace = 1; // the difficulty's bullet speed: moves go at this pace too
  private windupClock = 0; // for the flashing before a move
  /** Co-op guest: the host's boss decides the signature moves, and this one follows. */
  follower = false;
  /** The lowest the ship can fly: moves reach down to here. */
  floor = 816;
  /** Hears about parts and moves (the level scene's fight helper). */
  fight: BossFightEvents | null = null;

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
    this.phaseArmor = Math.round(first.armor * armorMult);
    this.parts = new BossParts(scene, 12.5);
    this.moves = new BossMoves(scene, 12);
    this.armor = this.parts.bolt(first, 0, this.phaseArmor); // the parts take their share, the core gets the rest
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
  /** True when bullets hurt it (not while its Spark shield is up, or a weak point is still on). */
  get vulnerable(): boolean {
    return this.state === 'fighting' && !this.shield && !this.parts.guarded;
  }
  /** True while a weak point is still on: shots on the core bounce off ("clink!"). */
  get guarded(): boolean {
    return this.state === 'fighting' && this.parts.guarded;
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
    // The parts count too, so shooting off a plate moves the bar
    const left = phaseLeft(this.armor, this.parts.armorLeft(), this.phaseArmor);
    return { phase: this.phaseIndex, fraction: this.state === 'dying' || this.state === 'gone' ? 0 : left };
  }
  /** Sideways pull toward the boss (Magnet Crane), units per second. */
  get pull(): number {
    return this.state === 'fighting' ? (this.phase.pull ?? 0) : 0;
  }

  /** `fireRate` comes from the difficulty: 1.3 means its attacks come 30% more often. */
  step(dt: number, player: Point, bullets: BulletPool, speedScale: number, fireRate = 1): void {
    this.timer += dt;
    this.pace = speedScale;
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
        if (!this.moves.busy) this.t += dt; // it keeps still during a signature move
        this.sway(dt, move);
        this.attack(dt * fireRate, player, bullets, speedScale);
        if (this.moves.update(dt, this.spot, bullets, speedScale)) this.moveRest = MOVES.restAfter;
        this.chargeMove();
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
    } else {
      this.windup(dt);
    }
    this.shadow.setPosition(this.sprite.x + 30, this.sprite.y + 40);
    this.shield?.update(this.sprite.x, this.sprite.y, dt);
    this.parts.place(this.sprite.x, this.sprite.y, dt);
  }

  /** Where the boss is, for its moves. */
  private get spot(): { x: number; y: number; radius: number } {
    return { x: this.sprite.x, y: this.sprite.y, radius: this.data.hitRadius };
  }

  /** The moves happen between the boss and the ship's lowest spot. */
  private get field(): Field {
    return { w: GAME_W, floor: this.floor };
  }

  /** A charge moves the whole boss (down the screen and back). */
  private chargeMove(): void {
    const at = this.moves.bossAt();
    if (!at) return;
    this.sprite.setPosition(at.x, at.y);
  }

  /** While a move warns, the boss flashes (unless it's one of its parts doing the move). */
  private windup(dt: number): void {
    const flashing = this.moves.warning && !this.moves.part;
    if (!flashing) {
      if (this.windupClock > 0) this.restoreTint();
      this.windupClock = 0;
      return;
    }
    this.windupClock += dt;
    // A quick bright blink, four times a second (in between you still see the boss itself)
    const blink = this.windupClock % 0.25 < 0.08;
    if (blink) this.sprite.setTintFill(WINDUP_TINT);
    else this.restoreTint();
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

  /** A new phase: lists its attacks (the boss's own, then each part's) and starts their timers. */
  private resetAttacks(): void {
    this.slots = moveSlots(this.phase);
    let slot = 0;
    const own = this.phase.attacks.map((attack) => ({ attack, part: null }));
    const fromParts = this.parts.list.flatMap((part) => (part.data.attack ? [{ attack: part.data.attack, part }] : []));
    this.attackList = [...own, ...fromParts].map((a) => ({ ...a, slot: isSignature(a.attack) ? slot++ : -1 }));
    this.attackIn = this.attackList.map(({ attack: a }) => (a.kind === 'none' ? Infinity : Phaser.Math.FloatBetween(...a.every) * 0.5));
    this.moveRest = 0;
  }

  private attack(dt: number, player: Point, bullets: BulletPool, speedScale: number): void {
    this.moveRest -= dt;
    this.attackList.forEach(({ attack: a, part, slot }, i) => {
      // During a signature move everything waits; a part that's popped off stops shooting
      if (this.moves.busy || a.kind === 'none' || (part && !part.alive)) return;
      this.attackIn[i] -= dt;
      if (this.attackIn[i] > 0) return;
      if (isSignature(a)) {
        if (!this.follower && this.moveRest > 0) return; // a short rest between moves
        this.attackIn[i] = Phaser.Math.FloatBetween(...a.every);
        if (!this.follower) this.beginMove(slot, player); // a co-op guest waits for the host's move
        return;
      }
      this.attackIn[i] = Phaser.Math.FloatBetween(...a.every);
      this.fire(a, part ?? this, player, bullets, speedScale);
    });
  }

  /** Guns: spots measured from `origin` (the boss, or a part). No spots: one gun just in front. */
  private guns(origin: Point, spots: GunSpot[] | undefined, frontY: number): Point[] {
    const list = spots ?? [{ x: 0, y: frontY }];
    return list.map((g) => ({ x: origin.x + g.x, y: origin.y + g.y }));
  }

  private fire(a: BossAttack, origin: Point, player: Point, bullets: BulletPool, speedScale: number): void {
    const frontY = origin === this ? this.data.hitRadius * 0.6 : 0;
    switch (a.kind) {
      case 'aimed':
        for (const from of this.guns(origin, a.at, frontY)) fireAimed(bullets, from, player, a.bulletSpeed * speedScale);
        break;
      case 'spread':
        for (const from of this.guns(origin, a.at, frontY)) fireFan(bullets, from, player, a.bulletSpeed * speedScale, a.count, a.angle);
        break;
      case 'ring':
        fireRing(bullets, { x: origin.x, y: origin.y }, a.bulletSpeed * speedScale, a.count);
        break;
      case 'spiral':
        this.spiralAngle += Phaser.Math.DegToRad(a.turn);
        fireRing(bullets, { x: origin.x, y: origin.y }, a.bulletSpeed * speedScale, a.arms, this.spiralAngle);
        break;
      case 'summon':
        this.events.summon(a, origin.x);
        break;
    }
  }

  // --- Signature moves ------------------------------------------------------------

  /** Alone or host: picks where a move goes (at the closest ship), starts it, and tells the co-pilot. */
  private beginMove(slot: number, player: Point): void {
    const s = this.slots[slot];
    const part = s.part ? this.parts.byId(s.part) : null;
    const from = moveFrom(s.move, this.spot, part ? { x: part.data.x, y: part.data.y } : null);
    const plan = planMove(s.move, { from, target: [player.x, player.y], radius: this.data.hitRadius, field: this.field, pace: this.pace, rand: Math.random });
    if (this.runMove(slot, plan, 0)) this.fight?.moveStart(this.phaseIndex, slot, plan);
  }

  /** Starts move number `slot` with its plan. Returns false if it can't (its part is gone). */
  private runMove(slot: number, plan: MovePlan, late: number): boolean {
    const s = this.slots[slot];
    if (!s) return false;
    const part = s.part ? this.parts.byId(s.part) : null;
    if (s.part && !part?.alive) return false;
    this.moves.start(s, plan, this.spot, part, this.field, late);
    this.windupClock = 0;
    this.fight?.moveWarn(s.move);
    return true;
  }

  /** Co-op guest: the host's boss started a move, so this one does it too. `late`: seconds the message took. */
  followMove(phase: number, slot: number, plan: MovePlan, late: number): void {
    if (this.state !== 'fighting' || phase !== this.phaseIndex) return;
    this.runMove(slot, plan, late);
  }

  /** Does a signature move (a lunging jaw, a sweeping beam) touch the ship? */
  moveTouches(x: number, y: number, r: number): boolean {
    return this.state === 'fighting' && this.moves.touches(x, y, r);
  }

  // --- Parts -------------------------------------------------------------------------

  /** The part (still on) that a shot at (x, y) hits, if any. Parts can only be hit while it's fighting. */
  partAt(x: number, y: number, r: number): BossPartSprite | null {
    return this.state === 'fighting' && !this.shield ? this.parts.at(x, y, r) : null;
  }

  /** Every part (still on) that a blast at (x, y) reaches. */
  partsIn(x: number, y: number, r: number): BossPartSprite[] {
    return this.state === 'fighting' && !this.shield ? this.parts.allAt(x, y, r) : [];
  }

  /** The parts still on (homing rockets chase weak points too). */
  get liveParts(): BossPartSprite[] {
    return this.state === 'fighting' ? this.parts.alive : [];
  }

  /** A part takes a hit. Returns true if that popped it off. */
  hitPart(part: BossPartSprite, damage: number): boolean {
    if (this.state !== 'fighting' || !part.alive) return false;
    const wasGuarded = this.parts.guarded;
    if (!part.hit(damage)) return false;
    this.fight?.partPopped(part, wasGuarded && !this.parts.guarded);
    return true;
  }

  /** Co-op: the co-pilot hit a part (by its co-op name). */
  hitPartByKey(key: string, damage: number): void {
    const part = this.parts.byKey(key);
    if (part) this.hitPart(part, damage);
  }

  /** Co-op: parts catch up with the host's (armor only goes down). */
  private syncParts(armor: number[] | undefined): void {
    if (!armor) return;
    this.parts.list.forEach((part, i) => {
      const host = armor[i];
      if (host === undefined || host >= part.armor) return;
      const wasGuarded = this.parts.guarded;
      if (part.setArmor(host)) this.fight?.partPopped(part, wasGuarded && !this.parts.guarded);
    });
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
    this.moves.cancel();
    this.parts.popAll((part) => this.fight?.partPopped(part, false)); // any parts left pop off
    this.phaseIndex = index;
    const next = this.phase;
    this.phaseArmor = Math.round(next.armor * this.armorMult);
    this.armor = this.parts.bolt(next, index, this.phaseArmor);
    this.sprite.setTexture(tex(this.scene, next.sprite)).setScale(artScale(this.scene, next.sprite));
    this.shadow.setTexture(next.sprite).setScale(this.sprite.scale);
    this.resetAttacks();
    this.restoreTint();
    this.raiseShieldIfLast();
    this.state = 'changing';
    this.timer = 0;
  }

  private startDying(): void {
    this.moves.cancel();
    this.parts.popAll((part) => this.fight?.partPopped(part, false));
    this.shield?.destroy();
    this.shield = null;
    this.state = 'dying';
    this.swayX = this.sprite.x;
    this.timer = 0;
  }

  /** Co-op: which phase it's on (the number of phases once beaten) and the armor left. */
  get healthState(): BossHealth {
    const beaten = this.state === 'dying' || this.state === 'gone';
    const health: BossHealth = { phase: beaten ? this.data.phases.length : this.phaseIndex, armor: Math.max(0, this.armor) };
    if (!beaten && this.parts.list.length > 0) health.parts = this.parts.armorLeft();
    return health;
  }

  /** Co-op: the host's boss is further along, so this one catches up (see reconcileBoss). */
  syncTo(h: BossHealth): void {
    if (this.state === 'dying' || this.state === 'gone') return;
    if (h.phase >= this.data.phases.length) {
      this.startDying();
    } else if (h.phase > this.phaseIndex) {
      this.goToPhase(h.phase);
      this.armor = Math.min(this.armor, h.armor);
      this.syncParts(h.parts);
    } else if (h.phase === this.phaseIndex) {
      this.armor = Math.min(this.armor, h.armor);
      this.syncParts(h.parts);
    }
  }

  get dying(): boolean {
    return this.state === 'dying';
  }

  destroy(): void {
    this.moves.cancel();
    this.parts.clear();
    this.sprite.destroy();
    this.shadow.destroy();
    this.shield?.destroy();
  }
}
