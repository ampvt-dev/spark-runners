/**
 * SHOT PATTERNS: helpers that build a volley of shots for the weapon lists
 * (src/data/noseCannons.ts and friends). Plain math, tested in tests/weapons.test.ts.
 *
 * A shot is { angle, speed, offsetX }: angle 0 flies straight up the screen,
 * and offsetX is how far to the side of the gun it starts.
 */
import type { Shot } from '../data/types';

/** Where the two arms of a V start: this far each side of the middle of the nose. */
const V_START = 6;
/** The gap between the parallel shots that make an arm thick. */
const V_THICK_GAP = 9;

/** One arm of a V: how far it angles out (degrees), and how many side-by-side shots make it. */
export type Arm = [angle: number, thick: number];

/**
 * A V of shots, like a wishbone. Each arm fires out to BOTH sides, at +angle
 * and -angle, so the shots make a V that opens up the screen.
 * Nothing flies straight up the middle: the gap between the arms is the
 * whole point, so aiming an arm at a robot is the skill.
 *
 *   vShots(1150, [10, 1])            → 2 shots, at -10° and +10°
 *   vShots(1150, [12, 2], [24, 1])   → a thick inner V (2 shots each side) and a thin outer V
 */
export function vShots(speed: number, ...arms: Arm[]): Shot[] {
  const shots: Shot[] = [];
  for (const [angle, thick] of arms) {
    for (const side of [-1, 1]) {
      for (let k = 0; k < thick; k++) {
        // The extra shots of a thick arm sit further out, flying side by side with the first
        shots.push({ angle: side * angle, speed, offsetX: side * (V_START + k * V_THICK_GAP) });
      }
    }
  }
  return shots;
}

/**
 * Straight columns of shots, side by side, `gap` apart, all flying straight
 * ahead (the Nail Gun). They never angle out, however many there are.
 *
 *   columns(1500, 1, 0)    → one shot up the middle
 *   columns(1500, 3, 12)   → three shots at -12, 0 and +12
 */
export function columns(speed: number, count: number, gap: number): Shot[] {
  const shots: Shot[] = [];
  for (let i = 0; i < count; i++) {
    shots.push({ angle: 0, speed, offsetX: (i - (count - 1) / 2) * gap });
  }
  return shots;
}
