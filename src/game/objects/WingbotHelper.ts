/**
 * A WINGBOT flying next to your ship.
 *
 * It follows the ship with a little delay (so it looks like it's flying,
 * not glued on) and shoots by itself. It has its own battery, so it never
 * uses the Power Core's energy.
 *
 * The newer Wingbots each have their own little function at the bottom:
 *  - Saw Bot: spins, and bites robots that touch it (the level checks, see blade()),
 *  - Mini Boom: a slow-start missile now and then (fireMiniBoom),
 *  - Wishbone Jr: a little V of two shots (fireVee).
 */
import Phaser from 'phaser';
import type { WingBehavior, Wingbot } from '../../data/types';
import { addArt } from '../art';
import { shotVelocity, type Point } from '../../systems/motion';
import { BiteTimer, type Blade } from '../../systems/saw';
import { robotAhead } from '../../systems/missiles';
import type { BulletPool } from './Bullet';

const OFFSET_X = 62; // how far out to the side
const OFFSET_Y = 18; // a little behind the ship
const FOLLOW = 12; // how snappily it keeps up
/** A Saw Bot flies a bit further out and AHEAD of the ship, so it meets robots first. */
const SAW_OFFSET = { x: 70, y: -14 };
/** How fast a Saw Bot spins, degrees per second. */
const SAW_SPIN = 900;
/** Mini Boom missiles and Wishbone Jr shots look like the big guns' shots, only smaller. */
const MINI_SHOT_SCALE = 0.7;
/** A Mini Boom fires only when a robot is up ahead, no more than this far to the side. */
const MINI_BOOM_AIM = 110;

type Behavior<K extends WingBehavior['kind']> = Extract<WingBehavior, { kind: K }>;

export class WingbotHelper {
  readonly sprite: Phaser.GameObjects.Image;
  ammo: number;
  private cooldown: number;
  private bob = Math.random() * 6;
  private bites: BiteTimer | null = null; // Saw Bots only
  private reloadIn = 0; // Rocket Pods: seconds until the next new rocket

  constructor(
    scene: Phaser.Scene,
    readonly data: Wingbot,
    private side: -1 | 1,
    start: Point,
  ) {
    this.sprite = addArt(scene, start.x + side * OFFSET_X, start.y + OFFSET_Y, data.sprite).setDepth(30);
    this.ammo = data.behavior.kind === 'launcher' ? data.behavior.ammo : Infinity;
    this.cooldown = 0.3 + (side === 1 ? 0.12 : 0); // so left and right don't fire at the exact same moment
    if (data.behavior.kind === 'saw') this.bites = new BiteTimer(data.behavior.biteRate);
  }

  /** Where it wants to be next to the ship. */
  private spot(ship: Point): Point {
    const saw = this.data.behavior.kind === 'saw';
    return {
      x: ship.x + this.side * (saw ? SAW_OFFSET.x : OFFSET_X),
      y: ship.y + (saw ? SAW_OFFSET.y : OFFSET_Y),
    };
  }

  /** `targets` are the robots on screen (rockets need something to aim at). */
  update(dt: number, ship: Point, shots: BulletPool, rockets: BulletPool, targets: Point[]): void {
    this.bob += dt;
    const spot = this.spot(ship);
    const want = { x: spot.x, y: spot.y + Math.sin(this.bob * 3) * 4 };
    const k = Math.min(1, dt * FOLLOW);
    this.sprite.x += (want.x - this.sprite.x) * k;
    this.sprite.y += (want.y - this.sprite.y) * k;

    const b = this.data.behavior;
    if (b.kind === 'launcher') this.buildRockets(b, dt);
    if (b.kind === 'saw') {
      this.spinSaw(dt);
      return;
    }
    this.cooldown -= dt;
    if (this.cooldown > 0) return;
    if (b.kind === 'boom') {
      this.fireMiniBoom(b, rockets, targets);
      return;
    }
    if (b.kind === 'vee') {
      this.fireVee(b, shots);
      return;
    }
    if (b.kind === 'drone') {
      this.cooldown = 1 / b.fireRate;
      shots.fire(this.sprite.x, this.sprite.y - 20, 0, -b.shotSpeed, { damage: b.damage });
    } else if (this.ammo > 0 && targets.some((t) => t.y > 0 && t.y < ship.y)) {
      this.cooldown = b.fireEvery;
      this.ammo--;
      rockets.fire(this.sprite.x, this.sprite.y - 16, this.side * 120, -b.shotSpeed, { damage: b.damage, homing: b.turn });
    } else {
      this.cooldown = 0.2; // nothing to shoot at yet: check again soon
    }
  }

  /** A Rocket Pod slowly builds new rockets, up to what it can hold. */
  private buildRockets(b: Behavior<'launcher'>, dt: number): void {
    if (!b.reload || this.ammo >= b.ammo) {
      this.reloadIn = b.reload ?? 0;
      return;
    }
    this.reloadIn -= dt;
    if (this.reloadIn <= 0) {
      this.ammo++;
      this.reloadIn = b.reload;
    }
  }

  hide(): void {
    this.sprite.setVisible(false);
  }

  /** Back next to the ship (after a co-op reboot). */
  show(ship: Point): void {
    const spot = this.spot(ship);
    this.sprite.setPosition(spot.x, spot.y).setVisible(true);
  }

  // --- Saw Bot ------------------------------------------------------------------

  /** The whole Saw Bot spins (its picture is one still blade), and its bite timer counts down. */
  private spinSaw(dt: number): void {
    this.sprite.setAngle(this.sprite.angle + SAW_SPIN * this.side * dt);
    this.bites?.tick(dt);
  }

  /** A Saw Bot's blade, for the level scene to check what it's touching (null for other Wingbots). */
  blade(): Blade | null {
    const b = this.data.behavior;
    const bites = this.bites;
    if (b.kind !== 'saw' || !bites || !this.sprite.visible) return null;
    return {
      x: this.sprite.x,
      y: this.sprite.y,
      radius: b.radius,
      damage: b.damage,
      eatsShots: false,
      tryBite: () => {
        if (!bites.ready) return false;
        bites.bite(); // its own battery: no Power Core energy needed
        return true;
      },
    };
  }

  // --- Mini Boom ----------------------------------------------------------------

  /** A slow-start missile straight ahead, but only when there's a robot up ahead to hit. */
  private fireMiniBoom(b: Behavior<'boom'>, rockets: BulletPool, targets: Point[]): void {
    if (!robotAhead(this.sprite, targets, MINI_BOOM_AIM)) {
      this.cooldown = 0.2; // nothing to shoot at yet: check again soon
      return;
    }
    this.cooldown = b.fireEvery;
    rockets.fire(this.sprite.x, this.sprite.y - 18, 0, -b.shotSpeed, {
      damage: b.damage,
      texture: 'shot-player-missile',
      missile: b.missile,
      scale: MINI_SHOT_SCALE,
    });
  }

  // --- Wishbone Jr ----------------------------------------------------------------

  /** Two shots, angled out to each side: a little V. */
  private fireVee(b: Behavior<'vee'>, shots: BulletPool): void {
    this.cooldown = 1 / b.fireRate;
    for (const side of [-1, 1]) {
      const v = shotVelocity(side * b.angle, b.shotSpeed);
      shots.fire(this.sprite.x + side * 4, this.sprite.y - 18, v.x, v.y, {
        damage: b.damage,
        texture: 'shot-player-chevron',
        scale: MINI_SHOT_SCALE,
      });
    }
  }
}
