/**
 * A ROBOT ENEMY
 *
 * Follows its path (src/systems/paths.ts), shoots at the player now and
 * then, and bursts into scrap when its armor runs out.
 *
 * SUPERNOVA: an ELITE robot (src/systems/elites.ts) glows gold: a gold
 * outline (its own picture, a bit bigger, filled gold) pulses behind it.
 *
 * GROUND TARGETS (scrap heaps, gun turrets, little bases) are robots too:
 * ones that sit still on the ground and scroll with it (the 'parked' path).
 * See src/systems/groundTargets.ts.
 *
 * CARRIERS: a robot that carries a rare power-up glows and wears a badge
 * (src/game/CarrierBadge.ts), and always drops its power-up (src/systems/boosts.ts).
 */
import Phaser from 'phaser';
import type { BoostKind, Enemy, PathName } from '../../data/types';
import { CarrierBadge } from '../CarrierBadge';
import { GAME_W, GAME_H } from '../../config/display';
import { artScale, tex } from '../art';
import type { Point } from '../../systems/motion';
import { fireAimed, fireFan, fireRing } from '../attacks';
import { pathOffset } from '../../systems/paths';
import type { BulletPool } from './Bullet';
import { ELITE } from '../../systems/elites';

/** Keeps score of one formation, so wiping out the whole group can earn a bonus. */
export class WaveGroup {
  destroyed = 0;
  escaped = 0;
  constructor(readonly size: number) {}

  /** True the moment every robot in the group has been scrapped by you. */
  get wipedOut(): boolean {
    return this.destroyed === this.size && this.escaped === 0;
  }
}

export interface RobotSpawn {
  kind: Enemy;
  x: number;
  y: number;
  path: PathName;
  side: 1 | -1; // -1 for the mirrored copy of a wave
  armorMult: number; // from difficulty
  group: WaveGroup | null;
  tag: string | null; // from the wave, for secrets
  id: string; // its name, the same on both iPads in co-op (src/systems/coop.ts)
  elite?: boolean; // a gold Supernova elite (its `kind` is already the tougher elite version)
}

/** An elite robot's light gold tint, and how much bigger its gold outline is. */
const ELITE_TINT = 0xffe8b0;
const ELITE_OUTLINE = 1.16;

const FACES_MOTION: PathName[] = ['swoop', 'cross'];

/** Ground robots get a little darker in tinted scenery, like the ground they sit on. */
let groundTint = 0xffffff;
export function setGroundTint(tint: number): void {
  groundTint = tint;
}

/** Which way the ground scrolls: 1 = down the screen, -1 = up (an upside-down level). Parked ground targets go with it. */
let groundScroll: 1 | -1 = 1;
export function setGroundScroll(dir: 1 | -1): void {
  groundScroll = dir;
}

export class Robot extends Phaser.GameObjects.Image {
  kind!: Enemy;
  armor = 0;
  group: WaveGroup | null = null;
  tag: string | null = null; // secrets watch for robots with special tags
  id = ''; // the same name on both iPads in co-op
  shadow?: Phaser.GameObjects.Image;
  turret?: Phaser.GameObjects.Image;
  elite = false; // a gold Supernova elite
  private aura?: Phaser.GameObjects.Image; // an elite's gold outline, behind it
  carries: BoostKind | null = null; // a rare power-up it carries (it always drops it)
  private badge?: CarrierBadge; // a carrier's glow and badge
  private path: PathName = 'straight';
  private side: 1 | -1 = 1;
  private origin: Point = { x: 0, y: 0 };
  private t = 0;
  private entered = false;
  private fireIn = 0;
  private flash = 0;

  /** Sets up a pooled robot as a fresh one. */
  spawn(s: RobotSpawn): this {
    const { kind } = s;
    this.kind = kind;
    this.armor = Math.max(1, Math.round(kind.armor * s.armorMult));
    this.group = s.group;
    this.tag = s.tag;
    this.id = s.id;
    this.path = s.path;
    this.side = s.side;
    this.origin = { x: s.x, y: s.y };
    this.t = 0;
    this.entered = false;
    this.flash = 0;
    this.elite = s.elite === true;
    this.fireIn = kind.attack.kind === 'none' ? Infinity : Phaser.Math.FloatBetween(...kind.attack.every) * 0.6;

    const scene = this.scene;
    this.setTexture(tex(scene, kind.sprite)).setScale(artScale(scene, kind.sprite));
    this.setPosition(s.x, s.y).setRotation(0).setActive(true).setVisible(true);
    this.restoreTint();
    this.setDepth(kind.ground ? 4 : 10);

    // Flyers cast a shadow on the ground; ground robots sit on it
    if (!this.shadow) this.shadow = scene.add.image(0, 0, this.texture.key).setTintFill(0x000000).setAlpha(0.22).setDepth(9);
    this.shadow.setTexture(this.texture.key).setScale(this.scaleX * 0.9).setVisible(!kind.ground);

    if (kind.turret) {
      if (!this.turret) this.turret = scene.add.image(0, 0, tex(scene, kind.turret));
      this.turret.setTexture(tex(scene, kind.turret)).setScale(artScale(scene, kind.turret)).setDepth(5).setVisible(true).clearTint();
    } else {
      this.turret?.setVisible(false);
    }

    // An elite's gold outline
    if (this.elite) {
      if (!this.aura) this.aura = scene.add.image(0, 0, this.texture.key);
      this.aura.setTexture(this.texture.key).setTintFill(ELITE.glow).setScale(this.scaleX * ELITE_OUTLINE).setDepth(this.depth - 0.5).setVisible(true);
    } else {
      this.aura?.setVisible(false);
    }
    this.carries = null; // (the level makes it a carrier afterwards, if it is one)
    this.badge?.hide();
    return this;
  }

  /** Makes this robot a CARRIER of power-up `boost`: it glows, wears a badge, and drops it when scrapped. */
  carry(boost: BoostKind): void {
    this.carries = boost;
    if (!this.badge) this.badge = new CarrierBadge(this.scene);
    this.badge.show(boost, this);
  }

  /**
   * Moves the robot and maybe fires. Returns false once it has left the screen for good.
   * `fireRate` comes from the difficulty: 1.3 means it shoots 30% more often.
   * `moveScale` makes flying robots faster (later worlds). Ground robots always drive with the
   * ground, and secret robots (with a tag) keep their written speed, so their puzzles stay fair.
   */
  step(dt: number, player: Point, bullets: BulletPool, bulletSpeedScale: number, fireRate = 1, moveScale = 1): boolean {
    this.t += dt;
    const before = { x: this.x, y: this.y };
    const speed = this.kind.ground || this.tag ? this.kind.speed : this.kind.speed * moveScale;
    const off = pathOffset(this.path, this.t, { speed, wobble: this.kind.wobble, side: this.side, scroll: groundScroll });
    this.setPosition(this.origin.x + off.x, this.origin.y + off.y);

    if (this.kind.spin) this.angle += this.kind.spin * dt;
    else if (!this.kind.upright && FACES_MOTION.includes(this.path)) {
      // Point the nose (which faces down in the art) the way it's flying
      const vx = this.x - before.x;
      const vy = this.y - before.y;
      if (vx * vx + vy * vy > 0.01) this.setRotation(Math.atan2(vy, vx) - Math.PI / 2);
    }

    this.shadow?.setPosition(this.x + 18, this.y + 24).setRotation(this.rotation);
    // The elite's gold outline follows it and gently pulses
    if (this.elite) this.aura?.setPosition(this.x, this.y).setRotation(this.rotation).setAlpha(0.45 + Math.sin(this.t * 6) * 0.2);
    if (this.carries) this.badge?.follow(this, this.t);
    if (this.turret?.visible) {
      this.turret.setPosition(this.x, this.y);
      this.turret.setRotation(Math.atan2(player.y - this.y, player.x - this.x) - Math.PI / 2);
    }

    if (this.flash > 0) {
      this.flash -= dt;
      if (this.flash <= 0) this.clearFlash();
    }

    this.fireIn -= dt * fireRate;
    if (this.fireIn <= 0 && this.kind.attack.kind !== 'none') {
      this.fireIn = Phaser.Math.FloatBetween(...this.kind.attack.every);
      this.shoot(player, bullets, bulletSpeedScale);
    }

    const onScreen = this.x > 0 && this.x < GAME_W && this.y > 0 && this.y < GAME_H;
    if (onScreen) this.entered = true;
    const m = 140;
    const gone = this.x < -m || this.x > GAME_W + m || this.y < -m - 60 || this.y > GAME_H + m;
    return !(this.entered && gone) && this.t < 40;
  }

  private shoot(player: Point, bullets: BulletPool, speedScale: number): void {
    const attack = this.kind.attack;
    if (attack.kind === 'none') return;
    const speed = attack.bulletSpeed * speedScale;

    if (attack.kind === 'ring') {
      if (this.y < 60 || this.y > GAME_H * 0.65) return;
      // A spinning robot fires from where it's facing, so a fast spinner sprays like a sprinkler
      const turn = this.kind.spin ? this.rotation : undefined;
      fireRing(bullets, this, speed, attack.count, turn);
      return;
    }

    // Aimed shots: only while well on screen and above the player, so it's fair
    if (this.y < 40 || this.y > player.y - 160) return;
    const from = this.muzzle();
    if (attack.kind === 'aimed') fireAimed(bullets, from, player, speed);
    else fireFan(bullets, from, player, speed, attack.count, attack.angle);
  }

  /** Where shots come out: the turret's barrel tip, or the front of the robot. */
  private muzzle(): Point {
    if (this.turret?.visible) {
      const r = this.turret.rotation + Math.PI / 2;
      const len = this.turret.displayWidth * 0.45;
      return { x: this.x + Math.cos(r) * len, y: this.y + Math.sin(r) * len };
    }
    return { x: this.x, y: this.y + this.kind.hitRadius * 0.6 };
  }

  /** Takes damage. Returns true if this hit destroyed it. */
  hit(damage: number): boolean {
    this.armor -= damage;
    this.flash = 0.06;
    this.setTintFill(0xffffff);
    this.turret?.setTintFill(0xffffff);
    return this.armor <= 0;
  }

  private clearFlash(): void {
    this.restoreTint();
    this.turret?.clearTint();
  }

  private restoreTint(): void {
    if (this.elite) this.setTint(ELITE_TINT);
    else if (this.kind.ground && groundTint !== 0xffffff) this.setTint(groundTint);
    else this.clearTint();
  }

  remove(): void {
    this.setActive(false).setVisible(false);
    this.shadow?.setVisible(false);
    this.turret?.setVisible(false);
    this.aura?.setVisible(false);
    this.badge?.hide();
  }
}
