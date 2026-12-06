/**
 * STAR LEVELS (src/systems/stars.ts): replay a beaten level at Star 1–3,
 * a little harder each star, for a little more scrap.
 */
import { describe, expect, it } from 'vitest';
import { DIFFICULTY } from '../src/data/difficulty';
import { newProfile } from '../src/systems/save';
import {
  MAX_STARS,
  PER_STAR,
  clampStars,
  clearStars,
  newStarBonus,
  repairStars,
  starLine,
  starMult,
  starsCleared,
  starsToPlay,
  topStarOpen,
  withStars,
} from '../src/systems/stars';
import { difficultyFor } from '../src/systems/supernova';

const words = (line: string) => line.split(/\s+/).filter(Boolean).length;

/** A pilot's campaign progress with some levels beaten. */
function progressWith(done: string[]) {
  const p = newProfile(1, 'Bolt', 'hero-1', 'ace');
  p.campaign.levelsDone = [...done];
  return p.campaign;
}

describe('star levels: what opens when', () => {
  it('has no Star levels until the level is beaten', () => {
    const progress = progressWith([]);
    expect(topStarOpen(progress, 'rustfall-1')).toBe(0);
    expect(starsToPlay(progress, 'rustfall-1', 3)).toBe(0);
  });

  it('opens Star 1 after a normal clear, then each star after the one before', () => {
    const progress = progressWith(['rustfall-1']);
    expect(topStarOpen(progress, 'rustfall-1')).toBe(1);
    clearStars(progress, 'rustfall-1', 1);
    expect(topStarOpen(progress, 'rustfall-1')).toBe(2);
    clearStars(progress, 'rustfall-1', 2);
    expect(topStarOpen(progress, 'rustfall-1')).toBe(3);
    clearStars(progress, 'rustfall-1', 3);
    expect(topStarOpen(progress, 'rustfall-1')).toBe(MAX_STARS); // 3 is the top
    expect(starsCleared(progress, 'rustfall-1')).toBe(3);
  });

  it('never plays a star that is still locked', () => {
    const progress = progressWith(['rustfall-1']);
    expect(starsToPlay(progress, 'rustfall-1', 3)).toBe(1);
    expect(starsToPlay(progress, 'rustfall-1', 1)).toBe(1);
    expect(starsToPlay(progress, 'rustfall-1', 0)).toBe(0);
    expect(starsToPlay(progress, 'rustfall-1')).toBe(0); // nothing picked: a normal go
    expect(starsToPlay(progress, 'rustfall-1', -2)).toBe(0);
    expect(starsToPlay(progress, 'rustfall-1', Number.NaN)).toBe(0);
  });

  it('says "first time" only once for each star, and never goes down', () => {
    const progress = progressWith(['rustfall-1']);
    expect(clearStars(progress, 'rustfall-1', 1)).toBe(true);
    expect(clearStars(progress, 'rustfall-1', 1)).toBe(false); // again: no bonus
    expect(clearStars(progress, 'rustfall-1', 0)).toBe(false); // a normal go changes nothing
    expect(starsCleared(progress, 'rustfall-1')).toBe(1);
    expect(clearStars(progress, 'rustfall-1', 2)).toBe(true);
    expect(clearStars(progress, 'rustfall-1', 1)).toBe(false); // an easier star doesn't lower it
    expect(starsCleared(progress, 'rustfall-1')).toBe(2);
  });

  it('keeps the campaign and Supernova stars apart', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    p.campaign.levelsDone = ['rustfall-1'];
    p.supernova.levelsDone = ['rustfall-1'];
    clearStars(p.campaign, 'rustfall-1', 1);
    expect(starsCleared(p.campaign, 'rustfall-1')).toBe(1);
    expect(starsCleared(p.supernova, 'rustfall-1')).toBe(0);
    expect(topStarOpen(p.supernova, 'rustfall-1')).toBe(1);
  });

  it('copes with a progress record from before Star levels (no stars at all)', () => {
    const progress = progressWith(['rustfall-1']);
    delete progress.stars;
    expect(starsCleared(progress, 'rustfall-1')).toBe(0);
    expect(clearStars(progress, 'rustfall-1', 1)).toBe(true);
    expect(progress.stars).toEqual({ 'rustfall-1': 1 });
  });

  it('keeps star counts whole and between 0 and 3', () => {
    expect([clampStars(-1), clampStars(0), clampStars(2.7), clampStars(3), clampStars(9), clampStars(Number.NaN)]).toEqual([0, 0, 2, 3, 3, 0]);
  });
});

describe('star levels: a bit harder, a bit more scrap', () => {
  it('changes nothing at 0 stars', () => {
    const ace = DIFFICULTY.ace;
    expect(withStars(ace, 0)).toBe(ace);
  });

  it('adds about 20% armor, 10% fire rate, 10% flyers and 25% scrap per star', () => {
    const base = DIFFICULTY.cadet;
    const one = withStars(base, 1);
    expect(one.enemyArmor).toBeCloseTo(base.enemyArmor * 1.2);
    expect(one.enemyFireRate).toBeCloseTo(base.enemyFireRate * 1.1);
    expect(one.waveDensity).toBeCloseTo(base.waveDensity * 1.1);
    expect(one.scrapMult).toBeCloseTo(base.scrapMult * 1.25);
    const three = withStars(base, 3);
    expect(three.enemyArmor).toBeCloseTo(base.enemyArmor * 1.6);
    expect(three.scrapMult).toBeCloseTo(base.scrapMult * 1.75);
  });

  it("leaves the pilot's own numbers alone (prices, magnet, shield, what you keep)", () => {
    const base = DIFFICULTY.ace;
    const three = withStars(base, 3);
    for (const key of ['priceMult', 'keepOnFail', 'magnet', 'bonusShield', 'bulletSpeed', 'startPowerCore'] as const) {
      expect(three[key], key).toBe(base[key]);
    }
  });

  it('stacks on top of Supernova', () => {
    const sn = difficultyFor('ace', true);
    expect(withStars(sn, 2).enemyArmor).toBeCloseTo(sn.enemyArmor * 1.4);
    expect(withStars(sn, 2).scrapMult).toBeCloseTo(sn.scrapMult * 1.5);
  });

  it('keeps each step small: Star 3 is under twice as tough, and always pays more than it toughens', () => {
    expect(starMult(PER_STAR.robotArmor, 3)).toBeLessThan(2);
    for (let n = 1; n <= MAX_STARS; n++) expect(starMult(PER_STAR.scrap, n)).toBeGreaterThan(starMult(PER_STAR.robotArmor, n));
    // A Star 3 Cadet's robots end up about as tough as a normal Ace's
    expect(withStars(DIFFICULTY.cadet, 3).enemyArmor / DIFFICULTY.ace.enemyArmor).toBeCloseTo(1, 1);
  });

  it('pays a one-time bonus of 100 scrap for each star', () => {
    expect([0, 1, 2, 3].map(newStarBonus)).toEqual([0, 100, 200, 300]);
  });

  it('says so on the results screen in 12 words or fewer', () => {
    for (const first of [true, false]) {
      const line = starLine(3, 1250, first);
      expect(words(line), line).toBeLessThanOrEqual(12);
      expect(line).toContain('Star 3');
      expect(line).toContain('+1250');
    }
  });
});

describe('star levels: tidying a save', () => {
  it('keeps only known, beaten levels, with whole stars from 1 to 3', () => {
    const progress = progressWith(['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4']);
    progress.stars = {
      'rustfall-1': 2,
      'rustfall-2': 7, // too many: 3
      'rustfall-3': 0, // 0 isn't stored
      'rustfall-4': 1.5 as number, // whole stars only: 1
      'frostline-1': 2, // not beaten
      'no-such-level': 3, // a level the game doesn't know
    };
    repairStars(progress);
    expect(progress.stars).toEqual({ 'rustfall-1': 2, 'rustfall-2': 3, 'rustfall-4': 1 });
  });

  it('turns junk into no stars', () => {
    const progress = progressWith(['rustfall-1', 'rustfall-2']);
    progress.stars = { 'rustfall-1': 'lots', 'rustfall-2': -4 } as unknown as Record<string, number>;
    repairStars(progress);
    expect(progress.stars).toEqual({});
    delete progress.stars;
    repairStars(progress);
    expect(progress.stars).toEqual({});
  });
});
