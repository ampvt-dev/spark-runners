/**
 * WORLD LEADERBOARD (the game's side): it's off until the pairs are
 * approved, only three numbers are ever sent, and only rows whose names our
 * own word lists make are ever shown.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { APPROVED_PAIRS_FINGERPRINT, CALLSIGN_PAIRS_APPROVED } from '../src/config/leaderboard';
import { listFingerprint } from '../src/systems/callsigns';
import { MAX_SCORE } from '../src/systems/endless';
import {
  TOP_COUNT,
  dayText,
  isSendableScore,
  leaderboardOn,
  rankText,
  readRank,
  readRow,
  readTopScores,
  scoreSubmission,
} from '../src/systems/leaderboard';

const row = (adj: number, noun: number, score: number, name: string, day = '2026-12-06') => ({ adj, noun, score, name, day });

describe('switching the leaderboard on', () => {
  it('is approved only for the exact word lists a grown-up read (changing a word switches it off)', () => {
    expect(APPROVED_PAIRS_FINGERPRINT).toBe(listFingerprint());
    expect(CALLSIGN_PAIRS_APPROVED).toBe(true);
    expect(readFileSync('design/callsign-pairs.md', 'utf8')).toContain(`List fingerprint: \`${APPROVED_PAIRS_FINGERPRINT}\``);
  });

  it('needs the pairs approved AND online scores on for this iPad', () => {
    expect(leaderboardOn(true, true)).toBe(true);
    expect(leaderboardOn(false, true)).toBe(false);
    expect(leaderboardOn(true, false)).toBe(false);
    expect(leaderboardOn(false, false)).toBe(false);
  });
});

describe('sending a score', () => {
  it('sends exactly three whole numbers, nothing else', () => {
    const body = scoreSubmission({ adj: 0, noun: 3 }, 1234);
    expect(body).toEqual({ adj: 0, noun: 3, score: 1234 });
    expect(Object.keys(body!).sort()).toEqual(['adj', 'noun', 'score']);
  });

  it("sends nothing for a callsign that isn't on the lists, or a strange score", () => {
    expect(scoreSubmission({ adj: 24, noun: 0 }, 100)).toBeNull();
    expect(scoreSubmission({ adj: 0, noun: -1 }, 100)).toBeNull();
    expect(scoreSubmission({ adj: 0, noun: 0 }, 0)).toBeNull();
    expect(scoreSubmission({ adj: 0, noun: 0 }, 12.5)).toBeNull();
    expect(scoreSubmission({ adj: 0, noun: 0 }, MAX_SCORE + 1)).toBeNull();
    expect(isSendableScore(MAX_SCORE)).toBe(true);
  });
});

describe('reading the top scores', () => {
  it('keeps good rows, best first', () => {
    const rows = readTopScores({ scores: [row(0, 0, 100, 'Turbo Otter'), row(23, 23, 900, 'Bold Walrus')] });
    expect(rows.map((r) => r.name)).toEqual(['Bold Walrus', 'Turbo Otter']);
  });

  it("drops any row whose name isn't exactly what our lists make from its numbers", () => {
    expect(readRow(row(0, 0, 100, 'Somebody Real'))).toBeNull();
    expect(readRow(row(0, 0, 100, 'Turbo Panda'))).toBeNull();
    expect(readRow(row(0, 0, 100, 'turbo otter'))).toBeNull();
    expect(readRow(row(40, 0, 100, 'Turbo Otter'))).toBeNull();
  });

  it('drops strange scores and dates, and ignores anything extra', () => {
    expect(readRow(row(0, 0, -5, 'Turbo Otter'))).toBeNull();
    expect(readRow(row(0, 0, MAX_SCORE + 1, 'Turbo Otter'))).toBeNull();
    expect(readRow(row(0, 0, 100, 'Turbo Otter', 'yesterday'))).toBeNull();
    const extra = readRow({ ...row(1, 1, 50, 'Sunny Panda'), message: 'hello', ip: '1.2.3.4' });
    expect(extra).toEqual({ name: 'Sunny Panda', adj: 1, noun: 1, score: 50, day: '2026-12-06' });
  });

  it('shows at most the top 20, and copes with nonsense', () => {
    const many = Array.from({ length: 50 }, (_, i) => row(0, 0, i + 1, 'Turbo Otter'));
    const rows = readTopScores({ scores: many });
    expect(rows).toHaveLength(TOP_COUNT);
    expect(rows[0].score).toBe(50);
    expect(readTopScores(null)).toEqual([]);
    expect(readTopScores({ scores: 'lots' })).toEqual([]);
    expect(readTopScores([1, 2, 3])).toEqual([]);
  });

  it('reads the place a sent score got', () => {
    expect(readRank({ ok: true, rank: 4 })).toBe(4);
    expect(readRank({ ok: true })).toBeNull();
    expect(readRank({ rank: 0 })).toBeNull();
    expect(readRank('4')).toBeNull();
  });
});

describe('friendly words', () => {
  it('says the date and the place kindly', () => {
    expect(dayText('2026-12-06')).toBe('Dec 6');
    expect(dayText('2027-01-31')).toBe('Jan 31');
    expect(rankText(1)).toContain('#1');
    expect(rankText(7)).toContain('top 20');
    expect(rankText(150)).toContain('#150');
    expect(rankText(null)).toBe('Score sent!');
  });
});
