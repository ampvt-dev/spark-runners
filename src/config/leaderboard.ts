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
 * TWO THINGS MUST BE TRUE BEFORE ANY KID SEES IT:
 * 1. A grown-up has read every adjective + noun pair (design/callsign-pairs.md).
 *    Their OK is saved below as the word lists' fingerprint, so changing any
 *    word switches the leaderboard off again until the new pairs are read.
 * 2. The server is live. A published game with no VITE_LEADERBOARD_URL keeps
 *    the leaderboard hidden, so nobody sees a board that can't answer.
 */
import { listFingerprint } from '../systems/callsigns';

/**
 * The fingerprint of the word lists a grown-up read and approved
 * (approved on 2026-12-06). Only change it after reading every pair again.
 */
export const APPROVED_PAIRS_FINGERPRINT = '4534bca4';

/** True while the word lists are exactly the ones that were approved. */
export const CALLSIGN_PAIRS_APPROVED = listFingerprint() === APPROVED_PAIRS_FINGERPRINT;

export const LEADERBOARD_URL: string = import.meta.env.VITE_LEADERBOARD_URL ?? 'http://localhost:8788';

/** True when there's a server to talk to: a deployed one, or (while developing) the one on this computer. */
export const SERVER_READY = Boolean(import.meta.env.VITE_LEADERBOARD_URL) || import.meta.env.DEV;

/**
 * For testing on a developer's computer only: with the dev server running
 * (npm run dev), typing this in the browser console turns the leaderboard on
 * even when the pairs aren't approved:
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

/** True when the leaderboard can be offered at all: approved words and a server to send to. */
export function leaderboardReady(): boolean {
  return SERVER_READY && pairsApproved();
}
