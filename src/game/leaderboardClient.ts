/**
 * LEADERBOARD CLIENT: talks to the world leaderboard server over the internet.
 *
 *   sendScore(callsign, score) → the place in the world, or 'offline'
 *   topScores()                → the top 20, or 'offline'
 *
 * Every check (what's sent, what's shown) is in src/systems/leaderboard.ts.
 * If the server is slow or the iPad is offline, it gives up after a few
 * seconds and says 'offline', so the game never hangs waiting.
 */
import { LEADERBOARD_URL, leaderboardReady } from '../config/leaderboard';
import type { Callsign } from '../systems/callsigns';
import { leaderboardOn, readRank, readTopScores, scoreSubmission, TOP_COUNT, type LeaderRow } from '../systems/leaderboard';
import { getSave } from './session';

/** Give up after this long. */
const TIMEOUT_MS = 6000;

/** True when the leaderboard may be used on this iPad right now. */
export function leaderboardEnabled(): boolean {
  return leaderboardOn(leaderboardReady(), getSave().settings.onlineScores);
}

/** A fetch that gives up after TIMEOUT_MS. Returns the parsed JSON, or 'offline' for any trouble. */
async function call(path: string, init: RequestInit = {}): Promise<unknown | 'offline'> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${LEADERBOARD_URL}${path}`, { ...init, signal: stop.signal });
    if (!res.ok) return 'offline';
    return (await res.json()) as unknown;
  } catch {
    return 'offline';
  } finally {
    clearTimeout(timer);
  }
}

/** Sends one solo score. Answers its place in the world (null if the server didn't say), or 'offline'. */
export async function sendScore(c: Callsign, score: number): Promise<number | null | 'offline'> {
  if (!leaderboardEnabled()) return 'offline';
  const body = scoreSubmission(c, score);
  if (!body) return 'offline';
  const reply = await call('/scores', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return reply === 'offline' ? 'offline' : readRank(reply);
}

/** The world's top scores, checked word by word. */
export async function topScores(): Promise<LeaderRow[] | 'offline'> {
  if (!leaderboardEnabled()) return 'offline';
  const reply = await call(`/scores?top=${TOP_COUNT}`);
  return reply === 'offline' ? 'offline' : readTopScores(reply);
}
