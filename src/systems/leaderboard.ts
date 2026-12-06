/**
 * WORLD LEADERBOARD (the game's side): what we send, and how we read the answer.
 *
 * KID SAFETY FIRST:
 *  - We only ever send three numbers: which adjective, which noun (the
 *    callsign, src/systems/callsigns.ts) and the score. No names, no
 *    pilot info, nothing typed.
 *  - What comes back is checked word by word: a row is only shown if its
 *    name is exactly what our own word lists make from its two numbers.
 *  - Only solo runs can be sent (a co-op run has two pilots).
 *  - It's all off until a grown-up has approved the word pairs
 *    (CALLSIGN_PAIRS_APPROVED in src/config/leaderboard.ts), and a grown-up
 *    can switch online scores off for this iPad in the Grown-ups area.
 *
 * No Phaser and no internet here, so tests/leaderboard.test.ts can check it.
 * src/game/leaderboardClient.ts does the actual talking to the server.
 */
import { callsignName, isCallsign, type Callsign } from './callsigns';
import { MAX_SCORE } from './endless';

/** How many scores the leaderboard screen shows. */
export const TOP_COUNT = 20;

/** Exactly what's sent to the server for one score: three whole numbers, nothing else. */
export interface ScoreSubmission {
  adj: number;
  noun: number;
  score: number;
}

/** One row of the leaderboard. */
export interface LeaderRow {
  name: string; // "Turbo Otter"
  adj: number;
  noun: number;
  score: number;
  day: string; // "2026-12-06" (the day the server got it)
}

/** True when this iPad may use the leaderboard: the pairs are approved AND a grown-up hasn't switched it off. */
export function leaderboardOn(approved: boolean, onlineScores: boolean): boolean {
  return approved && onlineScores;
}

/** True for a score the server would take: a whole number from 1 up to MAX_SCORE. */
export function isSendableScore(score: number): boolean {
  return Number.isInteger(score) && score >= 1 && score <= MAX_SCORE;
}

/** The message for the server, or null if the callsign or score isn't valid (then nothing is sent). */
export function scoreSubmission(c: Callsign, score: number): ScoreSubmission | null {
  if (!isCallsign(c) || !isSendableScore(score)) return null;
  return { adj: c.adj, noun: c.noun, score };
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** One row from the server, checked. Anything odd (a name our lists don't make, a strange score) gives null. */
export function readRow(raw: unknown): LeaderRow | null {
  if (!isObject(raw)) return null;
  const c = { adj: raw.adj, noun: raw.noun };
  if (!isCallsign(c)) return null;
  if (typeof raw.score !== 'number' || !isSendableScore(raw.score)) return null;
  if (typeof raw.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.day)) return null;
  const name = callsignName(c);
  if (raw.name !== name) return null; // the server's words must match ours exactly
  return { name, adj: c.adj, noun: c.noun, score: raw.score, day: raw.day };
}

/** The top scores from the server's answer: checked rows only, best first, at most TOP_COUNT. */
export function readTopScores(body: unknown): LeaderRow[] {
  if (!isObject(body) || !Array.isArray(body.scores)) return [];
  const rows = body.scores.map(readRow).filter((r): r is LeaderRow => r !== null);
  return rows.sort((a, b) => b.score - a.score).slice(0, TOP_COUNT);
}

/** The place the server gave a sent score (1 = top of the world), or null if it didn't say. */
export function readRank(body: unknown): number | null {
  if (!isObject(body)) return null;
  const rank = body.rank;
  return typeof rank === 'number' && Number.isInteger(rank) && rank >= 1 ? rank : null;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-12-06" → "Dec 6". */
export function dayText(day: string): string {
  const [, month, date] = day.split('-').map(Number);
  return `${MONTHS[(month - 1) % 12] ?? ''} ${date}`.trim();
}

/** What to say after sending: a place in the world, or just thanks. */
export function rankText(rank: number | null): string {
  if (rank === null) return 'Score sent!';
  if (rank === 1) return "You're #1 in the world!";
  if (rank <= TOP_COUNT) return `You're #${rank} in the world! You made the top ${TOP_COUNT}!`;
  return `Score sent! You're #${rank} in the world.`;
}

/** The friendly words when the leaderboard can't be reached. */
export const OFFLINE_TEXT = "Can't reach the leaderboard right now.\nAre you online? Your best score is still saved on this iPad.";
