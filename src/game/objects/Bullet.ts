/**
 * BULLETS and the BULLET POOL
 *
 * Shooters fire lots of bullets. Making and deleting thousands of objects
 * would make the game stutter, so we keep a "pool": bullets that leave the
 * screen are switched off and reused for the next shot.
 *
 * Some bullets are special:
 *  - pierce: goes through several robots before it stops (Bolt Driver)
 *  - homing: steers toward the nearest robot (Rocket Pod rockets)
 *  - missile: creeps out slowly, then rockets off, and goes boom when it
 *    hits (Boom Tube). The level scene does the boom.
 *
 * DRAW ORDER: every bullet is drawn at its pool's depth. Player shots (15)
 * fly over all the scenery, the ground targets and the robots, and they wear
 * a soft glow and a thin dark outline so they show up on any ground
 * (src/game/shotGlow.ts).
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../../config/display';
import type { MissileStats } from '../../data/types';
import { artScale, tex } from '../art';
import { glowShot, wantsGlow, type GlowShot } from '../shotGlow';
import { missileSpeed } from '../../systems/missiles';
import type { Point } from '../../systems/motion';

export interface ShotOptions {
  damage?: number;
  texture?: string; // a different picture than the pool's usual one
  pierce?: number; // robots it can go through (1 = stops at the first)
  homing?: number; // how fast it turns toward robots, radians per second (0 = flies straight)
  /** A missile: it starts slow and speeds up to (vx, vy), see src/systems/missiles.ts. */
  missile?: MissileStats;
  scale?: number; // drawn this much bigger or smaller than usual (1 = normal size)
}

export class Bullet extends Phaser.GameObjects.Image {
  vx = 0;
  vy = 0;
  radius = 4;
  damage = 1;
  pierce = 1;
  homing = 0;
  /** Robots this bullet already went through, so it can't hit the same one twice. */
  hits: object[] = [];
  /** Missiles only: how it flies and how big its boom is (null for ordinary bullets). */
  missile: MissileStats | null = null;
  topSpeed = 0; // a missile's full speed, once its rocket kicks in
  age = 0; // seconds since it was fired
  /** Robot bullets: it's passing close to the ship's heart (a close call, once it flies clear; src/systems/closeCalls.ts). */
  close = false;

  /** Moves the bullet. Switches it off once it leaves the screen. */
  step(dt: number): void {
    this.age += dt;
    if (this.missile) this.missileThrust();
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    const margin = 40;
    if (this.y < -margin || this.y > GAME_H + margin || this.x < -margin || this.x > GAME_W + margin) {
      this.kill();
    }
  }

  /** Turns a homing bullet a little toward `target`, keeping its speed. */
  steer(target: Point, dt: number): void {
    const speed = Math.hypot(this.vx, this.vy);
    const now = Math.atan2(this.vy, this.vx);
    const want = Math.atan2(target.y - this.y, target.x - this.x);
    const turn = Phaser.Math.Angle.Wrap(want - now);
    const step = Phaser.Math.Clamp(turn, -this.homing * dt, this.homing * dt);
    this.vx = Math.cos(now + step) * speed;
    this.vy = Math.sin(now + step) * speed;
    this.setRotation(Math.atan2(this.vx, -this.vy));
  }

  /** A missile keeps its direction but changes speed: slow out of the tube, then WHOOSH. */
  private missileThrust(): void {
    const speed = missileSpeed(this.age, this.topSpeed, this.missile!);
    const now = Math.hypot(this.vx, this.vy) || 1;
    this.vx = (this.vx / now) * speed;
    this.vy = (this.vy / now) * speed;
  }

  kill(): void {
    this.setActive(false).setVisible(false);
  }
}

export class BulletPool {
  readonly group: Phaser.GameObjects.Group;
  /** Each shot picture's texture and scale, worked out once (player shots get their glowing copy). */
  private looks = new Map<string, GlowShot>();

  constructor(
    private scene: Phaser.Scene,
    private textureKey: string,
    private radius: number,
    maxSize: number,
    private depth: number,
  ) {
    this.group = scene.add.group({ classType: Bullet, maxSize, runChildUpdate: false });
  }

  /** The texture and scale a shot picture is drawn with. */
  private lookOf(key: string): GlowShot {
    let look = this.looks.get(key);
    if (!look) {
      look = wantsGlow(key) ? glowShot(this.scene, key) : { key: tex(this.scene, key), scale: artScale(this.scene, key) };
      this.looks.set(key, look);
    }
    return look;
  }

  /** Fires one bullet. Returns null if every bullet is already in use. */
  fire(x: number, y: number, vx: number, vy: number, opts: ShotOptions = {}): Bullet | null {
    const look = this.lookOf(opts.texture ?? this.textureKey);
    const b = this.group.get(x, y, look.key) as Bullet | null;
    if (!b) return null;
    b.setTexture(look.key).setActive(true).setVisible(true).setScale(look.scale * (opts.scale ?? 1));
    b.setDepth(this.depth); // (a group's setDepth only reaches bullets that already exist, so each one is set here)
    b.setPosition(x, y);
    b.vx = vx;
    b.vy = vy;
    b.damage = opts.damage ?? 1;
    b.pierce = opts.pierce ?? 1;
    b.homing = opts.homing ?? 0;
    b.hits.length = 0;
    b.age = 0;
    b.close = false;
    b.missile = opts.missile ?? null;
    b.topSpeed = Math.hypot(vx, vy);
    if (b.missile) {
      // A missile starts by creeping out of its tube
      const k = b.missile.launchSpeed / (b.topSpeed || 1);
      b.vx *= k;
      b.vy *= k;
    }
    b.radius = this.radius;
    // Point long bullets the way they're flying (0 rad = up the screen)
    b.setRotation(Math.atan2(vx, -vy));
    return b;
  }

  /** Every bullet that's currently flying. */
  live(): Bullet[] {
    return this.group.getMatching('active', true) as Bullet[];
  }

  step(dt: number): void {
    for (const b of this.live()) b.step(dt);
  }

  /** Steers every homing bullet toward the nearest target. */
  steer(targets: Point[], dt: number): void {
    if (targets.length === 0) return;
    for (const b of this.live()) {
      if (b.homing <= 0) continue;
      let best = targets[0];
      let bestDist = Infinity;
      for (const t of targets) {
        const d = (t.x - b.x) ** 2 + (t.y - b.y) ** 2;
        if (d < bestDist && t.y < b.y + 60) {
          best = t;
          bestDist = d;
        }
      }
      if (bestDist < Infinity) b.steer(best, dt);
    }
  }

  clear(): void {
    for (const b of this.live()) b.kill();
  }
}
