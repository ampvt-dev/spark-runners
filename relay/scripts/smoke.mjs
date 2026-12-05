/**
 * SMOKE TEST: checks a running relay from start to finish, like two real players.
 *
 *   1. Start the relay:            npx wrangler dev
 *   2. In another terminal, run:   node scripts/smoke.mjs
 *
 * To check a deployed relay instead, pass its address:
 *   node scripts/smoke.mjs https://spark-runners-relay.<your-subdomain>.workers.dev
 *
 * It makes a room, connects a host and a guest, sends messages both ways, and
 * checks the relay's rules: full rooms, unknown codes, big and spammy messages,
 * and coming back after a dropped connection. Prints ✔ or ✘ for each check.
 */
import WebSocket from 'ws';

const BASE = (process.argv[2] ?? 'http://127.0.0.1:8787').replace(/\/+$/, '');
const WS_BASE = BASE.replace(/^http/, 'ws');
const WAIT_MS = 5000;
const KEEPALIVE_PING = '{"type":"_sys","event":"ping"}';
const KEEPALIVE_PONG = '{"type":"_sys","event":"pong"}';

let failures = 0;
function check(ok, what) {
  console.log(`${ok ? '✔' : '✘'} ${what}`);
  if (!ok) failures++;
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Connects to a room and keeps every message it receives in `inbox`. */
function connect(code, ticket) {
  const url = `${WS_BASE}/rooms/${code}${ticket ? `?ticket=${encodeURIComponent(ticket)}` : ''}`;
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
async function next(player, test = () => true) {
  const deadline = Date.now() + WAIT_MS;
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

/**
 * The relay closes a socket on purpose with a close code (4001, 4004, 4000),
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

  // --- Host and guest ---
  const host = connect(code);
  const hostHi = parse(await next(host, sysEvent('welcome')));
  check(hostHi?.role === 'host' && hostHi.partner === false && typeof hostHi.ticket === 'string', 'first player is welcomed as host, alone');
  const guest = connect(code);
  const guestHi = parse(await next(guest, sysEvent('welcome')));
  check(guestHi?.role === 'guest' && guestHi.partner === true, 'second player is welcomed as guest, with a partner');
  check((await next(host, sysEvent('partner-joined'))) !== null, 'host hears that the guest joined');

  // --- Messages both ways, unchanged ---
  const fromHost = '{"type":"hello","from":"host","n":1}';
  send(host, fromHost);
  check((await next(guest)) === fromHost, 'host → guest message arrives unchanged');
  const fromGuest = '{"type":"hello","from":"guest","list":[1,2,3]}';
  send(guest, fromGuest);
  check((await next(host)) === fromGuest, 'guest → host message arrives unchanged');

  // --- Keep-alive is answered by the relay, not passed on ---
  send(host, KEEPALIVE_PING);
  check((await next(host, (t) => t === KEEPALIVE_PONG)) !== null, 'keep-alive ping gets a pong');

  // --- Rules about what gets passed on ---
  send(host, JSON.stringify({ type: 'big', pad: 'x'.repeat(9000) }));
  send(host, '{"type":"_sys","event":"partner-left"}');
  send(host, '{"type":"marker","n":1}');
  check((await next(guest)) === '{"type":"marker","n":1}', 'too-big messages, fake relay messages and pings are not passed on');

  await sleep(1100); // let the rate limiter refill
  for (let i = 0; i < 200; i++) send(host, `{"type":"spam","i":${i}}`);
  await sleep(700);
  const spam = guest.inbox.splice(0).filter((t) => t.includes('"spam"')).length;
  check(spam >= 50 && spam <= 120, `a flood of 200 messages is cut to about 60 a second (${spam} got through)`);
  await sleep(1100);

  // --- Full rooms and unknown codes ---
  await saidBye(connect(code), 4001, 'a third player is refused: room full');
  await saidBye(connect(randomCode()), 4004, 'an unknown code is refused: no such room');
  check((await connect('OOPS').closed).code === 'HTTP 404', 'a code with impossible letters is refused before connecting (HTTP 404)');

  // --- Dropping out and coming back ---
  guest.ws.terminate(); // like Wi-Fi dropping: no goodbye
  check((await next(host, sysEvent('partner-left'))) !== null, 'host hears that the guest dropped');
  await saidBye(connect(code), 4001, 'a stranger can’t take the dropped guest’s seat');
  const guest2 = connect(code, guestHi.ticket);
  const back = parse(await next(guest2, sysEvent('welcome')));
  check(back?.role === 'guest' && back.ticket === guestHi.ticket && back.partner === true, 'the guest comes back to the same seat with their ticket');
  check((await next(host, sysEvent('partner-joined'))) !== null, 'host hears that the guest is back');
  send(guest2, '{"type":"hello","again":true}');
  check((await next(host)) === '{"type":"hello","again":true}', 'messages flow again after coming back');

  // Coming back while the old connection still looks open replaces it
  const guest3 = connect(code, guestHi.ticket);
  check(parse(await next(guest3, sysEvent('welcome')))?.role === 'guest', 'reconnecting over a stale connection works');
  await saidBye(guest2, 4000, 'the stale connection is closed: replaced');

  // A normal goodbye frees the seat at once
  guest3.ws.close(1000, 'bye');
  check((await next(host, sysEvent('partner-left'))) !== null, 'host hears that the guest left');
  const newcomer = connect(code);
  check(parse(await next(newcomer, sysEvent('welcome')))?.role === 'guest', 'after a goodbye, someone new can take the seat');

  host.ws.close(1000);
  newcomer.ws.close(1000);

  console.log('\nWaiting for the refused sockets to finish closing...');
  await checkCloseCodes();
  console.log(failures === 0 ? '\nAll smoke checks passed.' : `\n${failures} smoke check(s) failed.`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('Smoke test crashed:', err);
  process.exit(1);
});
