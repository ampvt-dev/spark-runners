/**
 * GROUND TARGETS: scrap heaps, gun turrets and little bases that sit ON the
 * ground and scroll past with it. Things to blow up!
 *
 * The rules:
 *  - It scrolls at exactly the ground's speed (the 'parked' path in paths.ts),
 *    so it looks bolted down. In an upside-down level it scrolls up, like the ground.
 *  - Your shots, missiles, saws and Spark Bursts hit it, but only once it's
 *    on the screen. (Strong guns shoot past the top edge, and a heap blown up
 *    before you ever see it is no fun.)
 *  - Robot bullets and ships fly right over it: touching it never hurts you.
 *  - A HEAP never shoots. Blast it and it bursts into scrap (sometimes a Spark shard too).
 *  - A TURRET turns its gun to aim at you, and shoots.
 *  - A BASE is tough, shoots, and always drops a power-up.
 *
 * Each world lists its own ground targets in its enemies.ts, and a level says
 * where they sit in its `ground` list (see GroundSpot in src/data/types.ts).
 *
 * In the game, a ground target is just a robot that never moves by itself
 * (src/game/objects/Robot.ts). So everything that hurts robots hurts it too,
 * and in co-op both iPads name it the same way (g0, g1...) and share the hits.
 *
 * No Phaser in here, so the tests can check it.
 */
import type { Enemy, EnemyAttack, GroundSpot, GroundTarget, Level } from '../data/types';
import { GAME_H } from './screenLayout';

/** How far off the screen a ground target starts, so it scrolls in instead of popping up. */
export const GROUND_START_GAP = 80;

/** A heap's chance of dropping a Spark shard, as well as its scrap. */
export const HEAP_SPARK_CHANCE = 0.2;

const NO_ATTACK: EnemyAttack = { kind: 'none' };

/** Robot versions, made once per ground target and kept. */
const robotCache = new Map<GroundTarget, Enemy>();

/**
 * Turns a ground target into a robot that sits still on the ground:
 * it never moves by itself (speed 0, no wobble), and it's a ground robot,
 * so it's drawn under flying robots and ships fly right over it.
 */
export function groundRobot(t: GroundTarget): Enemy {
  const cached = robotCache.get(t);
  if (cached) return cached;
  const robot: Enemy = {
    id: t.id,
    name: t.name,
    sprite: t.sprite,
    armor: t.armor,
    scrap: t.scrap,
    speed: 0, // the 'parked' path scrolls it along with the ground
    hitRadius: t.hitRadius,
    wobble: 0,
    attack: t.kind === 'heap' ? NO_ATTACK : (t.attack ?? NO_ATTACK),
    ground: true,
  };
  if (t.gun) robot.turret = t.gun; // the gun on top turns to aim at you
  if (t.kind === 'heap') robot.drops = [{ kind: 'spark-shard', chance: HEAP_SPARK_CHANCE }];
  if (t.kind === 'base') robot.drops = [{ kind: 'power', chance: 1 }];
  robotCache.set(t, robot);
  return robot;
}

/** A ground target's co-op name: g0, g1... by its place in the level's ground list, in time order. */
export const groundRobotId = (n: number) => `g${n}`;

/** Where a ground target starts: just above the screen, or just below it if the ground scrolls up. */
export function groundStartY(scroll: 1 | -1): number {
  return scroll === 1 ? -GROUND_START_GAP : GAME_H + GROUND_START_GAP;
}

/**
 * Can this robot be hit where it is? Flying robots always can. A ground
 * target only once its middle is on the screen, so you see what you blast.
 */
export function canBeHit(robot: { y: number; kind: { ground?: boolean } }): boolean {
  return !robot.kind.ground || (robot.y > 0 && robot.y < GAME_H);
}

/** A ground target whose time has come: what it is, where it starts, and its co-op name. */
export interface GroundArrival {
  target: string;
  x: number;
  y: number;
  id: string;
}

/**
 * A level's ground targets, in time order. Every frame, the level asks
 * `due(time)` for the ones whose time has come. Starting from a checkpoint
 * skips the ones before it, just like waves.
 */
export class GroundPlan {
  private next = 0;
  private readonly spots: GroundSpot[];

  constructor(
    level: Level,
    startAt = 0,
    private scroll: 1 | -1 = 1, // -1 in an upside-down level
  ) {
    this.spots = [...(level.ground ?? [])].sort((a, b) => a.at - b.at);
    while (this.next < this.spots.length && this.spots[this.next].at < startAt) this.next++;
  }

  /** The ground targets that scroll in now (each one only once). */
  due(time: number): GroundArrival[] {
    const arrivals: GroundArrival[] = [];
    while (this.next < this.spots.length && this.spots[this.next].at <= time) {
      const spot = this.spots[this.next];
      arrivals.push({ target: spot.target, x: spot.x, y: groundStartY(this.scroll), id: groundRobotId(this.next) });
      this.next++;
    }
    return arrivals;
  }

  /** True once every ground target has scrolled in. */
  get allSent(): boolean {
    return this.next >= this.spots.length;
  }
}
