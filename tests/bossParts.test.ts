/**
 * BOSS PARTS: the rules for pieces bolted onto a boss (src/systems/bossParts.ts).
 * Weak points guard the core until they're shot off, the armor is shared out
 * so a fight lasts as long as before, and parts crack as they get weak.
 */
import { describe, expect, it } from 'vitest';
import type { BossPart } from '../src/data/types';
import { MAX_PARTS_SHARE, coreGuarded, crackStage, partKey, partReachable, phaseLeft, splitArmor } from '../src/systems/bossParts';

/** A test part: a weak point unless it says otherwise. */
const part = (id: string, share: number, extra: Partial<BossPart> = {}): BossPart => ({
  id,
  sprite: 'bosspart-test',
  x: 0,
  y: 120,
  hitRadius: 40,
  share,
  weakPoint: true,
  ...extra,
});

describe('sharing out the armor', () => {
  it('gives the parts their shares and the core the rest, adding up to the same total', () => {
    const split = splitArmor(160, [part('a', 0.15), part('b', 0.15)]);
    expect(split.parts).toEqual([24, 24]);
    expect(split.core).toBe(112);
    expect(split.core + split.parts[0] + split.parts[1]).toBe(160); // the fight is exactly as long
  });

  it('keeps everything whole and at least 1', () => {
    const split = splitArmor(5, [part('a', 0.01), part('b', 0.01)]);
    expect(split.parts).toEqual([1, 1]);
    expect(split.core).toBe(3);
    for (const n of [...split.parts, split.core]) expect(Number.isInteger(n)).toBe(true);
  });

  it('gives all of it to the core when there are no parts', () => {
    expect(splitArmor(200, [])).toEqual({ core: 200, parts: [] });
  });

  it('leaves the core a good chunk even at the biggest allowed share', () => {
    const split = splitArmor(100, [part('a', MAX_PARTS_SHARE / 2), part('b', MAX_PARTS_SHARE / 2)]);
    expect(split.core).toBeGreaterThanOrEqual(40);
  });
});

describe('weak points first', () => {
  const parts = [part('left', 0.15), part('right', 0.15), part('hat', 0.1, { weakPoint: false })];

  it('guards the core while any weak point still has armor', () => {
    expect(coreGuarded(parts, [10, 10, 5])).toBe(true);
    expect(coreGuarded(parts, [0, 10, 5])).toBe(true);
  });

  it('opens the core once every weak point is gone (other parts do not count)', () => {
    expect(coreGuarded(parts, [0, 0, 5])).toBe(false);
    expect(coreGuarded(parts, [-3, 0, 5])).toBe(false);
  });

  it('never guards a boss with no weak points', () => {
    expect(coreGuarded([], [])).toBe(false);
    expect(coreGuarded([part('plate', 0.2, { weakPoint: false })], [20])).toBe(false);
  });
});

describe('the health bar', () => {
  it('counts the parts, so shooting a part moves the bar', () => {
    expect(phaseLeft(112, [24, 24], 160)).toBe(1);
    expect(phaseLeft(112, [0, 24], 160)).toBeCloseTo(136 / 160);
    expect(phaseLeft(0, [0, 0], 160)).toBe(0);
  });

  it('never goes below 0 or above 1', () => {
    expect(phaseLeft(-5, [-2, 0], 100)).toBe(0);
    expect(phaseLeft(200, [10], 100)).toBe(1);
    expect(phaseLeft(10, [], 0)).toBe(0);
  });
});

describe('cracks', () => {
  it('is fine, then cracked at half, then badly cracked near the end', () => {
    expect(crackStage(24, 24)).toBe(0);
    expect(crackStage(13, 24)).toBe(0);
    expect(crackStage(12, 24)).toBe(1);
    expect(crackStage(7, 24)).toBe(1);
    expect(crackStage(6, 24)).toBe(2);
    expect(crackStage(0, 24)).toBe(2);
  });
});

describe('reaching a part', () => {
  it('needs the part to stick out below the core, where shots can reach it', () => {
    // A boss with a core 150 wide (radius). Shots fly up and stop at the first thing they touch.
    expect(partReachable(part('front', 0.1, { x: 0, y: 150, hitRadius: 40 }), 150)).toBe(true);
    expect(partReachable(part('hidden', 0.1, { x: 0, y: 60, hitRadius: 40 }), 150)).toBe(false);
    // Out at the side the core is shorter, so a part can sit higher up
    expect(partReachable(part('shoulder', 0.1, { x: -120, y: 100, hitRadius: 38 }), 150)).toBe(true);
  });
});

describe("parts' co-op names", () => {
  it('includes the phase, so a hit for one phase can never land in another', () => {
    expect(partKey(0, 'plate-left')).toBe('0:plate-left');
    expect(partKey(3, 'megaphone')).toBe('3:megaphone');
    expect(partKey(0, 'x')).not.toBe(partKey(1, 'x'));
  });
});
