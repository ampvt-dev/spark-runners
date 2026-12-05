import { describe, expect, it } from 'vitest';
import { DIFFICULTY } from '../src/data/difficulty';

describe('difficulty', () => {
  it('makes Ace robots tougher, faster-shooting and more crowded than Cadet', () => {
    const { cadet, ace } = DIFFICULTY;
    expect(ace.enemyArmor).toBeGreaterThan(cadet.enemyArmor);
    expect(ace.bulletSpeed).toBeGreaterThan(cadet.bulletSpeed);
    expect(ace.enemyFireRate).toBeGreaterThan(cadet.enemyFireRate);
    expect(ace.waveDensity).toBeGreaterThan(cadet.waveDensity);
  });

  it('makes Ace harder than the plain numbers in the data files', () => {
    // Playtest: "Ace felt easy" when Ace used the data files' numbers as they are
    const { ace } = DIFFICULTY;
    expect(ace.enemyArmor).toBeGreaterThan(1);
    expect(ace.enemyFireRate).toBeGreaterThan(1);
  });

  it('keeps Cadet gentle', () => {
    const { cadet } = DIFFICULTY;
    expect(cadet.enemyArmor).toBeLessThanOrEqual(1);
    expect(cadet.bulletSpeed).toBeLessThanOrEqual(1);
    expect(cadet.enemyFireRate).toBeLessThanOrEqual(1);
  });
});
