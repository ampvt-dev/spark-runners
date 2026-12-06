# Spark Runners world leaderboard

The tiny server that keeps the world's top **Endless** scores. It runs on
Cloudflare's **free plan** (a Worker plus a D1 database) and is separate from
the co-op relay (`relay/`).

**It is not deployed yet, and the game keeps it switched off** until a grown-up
has read every callsign pair in [`design/callsign-pairs.md`](../design/callsign-pairs.md)
and their OK is saved as the word lists' fingerprint (`APPROVED_PAIRS_FINGERPRINT` in `src/config/leaderboard.ts`).

## Kid safety: what it keeps

- **Names are made-up callsigns** like "Turbo Otter": one word from a fixed
  list of 24 adjectives and one from 24 nouns (`src/data/callsigns.ts`). Kids
  pick each word or re-roll. There is no typing anywhere.
- **Only three numbers come in:** which adjective, which noun, and the score.
  Anything else (a name, an extra field, a number off the end of a list, a
  score above 999,999, a big message) is turned away (`src/rules.ts`).
- **Names are built here, from the server's own copy of the lists** (the very
  same file the game uses), so a rude name can't be stored or shown. The game
  checks every name it gets back too.
- **The table has four columns:** `adj`, `noun`, `score`, `day` (a UTC date).
  No names, no internet addresses, no times, no pilot info. One row per
  callsign (its best score), so it never grows past 576 rows.
- **Rate limits** (5 scores and 30 reads a minute per internet address) are
  counted by Cloudflare's rate-limit feature, which forgets them within a
  minute. The address is never written down.
- **Only the published game** (`https://ampvt-dev.github.io`) may send or read
  scores from a web page (`src/origins.ts`).

### Why D1 and not KV?

- **The top 20 is one SQL query** (`ORDER BY score DESC LIMIT 20`) with an
  index. With KV we'd have to keep our own sorted list in one key.
- **Writes are safe when two kids send at once.** KV is "eventually
  consistent" and has no transactions, so two sends at the same moment could
  overwrite each other's read-change-write of that list. D1 does each insert
  properly, and "keep the best per callsign" is one `INSERT ... ON CONFLICT`.
- **The free plan is plenty:** D1 gives millions of reads and 100,000 writes a
  day; KV's free plan allows only 1,000 writes a day.

## Run it on this computer

You need Node.js 20.19 or newer. No Cloudflare account is needed for this.

```bash
cd leaderboard
npm install
npm run dev
```

`npm run dev` makes the local database (`.wrangler/`, ignored by git) and starts
the server at http://localhost:8788 with `ALLOW_LOCAL` on, so the game running
on this computer may use it. The game looks there when `VITE_LEADERBOARD_URL`
isn't set.

To try the leaderboard in the game **before** the pairs are approved, run the
game with `npm run dev` and type this in the browser console (development
builds only; published builds ignore it):

```js
localStorage.setItem('spark-runners.leaderboard-dev', 'on')
```

## Test it

```bash
npm test             # unit tests: rules, allowed sites, word lists = the game's, the whole handler
npx tsc --noEmit     # type check
```

The **smoke test** checks a running server from start to finish: reads the top
scores, sends one, and checks that names, extra fields, odd numbers, other
websites and floods are all turned away.

```bash
npm run dev                # terminal 1
node scripts/smoke.mjs     # terminal 2
```

## Put it online (deploy): steps for the lead

Do this only after a grown-up has approved `design/callsign-pairs.md`.

1. `cd leaderboard && npm install`
2. `npx wrangler login` (opens the browser to say yes; the same Cloudflare
   account as the relay is fine).
3. Make the database:
   ```bash
   npx wrangler d1 create spark-runners-leaderboard
   ```
   It prints a `database_id`. Paste it into `wrangler.toml` in place of
   `PASTE-THE-DATABASE-ID-HERE`, and commit that change.
4. Make the table in the real database:
   ```bash
   npx wrangler d1 migrations apply spark-runners-leaderboard --remote
   ```
5. Deploy the Worker:
   ```bash
   npx wrangler deploy
   ```
   Its address is `https://spark-runners-leaderboard.<subdomain>.workers.dev`
   (the same subdomain as the relay, e.g. `hunter-a20`).
6. Check it: `node scripts/smoke.mjs https://spark-runners-leaderboard.<subdomain>.workers.dev`
   (this sends one real score: "Turbo Otter", score 1. Delete it as below if you like.)
7. Tell the game where it is: in `.github/workflows/deploy.yml`, next to
   `VITE_RELAY_URL`, add
   `VITE_LEADERBOARD_URL: https://spark-runners-leaderboard.<subdomain>.workers.dev`
8. Commit and push. The word pairs are already approved (Dec 6, 2026), so
   the leaderboard shows up as soon as the game knows the server's address.
   Each iPad can still switch it off in the grown-ups area (**Online scores**).

The rate-limit `namespace_id`s in `wrangler.toml` (2701, 2702) can be any
numbers not already used for rate limits in the Cloudflare account.

## Looking after it

See the scores:

```bash
npx wrangler d1 execute spark-runners-leaderboard --remote --command "SELECT * FROM scores ORDER BY score DESC LIMIT 20"
```

Delete one callsign's score (adj and noun are the word numbers, counting from 0):

```bash
npx wrangler d1 execute spark-runners-leaderboard --remote --command "DELETE FROM scores WHERE adj = 0 AND noun = 0"
```

Start a fresh leaderboard (deletes every score, can't be undone):

```bash
npx wrangler d1 execute spark-runners-leaderboard --remote --command "DELETE FROM scores"
```

## If the word lists change

The lists are append-only: never reorder or remove a word, or old scores would
change names. If words are added, add a new migration that widens the `adj < 24`
/ `noun < 24` checks, have a grown-up re-read the regenerated
`design/callsign-pairs.md` (`npx tsx scripts/gen-callsign-pairs.ts`), then
apply the migration and deploy.

## Files

| File | What it does |
|---|---|
| `src/index.ts` | Connects Cloudflare's database and rate limits to the handler |
| `src/handler.ts` | Answers `GET /scores?top=20`, `POST /scores` and `GET /` |
| `src/rules.ts` | Exactly what a score message may be |
| `src/words.ts` | The word lists (read from the game's `src/data/callsigns.ts`) and names |
| `src/origins.ts` | Which websites may use it |
| `src/store.ts` | The D1 database: keep a score, read the top |
| `migrations/0001_scores.sql` | The one table |
| `test/` | Unit tests (`npm test`) |
| `scripts/smoke.mjs` | Checks a running server |
