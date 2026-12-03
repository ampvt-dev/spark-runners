import { describe, expect, it } from 'vitest';
import { aimAt, circlesOverlap, dragTarget, shotVelocity, stepToward } from '../src/systems/motion';

const BOUNDS = { minX: 0, maxX: 100, minY: 0, maxY: 100 };

describe('dragTarget (relative drag)', () => {
  it('moves the target by the finger movement times sensitivity', () => {
    expect(dragTarget({ x: 50, y: 50 }, 10, -4, 1.5, BOUNDS)).toEqual({ x: 65, y: 44 });
  });

  it('keeps the target inside the play area', () => {
    expect(dragTarget({ x: 95, y: 5 }, 50, -50, 1, BOUNDS)).toEqual({ x: 100, y: 0 });
  });

  it('comes straight off a wall when you drag back (no dead zone)', () => {
    const atWall = dragTarget({ x: 95, y: 50 }, 200, 0, 1, BOUNDS); // pushed far past the wall
    expect(dragTarget(atWall, -10, 0, 1, BOUNDS).x).toBe(90);
  });
});

describe('stepToward', () => {
  it('arrives exactly when close enough', () => {
    expect(stepToward({ x: 0, y: 0 }, { x: 3, y: 4 }, 100, 0.1)).toEqual({ x: 3, y: 4 });
  });

  it('never moves faster than the top speed', () => {
    const next = stepToward({ x: 0, y: 0 }, { x: 300, y: 400 }, 100, 0.1); // max 10 units this frame
    expect(Math.hypot(next.x, next.y)).toBeCloseTo(10);
    expect(next.x / next.y).toBeCloseTo(0.75); // still heading the right way
  });
});

describe('circlesOverlap', () => {
  it('detects touching circles', () => {
    expect(circlesOverlap(0, 0, 5, 9, 0, 4)).toBe(true);
    expect(circlesOverlap(0, 0, 5, 10, 0, 4)).toBe(false);
  });
});

describe('shot directions', () => {
  it('0 degrees flies straight up the screen', () => {
    const v = shotVelocity(0, 100);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(-100);
  });

  it('aims at a target at the given speed', () => {
    const v = aimAt({ x: 0, y: 0 }, { x: 0, y: 50 }, 300);
    expect(v).toEqual({ x: 0, y: 300 });
  });
});
