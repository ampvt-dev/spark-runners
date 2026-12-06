// Every rule for what a score message may be.
import { describe, expect, it } from 'vitest';
import { MAX_SCORE, dayOf, isScore, readSubmission, topCount } from '../src/rules';

describe('readSubmission', () => {
  it('takes exactly three whole numbers', () => {
    expect(readSubmission('{"adj":3,"noun":17,"score":12345}')).toEqual({ adj: 3, noun: 17, score: 12345 });
    expect(readSubmission('{"score":1,"noun":0,"adj":0}')).toEqual({ adj: 0, noun: 0, score: 1 });
    expect(readSubmission(`{"adj":23,"noun":23,"score":${MAX_SCORE}}`)).toEqual({ adj: 23, noun: 23, score: MAX_SCORE });
  });

  it('turns away anything that isn’t JSON', () => {
    expect(readSubmission('')).toBe('not-json');
    expect(readSubmission('adj=1&noun=2&score=3')).toBe('not-json');
    expect(readSubmission('{"adj":1,')).toBe('not-json');
  });

  it('turns away any extra or missing field (no names, no notes, nothing)', () => {
    expect(readSubmission('{"adj":1,"noun":2,"score":3,"name":"Sam"}')).toBe('wrong-fields');
    expect(readSubmission('{"adj":1,"noun":2,"score":3,"day":"2026-01-01"}')).toBe('wrong-fields');
    expect(readSubmission('{"adj":1,"noun":2}')).toBe('wrong-fields');
    expect(readSubmission('{"adj":1,"score":3}')).toBe('wrong-fields');
    expect(readSubmission('{}')).toBe('wrong-fields');
    expect(readSubmission('[1,2,3]')).toBe('wrong-fields');
    expect(readSubmission('"Turbo Otter"')).toBe('wrong-fields');
    expect(readSubmission('null')).toBe('wrong-fields');
    expect(readSubmission('12345')).toBe('wrong-fields');
  });

  it('turns away word numbers outside the lists', () => {
    expect(readSubmission('{"adj":24,"noun":0,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":0,"noun":24,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":-1,"noun":0,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":1.5,"noun":0,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":"1","noun":0,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":null,"noun":0,"score":5}')).toBe('bad-words');
    expect(readSubmission('{"adj":1e3,"noun":0,"score":5}')).toBe('bad-words');
  });

  it('turns away impossible scores', () => {
    expect(readSubmission('{"adj":0,"noun":0,"score":0}')).toBe('bad-score');
    expect(readSubmission('{"adj":0,"noun":0,"score":-5}')).toBe('bad-score');
    expect(readSubmission(`{"adj":0,"noun":0,"score":${MAX_SCORE + 1}}`)).toBe('bad-score');
    expect(readSubmission('{"adj":0,"noun":0,"score":12.5}')).toBe('bad-score');
    expect(readSubmission('{"adj":0,"noun":0,"score":"100"}')).toBe('bad-score');
    expect(readSubmission('{"adj":0,"noun":0,"score":1e300}')).toBe('bad-score');
  });

  it('turns away big messages before reading them', () => {
    const padded = `{"adj":1,"noun":2,"score":3${' '.repeat(300)}}`;
    expect(readSubmission(padded)).toBe('too-big');
  });
});

describe('isScore', () => {
  it('is a whole number from 1 to MAX_SCORE', () => {
    expect(isScore(1)).toBe(true);
    expect(isScore(MAX_SCORE)).toBe(true);
    expect(isScore(0)).toBe(false);
    expect(isScore(MAX_SCORE + 1)).toBe(false);
    expect(isScore(2.5)).toBe(false);
    expect(isScore(NaN)).toBe(false);
  });
});

describe('topCount', () => {
  it('is 1 to 20, and 20 when missing or odd', () => {
    expect(topCount(null)).toBe(20);
    expect(topCount('20')).toBe(20);
    expect(topCount('5')).toBe(5);
    expect(topCount('0')).toBe(1);
    expect(topCount('500')).toBe(20);
    expect(topCount('-3')).toBe(20);
    expect(topCount('ten')).toBe(20);
    expect(topCount('1e2')).toBe(20);
    expect(topCount('99999999')).toBe(20);
  });
});

describe('dayOf', () => {
  it('is the UTC date, and nothing more exact', () => {
    expect(dayOf(new Date('2026-12-06T23:59:59Z'))).toBe('2026-12-06');
    expect(dayOf(new Date('2026-01-02T00:00:00Z'))).toBe('2026-01-02');
  });
});
