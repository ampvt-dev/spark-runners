/**
 * STAR LEVELS (src/systems/stars.ts): replay a beaten level at Star 1–3:
 * robots 2, 3 or 5 times as strong, for more scrap.
 */
import { describe, expect, it } from 'vitest';
import { DIFFICULTY } from '../src/data/difficulty';
import { newProfile } from '../src/systems/save';
import {
  MAX_STARS,
  PER_STAR,
  STAR_SCRAP,
  STAR_STRENGTH,
  clampStars,
  clearStars,
  newStarBonus,
  repairStars,
  starLine,
  starMult,
  starScrap,
  starStrength,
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

describe('star levels: much stronger robots, more scrap', () => {
  it('changes nothing at 0 stars', () => {
    const ace = DIFFICULTY.ace;
    expect(withStars(ace, 0)).toBe(ace);
  });

  it('makes robots 2, 3 and 5 times as strong, as the playtest asked', () => {
    expect(STAR_STRENGTH).toEqual([1, 2, 3, 5]);
    expect([0, 1, 2, 3].map(starStrength)).toEqual([1, 2, 3, 5]);
  });

  it('multiplies armor AND hit damage by the strength, plus 10% fire rate and flyers a star', () => {
    const base = DIFFICULTY.cadet;
    const one = withStars(base, 1);
    expect(one.enemyArmor).toBeCloseTo(base.enemyArmor * 2);
    expect(one.punch).toBeCloseTo(base.punch * 2);
    expect(one.enemyFireRate).toBeCloseTo(base.enemyFireRate * 1.1);
    expect(one.waveDensity).toBeCloseTo(base.waveDensity * 1.1);
    expect(one.scrapMult).toBeCloseTo(base.scrapMult * 1.5);
    const three = withStars(base, 3);
    expect(three.enemyArmor).toBeCloseTo(base.enemyArmor * 5);
    expect(three.punch).toBeCloseTo(base.punch * 5);
    expect(three.enemyFireRate).toBeCloseTo(base.enemyFireRate * starMult(PER_STAR.fireRate, 3));
    expect(three.scrapMult).toBeCloseTo(base.scrapMult * 3);
  });

  it("leaves the pilot's own numbers alone (prices, magnet, shield, what you keep, bullet speed)", () => {
    const base = DIFFICULTY.ace;
    const three = withStars(base, 3);
    for (const key of ['priceMult', 'keepOnFail', 'magnet', 'bonusShield', 'bulletSpeed', 'robotSpeed', 'startPowerCore'] as const) {
      expect(three[key], key).toBe(base[key]);
    }
  });

  it('stacks on top of Supernova', () => {
    const sn = difficultyFor('ace', true);
    expect(withStars(sn, 2).enemyArmor).toBeCloseTo(sn.enemyArmor * 3);
    expect(withStars(sn, 2).scrapMult).toBeCloseTo(sn.scrapMult * 2);
  });

  it('pays more scrap at every star, and each star is a real step up from the last', () => {
    expect(STAR_SCRAP).toEqual([1, 1.5, 2, 3]);
    for (let n = 1; n <= MAX_STARS; n++) {
      expect(starStrength(n), `strength ${n}`).toBeGreaterThan(starStrength(n - 1));
      expect(starScrap(n), `scrap ${n}`).toBeGreaterThan(starScrap(n - 1));
    }
  });

  it('pays a one-time bonus of 100 scrap times the strength: 200, 300, 500', () => {
    expect([0, 1, 2, 3].map(newStarBonus)).toEqual([0, 200, 300, 500]);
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
