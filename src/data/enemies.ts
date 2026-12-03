/**
 * ROBOTS: Emperor Null's army. Every enemy is a robot.
 * M1 has one. M2 adds the rest of the Rustfall gang.
 */
import type { Enemy } from './types';

export const ENEMIES: Enemy[] = [
  {
    id: 'rustfall-drone',
    name: 'Null Drone',
    sprite: 'enemy-rustfall-drone',
    armor: 3,
    scrap: 5,
    speed: 150,
    hitRadius: 26,
    wobble: 40,
    attack: { kind: 'aimed', every: [1.6, 2.8], bulletSpeed: 300 },
  },
];
