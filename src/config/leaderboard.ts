/**
 * LEADERBOARD SETTINGS: where the world leaderboard lives, and whether it's on.
 *
 * The leaderboard is the little Cloudflare server in leaderboard/ (see
 * leaderboard/README.md). It's separate from the co-op relay.
 *
 * - For the published game, the build sets VITE_LEADERBOARD_URL to the deployed
 *   server, like https://spark-runners-leaderboard.<your-subdomain>.workers.dev
 * - When nothing is set, the game uses one running on this computer
 *   (`npx wrangler dev` in leaderboard/), which listens on port 8788.
 *
 * SWITCHED OFF UNTIL A GROWN-UP SAYS YES:
 * Leaderboard names are made from fixed word lists (src/data/callsigns.ts).
 * A grown-up reads every adjective + noun pair once, in
 * design/callsign-pairs.md. Only then set CALLSIGN_PAIRS_APPROVED to true.
 * While it's false, the game shows no callsigns, no leaderboard and never
 * sends a score.
 */

/** Set to true ONLY after a grown-up has read every pair in design/callsign-pairs.md. */
export const CALLSIGN_PAIRS_APPROVED = false;

export const LEADERBOARD_URL: string = import.meta.env.VITE_LEADERBOARD_URL ?? 'http://localhost:8788';

/**
 * For testing on a developer's computer only: with the dev server running
 * (npm run dev), typing this in the browser console turns the leaderboard on
 * before the pairs are approved:
 *   localStorage.setItem('spark-runners.leaderboard-dev', 'on')
 * Published builds ignore it completely.
 */
export const DEV_SWITCH_KEY = 'spark-runners.leaderboard-dev';

/** True when the pairs are approved (or a developer switched it on while testing). */
export function pairsApproved(): boolean {
  if (CALLSIGN_PAIRS_APPROVED) return true;
  if (!import.meta.env.DEV) return false;
  try {
    return window.localStorage.getItem(DEV_SWITCH_KEY) === 'on';
  } catch {
    return false;
  }
}
