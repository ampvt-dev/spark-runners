import { describe, expect, it } from 'vitest';
import {
  HitBatch,
  PendingHits,
  bothDown,
  clockWarp,
  closestShip,
  flyerRobotId,
  hostTimeNow,
  reconcileBoss,
  summonRobotId,
  waveRobotId,
  worldDifficulty,
} from '../src/systems/coop';

describe('co-op', () => {
  it('uses the gentler difficulty for the robots', () => {
    expect(worldDifficulty('ace', 'ace')).toBe('ace');
    expect(worldDifficulty('ace', 'cadet')).toBe('cadet');
    expect(worldDifficulty('cadet', 'ace')).toBe('cadet');
  });

  it('names robots by where they came from, so both iPads agree', () => {
    expect(waveRobotId(3, 1, 2)).toBe('w3.1.2');
    expect(flyerRobotId(7)).toBe('f7');
    expect(summonRobotId(2, 0)).toBe('s2.0');
    expect(new Set([waveRobotId(1, 0, 0), flyerRobotId(1), summonRobotId(1, 0)]).size).toBe(3);
  });

  it('nudges the guest clock gently toward the host', () => {
    expect(clockWarp(0)).toBe(1);
    expect(clockWarp(0.01)).toBe(1); // too small to bother
    expect(clockWarp(0.2)).toBeGreaterThan(1);
    expect(clockWarp(-0.2)).toBeLessThan(1);
    expect(clockWarp(10)).toBe(1.25); // never more than a quarter faster
    expect(clockWarp(-10)).toBe(0.8); // or a fifth slower
  });

  it("works out the host's clock from a message", () => {
    expect(hostTimeNow(10, 100, 0)).toBeCloseTo(10.05);
    expect(hostTimeNow(10, 100, 0.5)).toBeCloseTo(10.55);
  });

  it('lets the boss catch up with the host, but never go backwards', () => {
    expect(reconcileBoss({ phase: 0, armor: 50 }, { phase: 1, armor: 200 })).toEqual({ phase: 1, armor: 200 });
    expect(reconcileBoss({ phase: 1, armor: 50 }, { phase: 1, armor: 40 })).toEqual({ phase: 1, armor: 40 });
    expect(reconcileBoss({ phase: 1, armor: 40 }, { phase: 1, armor: 50 })).toBeNull();
    expect(reconcileBoss({ phase: 2, armor: 90 }, { phase: 1, armor: 10 })).toBeNull();
  });

  it('adds up hits per robot before sending', () => {
    const batch = new HitBatch();
    expect(batch.empty).toBe(true);
    batch.add('w1.0.0', 2);
    batch.add('w1.0.0', 3);
    batch.add('f2', 1);
    batch.boss += 4;
    expect(batch.empty).toBe(false);
    const out = batch.take();
    expect(out.hits).toEqual([
      ['w1.0.0', 5],
      ['f2', 1],
    ]);
    expect(out.boss).toBe(4);
    expect(batch.empty).toBe(true);
  });

  it('keeps hits for robots that have not shown up yet, for a little while', () => {
    const pending = new PendingHits(2);
    pending.add('w5.0.0', 3, 10);
    pending.add('w5.0.0', 2, 10.5);
    expect(pending.take('w5.0.0')).toBe(5);
    expect(pending.take('w5.0.0')).toBe(0);
    pending.add('f1', 1, 10);
    pending.expire(13);
    expect(pending.size).toBe(0);
  });

  it('only sends everyone back when both ships are down', () => {
    expect(bothDown(false, true)).toBe(false);
    expect(bothDown(true, false)).toBe(false);
    expect(bothDown(false, false)).toBe(true);
  });

  it('aims robots at the closest ship still flying', () => {
    const a = { x: 100, y: 900 };
    const b = { x: 600, y: 900 };
    expect(closestShip({ x: 120, y: 100 }, [a, b])).toBe(a);
    expect(closestShip({ x: 700, y: 100 }, [a, b])).toBe(b);
    expect(closestShip({ x: 120, y: 100 }, [null, b])).toBe(b);
    expect(closestShip({ x: 120, y: 100 }, [null, null])).toBeNull();
  });
});
