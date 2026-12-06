/**
 * SMOKE TEST: checks a running leaderboard from start to finish.
 *
 *   1. Start it:                   npm run dev
 *   2. In another terminal, run:   node scripts/smoke.mjs
 *
 * To check the deployed leaderboard instead, pass its address:
 *   node scripts/smoke.mjs https://spark-runners-leaderboard.<your-subdomain>.workers.dev
 *
 * It reads the top scores, sends one score as the game would, and checks that
 * names, extra fields, odd numbers and other websites are all turned away.
 * Prints ✔ or ✘ for each check.
 *
 * NOTE: against the deployed server this sends ONE real score, as "Turbo Otter"
 * (score 1, the lowest there is). README.md says how to delete it.
 */
const BASE = (process.argv[2] ?? 'http://127.0.0.1:8788').replace(/\/+$/, '');
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)/.test(BASE);
// The deployed server only answers the published game; wrangler dev (with ALLOW_LOCAL) also answers this computer.
const GAME = LOCAL ? 'http://localhost:5173' : 'https://ampvt-dev.github.io';

let failures = 0;
function check(ok, what) {
  console.log(`${ok ? '✔' : '✘'} ${what}`);
  if (!ok) failures++;
}

async function post(body, origin = GAME, type = 'application/json') {
  const headers = { 'Content-Type': type };
  if (origin) headers.Origin = origin;
  return fetch(`${BASE}/scores`, { method: 'POST', headers, body });
}

console.log(`Checking ${BASE} (as ${GAME})\n`);

const home = await fetch(`${BASE}/`);
check(home.ok && (await home.text()).includes('running'), 'it says it is running');

const top = await fetch(`${BASE}/scores?top=20`, { headers: { Origin: GAME } });
const topBody = await top.json();
check(top.ok && Array.isArray(topBody.scores), 'GET /scores answers a list');
check(top.headers.get('access-control-allow-origin') === GAME, 'the game may read it (CORS)');
check(topBody.scores.every((s) => Object.keys(s).sort().join() === 'adj,day,name,noun,score'), 'every row is just name, adj, noun, score, day');

const sent = await post(JSON.stringify({ adj: 0, noun: 0, score: 1 }));
const sentBody = await sent.json();
check(sent.ok && sentBody.ok === true && Number.isInteger(sentBody.rank), `a score is taken (place #${sentBody.rank})`);

const after = await (await fetch(`${BASE}/scores?top=20`, { headers: { Origin: GAME } })).json();
check(after.scores.length === 0 || after.scores.every((s) => typeof s.name === 'string' && /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(s.name)), 'names are two words from the lists');

check((await post(JSON.stringify({ adj: 0, noun: 0, score: 5, name: 'Sam' }))).status === 400, 'a name field is turned away');
check((await post(JSON.stringify({ adj: 99, noun: 0, score: 5 }))).status === 400, 'a word number outside the list is turned away');
check((await post(JSON.stringify({ adj: 0, noun: 0, score: 5_000_000 }))).status === 400, 'a too-big score is turned away');

const evil = await post(JSON.stringify({ adj: 0, noun: 0, score: 5 }), 'https://evil.example');
check(evil.status === 403 && !evil.headers.get('access-control-allow-origin'), 'another website is turned away');
check((await post(JSON.stringify({ adj: 0, noun: 0, score: 5 }), null)).status === 403, 'a score from no website is turned away');

// The rate limit: 5 scores a minute from one address. (That already used up some.)
let limited = false;
for (let i = 0; i < 8 && !limited; i++) limited = (await post(JSON.stringify({ adj: 0, noun: 0, score: 1 }))).status === 429;
check(limited, 'sending too many scores in a minute is slowed down (429)');

console.log(failures === 0 ? '\nAll good!' : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
