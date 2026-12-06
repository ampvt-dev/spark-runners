/**
 * RULES: what the leaderboard accepts, checked very strictly.
 *
 * A score message must be exactly this, and nothing else:
 *
 *   { "adj": 3, "noun": 17, "score": 12345 }
 *
 *  - adj and noun: whole numbers that point at a word in each list (words.ts)
 *  - score: a whole number from 1 up to MAX_SCORE
 *  - no other fields at all (no names, no notes, nothing)
 *  - small (a real one is about 40 letters long)
 *
 * Anything else is turned away. No Cloudflare code here, so the tests can
 * check every rule.
 */
import { isWordPair } from './words';

/** The highest score the game can make (the same as MAX_SCORE in the game's src/systems/endless.ts). */
export const MAX_SCORE = 999_999;

/** The most rows anyone can ask for at once (the game asks for 20). */
export const MAX_TOP = 20;

/** The biggest score message we read, in bytes. A real one is about 40. */
export const MAX_BODY_BYTES = 200;

/** A checked score: three whole numbers. */
export interface Submission {
  adj: number;
  noun: number;
  score: number;
}

/** What went wrong with a message, for the reply. (The words are for grown-ups testing; the game just sees "not ok".) */
export type Problem = 'too-big' | 'not-json' | 'wrong-fields' | 'bad-words' | 'bad-score';

const FIELDS = ['adj', 'noun', 'score'];

/** Reads a score message. Answers the checked score, or what was wrong with it. */
export function readSubmission(text: string): Submission | Problem {
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return 'too-big';
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return 'not-json';
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return 'wrong-fields';
  const keys = Object.keys(raw).sort();
  if (keys.length !== FIELDS.length || !FIELDS.every((f) => keys.includes(f))) return 'wrong-fields';
  const { adj, noun, score } = raw as Record<string, unknown>;
  if (!isWordPair(adj, noun)) return 'bad-words';
  if (!isScore(score)) return 'bad-score';
  return { adj: adj as number, noun: noun as number, score };
}

/** True for a score we keep: a whole number from 1 up to MAX_SCORE. */
export function isScore(score: unknown): score is number {
  return typeof score === 'number' && Number.isInteger(score) && score >= 1 && score <= MAX_SCORE;
}

/** How many rows to send back for ?top=N: 1 to MAX_TOP, and MAX_TOP if it's missing or odd. */
export function topCount(param: string | null): number {
  if (param === null || !/^\d{1,3}$/.test(param)) return MAX_TOP;
  const n = Number(param);
  return Math.min(MAX_TOP, Math.max(1, n));
}

/** Today's date in UTC, like "2026-12-06" (the only date we keep). */
export function dayOf(now: Date): string {
  return now.toISOString().slice(0, 10);
}
