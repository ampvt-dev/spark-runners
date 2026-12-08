/**
 * CLOSE CALLS (src/systems/closeCalls.ts): a bullet that whooshes past the
 * ship's heart without touching it pays. A bullet that hits never does.
 */
import { describe, expect, it } from 'vitest';
import {
  CHEER_EVERY,
  CLOSE_CALL_GAP,
  CLOSE_CALL_SCRAP,
  SPARK_PER_CLOSE_CALL,
  cheerFor,
  closeCallScrap,
  closeCallStep,
  nearness,
} from '../src/systems/closeCalls';
import { readFileSync } from 'node:fs';

const TOUCH = 18; // a 14 heart and a 4 bullet

/** Flies a bullet past at these distances, one per frame. Returns the close calls it made. */
function flyBy(distances: number[]): number {
  let close = false;
  let calls = 0;
  for (const d of distances) {
    if (nearness(d, TOUCH) === 'touching') return calls; // a hit: the level removes the bullet
    const step = closeCallStep(close, d, TOUCH);
    close = step.close;
    if (step.closeCall) calls++;
  }
  return calls;
}

describe('close calls', () => {
  it('knows touching, close and far', () => {
    expect(nearness(TOUCH, TOUCH)).toBe('touching');
    expect(nearness(TOUCH + 1, TOUCH)).toBe('close');
    expect(nearness(TOUCH + CLOSE_CALL_GAP, TOUCH)).toBe('close');
    expect(nearness(TOUCH + CLOSE_CALL_GAP + 1, TOUCH)).toBe('far');
  });

  it('counts once the bullet has flown clear, and only once', () => {
    expect(flyBy([200, 120, 40, 25, 30, 60, 200])).toBe(1);
    expect(flyBy([200, 40, 200, 40, 200])).toBe(2); // two separate passes (a bullet that loops back)
  });

  it('never counts a bullet that came close and then hit', () => {
    expect(flyBy([200, 40, 25, 10, 200])).toBe(0);
  });

  it('never counts a bullet that stayed far away', () => {
    expect(flyBy([300, 200, 100, 60, 100, 300])).toBe(0);
  });

  it("doesn't finish while the bullet is still close", () => {
    expect(closeCallStep(true, TOUCH + 5, TOUCH)).toEqual({ close: true, closeCall: false });
    expect(closeCallStep(false, 500, TOUCH)).toEqual({ close: false, closeCall: false });
  });

  it('pays a little scrap and a little Spark each', () => {
    expect(closeCallScrap(40)).toBe(40 * CLOSE_CALL_SCRAP);
    expect(closeCallScrap(-3)).toBe(0);
    expect(SPARK_PER_CLOSE_CALL).toBeGreaterThan(0);
    expect(SPARK_PER_CLOSE_CALL * 50).toBeLessThanOrEqual(1); // it takes a lot of weaving to fill the meter
  });

  it('cheers every 10th close call', () => {
    expect(CHEER_EVERY).toBe(10);
    expect([0, 1, 9, 10, 11, 20].map(cheerFor)).toEqual([false, false, false, true, false, true]);
  });

  it("explains it in the droid's 12 words or fewer", () => {
    // (DroidTips needs Phaser, so read its lines from the file)
    const file = readFileSync('src/ui/DroidTips.ts', 'utf8');
    for (const id of ['heart', 'closeCall', 'starLevels']) {
      const line = file.match(new RegExp(`\\n  ${id}: '([^']+)'`))?.[1];
      expect(line, id).toBeDefined();
      expect(line!.split(/\s+/).length, id).toBeLessThanOrEqual(12);
    }
  });
});
