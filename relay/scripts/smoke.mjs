/**
 * SMOKE TEST: checks a running relay from start to finish, like four real players.
 *
 *   1. Start the relay:            npx wrangler dev
 *   2. In another terminal, run:   node scripts/smoke.mjs
 *
 * To check a deployed relay instead, pass its address:
 *   node scripts/smoke.mjs https://spark-runners-relay.<your-subdomain>.workers.dev
 *
 * It makes a room, connects a host and three guests, sends messages from one
 * to all the others, and checks the relay's rules: a fifth player is turned
 * away, old games are told to update, unknown codes, big and spammy messages,
 * and coming back after a dropped connection. Prints ✔ or ✘ for each check.
 */
import WebSocket from 'ws';

const BASE = (process.argv[2] ?? 'http://127.0.0.1:8787').replace(/\/+$/, '');
const WS_BASE = BASE.replace(/^http/, 'ws');
const WAIT_MS = 5000;
const KEEPALIVE_PING = '{"type":"_sys","event":"ping"}';
const KEEPALIVE_PONG = '{"type":"_sys","event":"pong"}';
/** The game version these pretend players say they are (PROTOCOL_VERSION in the game). */
const VERSION = 3;

let failures = 0;
function check(ok, what) {
  console.log(`${ok ? '✔' : '✘'} ${what}`);
  if (!ok) failures++;
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Connects to a room and keeps every message it receives in `inbox`. `version` null = an old game that sends none. */
function connect(code, ticket = null, version = VERSION) {
  const params = new URLSearchParams();
  if (version !== null) params.set('v', String(version));
  if (ticket) params.set('ticket', ticket);
  const query = params.toString();
  const url = `${WS_BASE}/rooms/${code}${query ? `?${query}` : ''}`;
  const ws = new WebSocket(url);
  const player = { ws, inbox: [], waiters: [] };
  player.closed = new Promise((resolve) => {
    ws.on('close', (code, reason) => resolve({ code, reason: reason.toString() }));
    ws.on('unexpected-response', (_req, res) => resolve({ code: `HTTP ${res.statusCode}`, reason: '' }));
    ws.on('error', () => {});
  });
  ws.on('message', (data) => {
    player.inbox.push(data.toString());
    for (const w of player.waiters.splice(0)) w();
  });
  return player;
}

/** Waits for (and removes) the first message that passes the test. */
async function next(player, test = () => true, waitMs = WAIT_MS) {
  const deadline = Date.now() + waitMs;
  for (;;) {
    const i = player.inbox.findIndex(test);
    if (i >= 0) return player.inbox.splice(i, 1)[0];
    const left = deadline - Date.now();
    if (left <= 0) return null;
    await Promise.race([new Promise((resolve) => player.waiters.push(resolve)), sleep(left)]);
  }
}
const sysEvent = (event) => (text) => text.startsWith('{"type":"_sys"') && JSON.parse(text).event === event;
const parse = (text) => (text ? JSON.parse(text) : null);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * The relay closes a socket on purpose with a close code (4001, 4002, 4004...),
 * sending a "bye" message with the same code first. The bye arrives at once;
 * the close itself can take ~10 seconds to finish locally. So we check the bye
 * now and collect the close codes to check together at the end.
 */
const closeChecks = [];
async function saidBye(player, code, what) {
  const bye = parse(await next(player, sysEvent('bye')));
  check(bye?.code === code, `${what} (bye ${code})`);
  closeChecks.push({ player, code, what });
}
async function checkCloseCodes() {
  const results = await Promise.all(
    closeChecks.map(({ player }) => Promise.race([player.closed, sleep(20_000).then(() => ({ code: 'timeout' }))])),
  );
  closeChecks.forEach(({ code, what }, i) => check(results[i].code === code, `${what}: socket closed with ${code} (got ${results[i].code})`));
}
const send = (player, text) => player.ws.send(text);
/** A made-up code that (almost certainly) nobody has reserved. */
const randomCode = () => Array.from({ length: 4 }, () => 'BCDFGHJKMNPQRSTVWXZ23456789'[Math.floor(Math.random() * 27)]).join('');

async function makeRoom(origin) {
  const res = await fetch(`${BASE}/rooms`, { method: 'POST', headers: origin ? { Origin: origin } : {} });
  return { res, body: res.ok ? await res.json() : null };
}

async function main() {
  console.log(`Smoke testing ${BASE}\n`);

  // --- The front door ---
  const home = await fetch(`${BASE}/`).catch(() => null);
  if (!home) {
    console.log(`✘ Could not reach ${BASE}. Is "npx wrangler dev" running?`);
    process.exit(1);
  }
  check(home.ok, 'GET / answers');
  const { res, body } = await makeRoom('http://localhost:5173');
  check(res.status === 201 && /^[BCDFGHJKMNPQRSTVWXZ2-9]{4}$/.test(body?.code ?? ''), `POST /rooms makes a room (${body?.code})`);
  check(res.headers.get('access-control-allow-origin') === 'http://localhost:5173', 'the game’s own site gets CORS headers');
  check((await makeRoom('https://evil.example')).res.status === 403, 'other websites are turned away');
  const preflight = await fetch(`${BASE}/rooms`, { method: 'OPTIONS', headers: { Origin: 'https://ampvt-dev.github.io' } });
  check(preflight.status === 204, 'the browser’s "may I?" check is answered');
  const code = body.code;

  // --- An old game can't even be the host ---
  await saidBye(connect(code, null, null), 4002, 'a game that sends no version is told to update');
  await saidBye(connect(code, null, 2), 4002, 'a version-2 game is told to update');

  // --- The host and three guests ---
  const host = connect(code);
  const hostHi = parse(await next(host, sysEvent('welcome')));
  check(hostHi?.role === 'host' && hostHi.seat === 0 && same(hostHi.peers, []) && typeof hostHi.ticket === 'string', 'first player is welcomed as host, in seat 0, alone');
  const guests = [];
  for (let seat = 1; seat <= 3; seat++) {
    const guest = connect(code);
    const hi = parse(await next(guest, sysEvent('welcome')));
    const before = Array.from({ length: seat }, (_, i) => i);
    check(hi?.role === 'guest' && hi.seat === seat && same(hi.peers, before), `guest ${seat} is welcomed in seat ${seat}, seeing seats ${before.join(', ')}`);
    const heard = await Promise.all([host, ...guests].map((p) => next(p, sysEvent('player-joined'))));
    check(heard.every((t) => parse(t)?.seat === seat), `everyone already here hears that seat ${seat} joined`);
    guest.hi = hi;
    guests.push(guest);
  }
  const [g1, g2, g3] = guests;

  // --- A message from anyone goes to everyone else, unchanged ---
  const fromHost = '{"type":"hello","_from":0,"n":1}';
  send(host, fromHost);
  const atGuests = await Promise.all(guests.map((g) => next(g)));
  check(atGuests.every((t) => t === fromHost), 'host → all three guests, unchanged');
  const fromG2 = '{"type":"hello","_from":2,"list":[1,2,3]}';
  send(g2, fromG2);
  const atOthers = await Promise.all([host, g1, g3].map((p) => next(p)));
  check(atOthers.every((t) => t === fromG2), 'guest 2 → host and the other two guests, unchanged');
  check((await next(g2, () => true, 300)) === null, 'a player never gets their own message back');

  // --- Keep-alive is answered by the relay, not passed on ---
  send(host, KEEPALIVE_PING);
  check((await next(host, (t) => t === KEEPALIVE_PONG)) !== null, 'keep-alive ping gets a pong');

  // --- Rules about what gets passed on ---
  send(host, JSON.stringify({ type: 'big', pad: 'x'.repeat(9000) }));
  send(host, '{"type":"_sys","event":"player-left","seat":1}');
  send(host, '{"type":"marker","n":1}');
  check((await next(g1)) === '{"type":"marker","n":1}', 'too-big messages, fake relay messages and pings are not passed on');
  for (const g of [g2, g3]) await next(g, (t) => t.includes('"marker"'));

  await sleep(1100); // let the rate limiter refill
  for (let i = 0; i < 200; i++) send(host, `{"type":"spam","i":${i}}`);
  await sleep(700);
  const spam = g1.inbox.splice(0).filter((t) => t.includes('"spam"')).length;
  check(spam >= 50 && spam <= 120, `a flood of 200 messages is cut to about 60 a second (${spam} got through)`);
  for (const g of [g2, g3]) g.inbox.length = 0;
  await sleep(1100);

  // --- Full rooms, versions and unknown codes ---
  await saidBye(connect(code), 4001, 'a fifth player is refused: room full');
  await saidBye(connect(code, null, 4), 4003, 'a newer game than the host’s is told the host should update');
  await saidBye(connect(code, null, 2), 4002, 'an older game than the host’s is told to update');
  await saidBye(connect(randomCode()), 4004, 'an unknown code is refused: no such room');
  check((await connect('OOPS').closed).code === 'HTTP 404', 'a code with impossible letters is refused before connecting (HTTP 404)');

  // --- Dropping out and coming back ---
  g2.ws.terminate(); // like Wi-Fi dropping: no goodbye
  const dropped = await Promise.all([host, g1, g3].map((p) => next(p, sysEvent('player-left'))));
  check(dropped.every((t) => parse(t)?.seat === 2), 'everyone hears that seat 2 dropped');
  await saidBye(connect(code), 4001, 'a stranger can’t take the dropped guest’s seat');
  const back = connect(code, g2.hi.ticket);
  const backHi = parse(await next(back, sysEvent('welcome')));
  check(backHi?.seat === 2 && backHi.ticket === g2.hi.ticket && same(backHi.peers, [0, 1, 3]), 'guest 2 comes back to seat 2 with their ticket');
  const rejoined = await Promise.all([host, g1, g3].map((p) => next(p, sysEvent('player-joined'))));
  check(rejoined.every((t) => parse(t)?.seat === 2), 'everyone hears that seat 2 is back');
  send(back, '{"type":"hello","again":true}');
  check((await next(host)) === '{"type":"hello","again":true}', 'messages flow again after coming back');
  for (const g of [g1, g3]) await next(g, (t) => t.includes('"again"'));

  // Coming back while the old connection still looks open replaces it
  const back2 = connect(code, g2.hi.ticket);
  check(parse(await next(back2, sysEvent('welcome')))?.seat === 2, 'reconnecting over a stale connection works');
  await saidBye(back, 4000, 'the stale connection is closed: replaced');

  // A normal goodbye frees the seat at once, and a newcomer takes the lowest free seat
  g1.ws.close(1000, 'bye');
  const left = await Promise.all([host, back2, g3].map((p) => next(p, sysEvent('player-left'))));
  check(left.every((t) => parse(t)?.seat === 1), 'everyone hears that seat 1 left');
  const newcomer = connect(code);
  check(parse(await next(newcomer, sysEvent('welcome')))?.seat === 1, 'after a goodbye, someone new takes seat 1');

  // The host leaving: everyone hears seat 0 left
  host.ws.close(1000, 'bye');
  const hostLeft = await Promise.all([back2, g3, newcomer].map((p) => next(p, sysEvent('player-left'))));
  check(hostLeft.every((t) => parse(t)?.seat === 0), 'everyone hears that the host (seat 0) left');

  for (const p of [back2, g3, newcomer]) p.ws.close(1000);

  console.log('\nWaiting for the refused sockets to finish closing...');
  await checkCloseCodes();
  console.log(failures === 0 ? '\nAll smoke checks passed.' : `\n${failures} smoke check(s) failed.`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('Smoke test crashed:', err);
  process.exit(1);
});
