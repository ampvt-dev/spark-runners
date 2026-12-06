// The whole server, with a pretend database and pretend rate limits.
import { beforeEach, describe, expect, it } from 'vitest';
import { handle, type Deps } from '../src/handler';
import type { Submission } from '../src/rules';
import type { ScoreRow, ScoreStore } from '../src/store';

const GAME = 'https://ampvt-dev.github.io';
const BASE = 'https://spark-runners-leaderboard.example.workers.dev';

/** A pretend database that keeps one best score per callsign, like the real one. */
class FakeStore implements ScoreStore {
  rows: ScoreRow[] = [];

  async add(s: Submission, day: string): Promise<number> {
    const mine = this.rows.find((r) => r.adj === s.adj && r.noun === s.noun);
    if (!mine) this.rows.push({ ...s, day });
    else if (s.score > mine.score) Object.assign(mine, { score: s.score, day });
    return this.rows.filter((r) => r.score > s.score).length + 1;
  }

  async top(count: number): Promise<ScoreRow[]> {
    return [...this.rows].sort((a, b) => b.score - a.score).slice(0, count);
  }
}

/** A pretend rate limit: `limit` requests per address, then no. */
function fakeLimit(limit: number): Deps['sendLimit'] & { seen: string[] } {
  const counts = new Map<string, number>();
  const seen: string[] = [];
  const fn = async (key: string) => {
    seen.push(key);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    return (counts.get(key) ?? 0) <= limit;
  };
  return Object.assign(fn, { seen });
}

let store: FakeStore;
let deps: Deps;

beforeEach(() => {
  store = new FakeStore();
  deps = { store, sendLimit: fakeLimit(5), readLimit: fakeLimit(30), allowLocal: false, now: () => new Date('2026-12-06T12:00:00Z') };
});

function send(body: string, opts: { origin?: string | null; ip?: string; type?: string } = {}): Promise<Response> {
  const headers: Record<string, string> = { 'Content-Type': opts.type ?? 'application/json', 'CF-Connecting-IP': opts.ip ?? '203.0.113.7' };
  const origin = opts.origin === undefined ? GAME : opts.origin;
  if (origin) headers.Origin = origin;
  return handle(new Request(`${BASE}/scores`, { method: 'POST', headers, body }), deps);
}

function top(query = '?top=20', origin: string | null = GAME): Promise<Response> {
  const headers: Record<string, string> = { 'CF-Connecting-IP': '203.0.113.7' };
  if (origin) headers.Origin = origin;
  return handle(new Request(`${BASE}/scores${query}`, { headers }), deps);
}

describe('sending a score', () => {
  it('keeps it and answers its place in the world', async () => {
    const res = await send('{"adj":0,"noun":0,"score":500}');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, rank: 1 });
    expect(store.rows).toEqual([{ adj: 0, noun: 0, score: 500, day: '2026-12-06' }]);
    const second = await send('{"adj":1,"noun":2,"score":300}', { ip: '198.51.100.1' });
    expect(await second.json()).toEqual({ ok: true, rank: 2 });
  });

  it('keeps only adj, noun, score and the day', async () => {
    await send('{"adj":5,"noun":6,"score":77}');
    expect(Object.keys(store.rows[0]).sort()).toEqual(['adj', 'day', 'noun', 'score']);
  });

  it('keeps one best score per callsign', async () => {
    await send('{"adj":2,"noun":3,"score":900}');
    await send('{"adj":2,"noun":3,"score":100}');
    await send('{"adj":2,"noun":3,"score":950}');
    expect(store.rows).toEqual([{ adj: 2, noun: 3, score: 950, day: '2026-12-06' }]);
  });

  it('turns away a name, an extra field, or numbers out of range', async () => {
    for (const body of [
      '{"adj":0,"noun":0,"score":5,"name":"Sam"}',
      '{"name":"Turbo Otter","score":5}',
      '{"adj":24,"noun":0,"score":5}',
      '{"adj":0,"noun":0,"score":1000000}',
      '{"adj":0,"noun":0,"score":0}',
      'not json',
    ]) {
      const res = await send(body, { ip: `10.0.0.${body.length}` });
      expect(res.status).toBe(400);
    }
    expect(store.rows).toEqual([]);
  });

  it('only takes JSON', async () => {
    const res = await send('{"adj":0,"noun":0,"score":5}', { type: 'text/plain' });
    expect(res.status).toBe(415);
    expect(store.rows).toEqual([]);
  });

  it('turns away other websites and requests from no website', async () => {
    const evil = await send('{"adj":0,"noun":0,"score":5}', { origin: 'https://evil.example' });
    expect(evil.status).toBe(403);
    expect(evil.headers.get('Access-Control-Allow-Origin')).toBeNull();
    const none = await send('{"adj":0,"noun":0,"score":5}', { origin: null });
    expect(none.status).toBe(403);
    const local = await send('{"adj":0,"noun":0,"score":5}', { origin: 'http://localhost:5173' });
    expect(local.status).toBe(403);
    expect(store.rows).toEqual([]);
  });

  it('lets in this computer only when ALLOW_LOCAL is on', async () => {
    deps.allowLocal = true;
    const res = await send('{"adj":0,"noun":0,"score":5}', { origin: 'http://127.0.0.1:5195' });
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('http://127.0.0.1:5195');
  });

  it('rate-limits each internet address, and never keeps the address', async () => {
    for (let i = 0; i < 5; i++) expect((await send(`{"adj":0,"noun":0,"score":${i + 1}}`)).status).toBe(200);
    const sixth = await send('{"adj":0,"noun":0,"score":99}');
    expect(sixth.status).toBe(429);
    expect(store.rows[0]?.score).toBe(5);
    // Someone else is fine
    expect((await send('{"adj":1,"noun":1,"score":7}', { ip: '198.51.100.9' })).status).toBe(200);
    // The address was only used as the rate-limit key, never stored
    expect(JSON.stringify(store.rows)).not.toContain('203.0.113.7');
    expect((deps.sendLimit as ReturnType<typeof fakeLimit>).seen).toContain('203.0.113.7');
  });
});

describe('reading the top scores', () => {
  it('sends names built from our own lists, best first', async () => {
    await send('{"adj":0,"noun":0,"score":100}', { ip: '1.1.1.1' });
    await send('{"adj":1,"noun":2,"score":300}', { ip: '1.1.1.2' });
    await send('{"adj":23,"noun":23,"score":200}', { ip: '1.1.1.3' });
    const res = await top();
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(GAME);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    const body = (await res.json()) as { scores: { name: string; score: number }[] };
    expect(body.scores.map((s) => [s.name, s.score])).toEqual([
      ['Sunny Falcon', 300],
      ['Bold Walrus', 200],
      ['Turbo Otter', 100],
    ]);
    expect(Object.keys(body.scores[0]).sort()).toEqual(['adj', 'day', 'name', 'noun', 'score']);
  });

  it('sends at most 20', async () => {
    for (let i = 0; i < 25; i++) await store.add({ adj: i % 24, noun: Math.floor(i / 24), score: i + 1 }, '2026-12-06');
    const body = (await (await top('?top=500')).json()) as { scores: unknown[] };
    expect(body.scores).toHaveLength(20);
    const five = (await (await top('?top=5')).json()) as { scores: unknown[] };
    expect(five.scores).toHaveLength(5);
  });

  it('gives no CORS answer to other websites', async () => {
    const res = await top('?top=20', 'https://evil.example');
    expect(res.status).toBe(403);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });

  it('is rate-limited too', async () => {
    deps.readLimit = fakeLimit(2);
    expect((await top()).status).toBe(200);
    expect((await top()).status).toBe(200);
    expect((await top()).status).toBe(429);
  });
});

describe('everything else', () => {
  it('answers the browser’s "may I?" for the game only', async () => {
    const ok = await handle(new Request(`${BASE}/scores`, { method: 'OPTIONS', headers: { Origin: GAME } }), deps);
    expect(ok.status).toBe(204);
    expect(ok.headers.get('Access-Control-Allow-Methods')).toContain('POST');
    const evil = await handle(new Request(`${BASE}/scores`, { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), deps);
    expect(evil.status).toBe(403);
  });

  it('says it is running, and nothing else lives here', async () => {
    expect(await (await handle(new Request(`${BASE}/`), deps)).text()).toContain('running');
    expect((await handle(new Request(`${BASE}/admin`), deps)).status).toBe(404);
    expect((await handle(new Request(`${BASE}/scores`, { method: 'DELETE', headers: { Origin: GAME } }), deps)).status).toBe(405);
  });
});
