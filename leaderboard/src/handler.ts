/**
 * HANDLER: answers each request to the leaderboard.
 *
 *   GET  /scores?top=20   → { "scores": [ { "name": "Turbo Otter", "adj": 0, "noun": 0, "score": 12345, "day": "2026-12-06" }, ... ] }
 *   POST /scores          → send { "adj": 0, "noun": 0, "score": 12345 }, get { "ok": true, "rank": 4 }
 *   GET  /                → "running", handy for checking a deploy
 *
 * Every name is built here from our own word lists (words.ts), never sent in.
 *
 * Kept tidy by:
 *  - strict checks on every score (rules.ts),
 *  - only the game's own website may send or read (origins.ts),
 *  - a rate limit per internet address: a few scores a minute. Cloudflare
 *    counts these for us and forgets them within a minute; we never store
 *    anyone's address.
 *
 * The store and rate limits are passed in, so the tests can use pretend ones.
 */
import { corsHeaders, isAllowedOrigin } from './origins';
import { dayOf, readSubmission, topCount } from './rules';
import type { ScoreStore } from './store';
import { nameOf } from './words';

/** A rate limit: answers false when this address has asked too often lately. */
export type Limiter = (key: string) => Promise<boolean>;

export interface Deps {
  store: ScoreStore;
  sendLimit: Limiter; // POST /scores
  readLimit: Limiter; // GET /scores
  allowLocal: boolean; // let in the game running on this computer (wrangler dev only)
  now: () => Date;
}

export async function handle(request: Request, deps: Deps): Promise<Response> {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  const cors = corsHeaders(origin, deps.allowLocal);

  // Another website's page: a polite no (and no CORS headers, so its browser can't read anything)
  if (origin && !isAllowedOrigin(origin, deps.allowLocal)) return text('This site may not use the leaderboard.', 403, {});

  // The browser asking "may I?" before a POST
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

  if (url.pathname === '/' && request.method === 'GET') return text('Spark Runners leaderboard is running.', 200, cors);

  if (url.pathname === '/scores') {
    // Cloudflare tells us the sender's address. We only use it to count requests, right now; it's never stored.
    const who = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    if (request.method === 'GET') {
      if (!(await deps.readLimit(who))) return json({ error: 'slow-down' }, 429, cors);
      const rows = await deps.store.top(topCount(url.searchParams.get('top')));
      const scores = rows.map((r) => ({ name: nameOf(r.adj, r.noun), adj: r.adj, noun: r.noun, score: r.score, day: r.day }));
      return json({ scores }, 200, cors);
    }
    if (request.method === 'POST') {
      // Scores only come from the game's own web page
      if (!origin) return json({ error: 'no-origin' }, 403, cors);
      if (!(await deps.sendLimit(who))) return json({ error: 'slow-down' }, 429, cors);
      if (!(request.headers.get('Content-Type') ?? '').startsWith('application/json')) return json({ error: 'not-json' }, 415, cors);
      const declared = Number(request.headers.get('Content-Length') ?? '0');
      if (declared > 1000) return json({ error: 'too-big' }, 413, cors);
      const body = await request.text();
      const sub = readSubmission(body);
      if (typeof sub === 'string') return json({ error: sub }, 400, cors);
      const rank = await deps.store.add(sub, dayOf(deps.now()));
      return json({ ok: true, rank }, 200, cors);
    }
    return json({ error: 'method' }, 405, cors);
  }

  return text('Not found.', 404, cors);
}

function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function text(body: string, status: number, cors: Record<string, string>): Response {
  return new Response(body, { status, headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8' } });
}
