# Spark Runners relay

The tiny server that lets up to four friends play Spark Runners together online.

iPads can't easily talk straight to each other over the internet, so they all
connect to the relay and it passes messages between them. It runs on
Cloudflare's **free plan** (a Worker plus Durable Objects).

- **Friends only.** You join by typing a friend's 4-character room code (like `K7QD`). There's no chat, no list of games, no strangers, no accounts.
- **Four players per room.** The first in is the host (seat 0); up to three guests take seats 1, 2 and 3. A fifth is turned away.
- **Same version only.** Each game says its version when it joins (`?v=3`). The relay turns away games too old for it, and any game whose version isn't the host's, saying which one should update.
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

The **smoke test** checks a running relay from start to finish, like four real
players: makes a room, connects a host and three guests, checks every message
reaches everyone else, and checks a fifth player, old and new versions, unknown
codes, big and spammy messages, coming back after a dropped connection, and
players leaving.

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

After changing the relay's code, deploy it again:

```bash
cd relay && npx wrangler deploy
```

**When the version changes** (like version 3, the first with four seats):
publish the game first, then deploy the relay. The new game still plays
two-player co-op on the old relay, but the new relay turns away old games, so
this order keeps the gap short. Old games that are turned away show the usual
"can't reach the relay" message until they update. After deploying, run the
smoke test against the live relay.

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
| `src/seats.ts` | The seat rules: host first, four seats, versions, tickets to come back after a drop |
| `src/roomCodes.ts` | Making and checking room codes |
| `src/origins.ts` | Which websites may use the relay |
| `src/rateLimit.ts` | Stops a player flooding the others with messages |
| `src/protocol.ts` | Numbers and words shared with the game (`src/net/protocol.ts` has a copy) |

### Talking to the relay

- `POST /rooms` → `201 {"code":"K7QD"}`. Makes a room.
- `GET /rooms/K7QD?v=3` as a WebSocket → joins it. `v` is the game's version (required). Add `&ticket=...` to get your seat back after a drop.
- `GET /` → "Spark Runners relay is running."

Once connected, the relay sends these itself (`_sys` messages):

| Message | Meaning |
|---|---|
| `{"type":"_sys","event":"welcome","role":"guest","seat":2,"peers":[0,1],"ticket":"..."}` | You're in. `role` is `host` or `guest`; `seat` is yours (0 is the host's); `peers` are the seats already taken; keep `ticket` to come back. |
| `{"type":"_sys","event":"player-joined","seat":3}` | Someone sat down in that seat (or came back to it). |
| `{"type":"_sys","event":"player-left","seat":1}` | The player in that seat left or dropped out. |
| `{"type":"_sys","event":"bye","code":4001,"reason":"room full"}` | The relay is about to close you, and why. |

Every other text message is passed to every other player in the room exactly
as sent (never back to the sender). The game adds its own seat to each message
(`_from`) so the others know who sent it.
Sending `{"type":"_sys","event":"ping"}` gets `{"type":"_sys","event":"pong"}` back
straight from Cloudflare (a cheap "are you there?").

### Close codes

| Code | Meaning |
|---|---|
| 1000 | Normal goodbye. The seat is freed straight away. |
| 4000 | Replaced: someone came back with your ticket, so this older connection was closed. |
| 4001 | Room full (four players already). |
| 4002 | Your game is too old (for the relay, or for the host's game). Update it. |
| 4003 | The host's game is older than yours. The host should update. |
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
messages sent to the relay count as one request (messages the relay sends out
don't count). Each player sends about **15–20 messages a second**, so an hour
of co-op uses about 2,700–3,600 requests per player: roughly 14–18 hours a day
with two pilots, or 7–9 hours a day with four. Sending fewer, bigger messages
keeps well inside it. Check https://developers.cloudflare.com/durable-objects/platform/pricing/
for today's numbers.
