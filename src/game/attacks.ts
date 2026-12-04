/**
 * ATTACK PATTERNS: the shapes robot bullets come out in.
 * Robots and bosses both use these.
 */
import Phaser from 'phaser';
import { aimAt, type Point } from '../systems/motion';
import type { BulletPool } from './objects/Bullet';

/** One shot straight at the player. */
export function fireAimed(bullets: BulletPool, from: Point, player: Point, speed: number): void {
  const v = aimAt(from, player, speed);
  bullets.fire(from.x, from.y, v.x, v.y);
}

/** A fan of `count` shots, `angleDeg` apart, centered on the player. */
export function fireFan(bullets: BulletPool, from: Point, player: Point, speed: number, count: number, angleDeg: number): void {
  const aim = aimAt(from, player, speed);
  const center = Math.atan2(aim.y, aim.x);
  const step = Phaser.Math.DegToRad(angleDeg);
  for (let i = 0; i < count; i++) {
    const a = center + (i - (count - 1) / 2) * step;
    bullets.fire(from.x, from.y, Math.cos(a) * speed, Math.sin(a) * speed);
  }
}

/** A ring of `count` shots in every direction, starting at `turn` radians. */
export function fireRing(bullets: BulletPool, from: Point, speed: number, count: number, turn = Math.random() * Math.PI): void {
  for (let i = 0; i < count; i++) {
    const a = turn + (i / count) * Math.PI * 2;
    bullets.fire(from.x, from.y, Math.cos(a) * speed, Math.sin(a) * speed);
  }
}
