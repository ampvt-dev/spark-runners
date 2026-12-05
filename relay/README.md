# Spark Runners relay

The tiny server that lets two friends play Spark Runners together online.

Two iPads can't easily talk straight to each other over the internet, so both
connect to the relay and it passes messages between them. It runs on
Cloudflare's **free plan** (a Worker plus Durable Objects).

- **Friends only.** You join by typing a friend's 4-character room code (like `K7QD`). There's no chat, no list of games, no strangers, no accounts.
- **Two players per room.** The first in is the host, the second the guest. A third is turned away.
- **Private.** The relay passes messages on without reading them, and never logs or saves them. All it stores is when a room was made and who's sitting where, and that is deleted 2 hours after the room was last used.

## Run it on this computer

You need Node.js 20.19 or newer.

```bash
cd relay
npm install
npx wrangler dev
```

The relay is now at http://localhost:8787 (the game uses that address by
default, see `src/config/net.ts`). No Cloudflare account is needed for this.

**Testing on an iPad over Wi-Fi?** Start it with `npx wrangler dev --ip 0.0.0.0`,
then start the game with `VITE_RELAY_URL=http://<this computer's Wi-Fi address>:8787 npm run dev`.

## Test it

```bash
npm test             # unit tests: room codes, allowed sites, rate limit, seats
npx tsc --noEmit     # type check
```

The **smoke test** checks a running relay from start to finish, like two real
players: makes a room, connects a host and a guest, sends messages both ways,
and checks full rooms, unknown codes, big and spammy messages, and coming back
after a dropped connection.

```bash
npx wrangler dev           # terminal 1
node scripts/smoke.mjs     # terminal 2 (takes about 15 seconds)
```

To smoke-test the deployed relay: `node scripts/smoke.mjs https://spark-runners-relay.<subdomain>.workers.dev`

## Put it online (deploy)

**It's live at https://spark-runners-relay.hunter-a20.workers.dev** (already set
in `.github/workflows/deploy.yml`). The steps below are how it got there, for
setting up a new one.

One time:

1. Make a free Cloudflare account at https://dash.cloudflare.com/sign-up.
2. `npx wrangler login` (opens the browser to say yes).
3. `npx wrangler deploy`. The first time, Wrangler asks you to pick a
   **workers.dev subdomain** (like `ampvt`). Your relay's address is then
   `https://spark-runners-relay.<subdomain>.workers.dev`.
4. Check it: open that address (it says "Spark Runners relay is running."), and
   run the smoke test against it.
5. Tell the game where it is: the GitHub Pages build needs
   `VITE_RELAY_URL=https://spark-runners-relay.<subdomain>.workers.dev`
   (in `.github/workflows/deploy.yml`, under the `npm run build` step's `env:`).

After changing the relay's code, run `npx wrangler deploy` again.

If the game moves to a different website, add it to `src/origins.ts`, or
the relay will turn the game away.

**Why wrangler 4.86.0?** Newer versions need Node 22. With Node 22 or newer you
can update it (`npm install -D wrangler@latest`) and the `compatibility_date` in
`wrangler.toml`.

## How it works

| File | What it does |
|---|---|
| `src/index.ts` | The front door: makes rooms, sends players to the right room |
| `src/room.ts` | One room (a Durable Object): seats players, passes messages, cleans up |
| `src/seats.ts` | The seat rules: host first, tickets to come back after a drop |
| `src/roomCodes.ts` | Making and checking room codes |
| `src/origins.ts` | Which websites may use the relay |
| `src/rateLimit.ts` | Stops a player flooding the other with messages |
| `src/protocol.ts` | Numbers and words shared with the game (`src/net/protocol.ts` has a copy) |

### Talking to the relay

- `POST /rooms` → `201 {"code":"K7QD"}`. Makes a room.
- `GET /rooms/K7QD` as a WebSocket → joins it. Add `?ticket=...` to get your seat back after a drop.
- `GET /` → "Spark Runners relay is running."

Once connected, the relay sends these itself (`_sys` messages):

| Message | Meaning |
|---|---|
| `{"type":"_sys","event":"welcome","role":"host","partner":false,"ticket":"..."}` | You're in. `role` is `host` or `guest`; `partner` says if the other player is here; keep `ticket` to come back. |
| `{"type":"_sys","event":"partner-joined"}` | The other player arrived (or came back). |
| `{"type":"_sys","event":"partner-left"}` | The other player left or dropped out. |
| `{"type":"_sys","event":"bye","code":4001,"reason":"room full"}` | The relay is about to close you, and why. |

Every other text message is passed to the other player exactly as sent.
Sending `{"type":"_sys","event":"ping"}` gets `{"type":"_sys","event":"pong"}` back
straight from Cloudflare (a cheap "are you there?").

### Close codes

| Code | Meaning |
|---|---|
| 1000 | Normal goodbye. The seat is freed straight away. |
| 4000 | Replaced: someone came back with your ticket, so this older connection was closed. |
| 4001 | Room full. |
| 4004 | No such room (never made, or expired). A code with impossible letters gets HTTP 404 instead. |

The `bye` message arrives before the close: the close code itself can take a
few seconds to reach a browser, and the game wants to say "That room is full"
straight away.

### Rules

- **Coming back:** if a player drops out (anything but a normal goodbye), their seat is kept for 30 seconds for whoever shows its ticket.
- **Message size:** up to 8 KB. Bigger messages are dropped.
- **Rate:** about 60 messages a second per player. Extras are dropped.
- **Text only:** binary messages are dropped.
- **Clean-up:** a room with nobody in it is deleted 2 hours after the last join or leave.
- **Sites:** browsers may only use the relay from `https://ampvt-dev.github.io`, `http://localhost:*`, `http://127.0.0.1:*` and home Wi-Fi addresses `http://192.168.*`.

### Staying on the free plan

Rooms use Cloudflare's hibernation sockets: when nobody is sending anything,
the room sleeps and costs nothing, but stays connected. When this was written,
the free plan allowed 100,000 Durable Object requests a day, and every 20
messages sent to the relay count as one request. So a game where each player
sends **20 messages a second** uses about 7,200 requests an hour: roughly 13
hours of co-op a day. Sending fewer, bigger messages (say 10–20 a second, not
60) keeps well inside it. Check https://developers.cloudflare.com/durable-objects/platform/pricing/
for today's numbers.
