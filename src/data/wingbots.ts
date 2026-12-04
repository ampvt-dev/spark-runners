/**
 * WINGBOTS: little helper bots that fly next to your ship.
 * You have a left and a right wing slot, and each takes any Wingbot.
 * They run on their own batteries, so they never use the Power Core.
 */
import type { Wingbot } from './types';

export const WINGBOTS: Wingbot[] = [
  {
    id: 'wing.buzz-drone',
    slot: 'wing',
    name: 'Buzz Drone',
    blurb: 'A tiny friend that never stops shooting.',
    icon: 'wing-buzz-drone',
    sprite: 'wing-buzz-drone',
    price: 350,
    unlock: { kind: 'start' },
    behavior: { kind: 'drone', fireRate: 4, damage: 1, shotSpeed: 1000 },
  },
  {
    id: 'wing.rocket-pod',
    slot: 'wing',
    name: 'Rocket Pod',
    blurb: '10 homing rockets every level. Fwoosh!',
    icon: 'wing-rocket-pod',
    sprite: 'wing-rocket-pod',
    price: 700,
    unlock: { kind: 'level', level: 'rustfall-2' },
    behavior: { kind: 'launcher', ammo: 10, fireEvery: 1.1, damage: 5, shotSpeed: 560, turn: 4 },
  },
];
