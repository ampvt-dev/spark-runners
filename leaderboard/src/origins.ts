/**
 * ORIGINS: which websites may use the leaderboard.
 *
 * A browser tells us which site a request comes from (the "Origin"). Only the
 * published game may read or send scores:
 *
 *     https://ampvt-dev.github.io
 *
 * For testing on a computer, `wrangler dev --var ALLOW_LOCAL:true` also lets
 * in the game running on this computer (http://localhost:5173,
 * http://127.0.0.1:5195 ...). The deployed server has ALLOW_LOCAL "false"
 * (see wrangler.toml), so it never does.
 *
 * Origins don't stop a determined person with their own program; they stop
 * other websites from using our leaderboard. The strict checks in rules.ts
 * and the rate limit are what keep the scores tidy.
 */

/** The published game. Add a new one here if the game moves. */
const PUBLISHED_SITES = ['https://ampvt-dev.github.io'];

/** The game on this computer, any port. Only when ALLOW_LOCAL is on. */
const LOCAL_SITES = [/^http:\/\/localhost(:\d{1,5})?$/, /^http:\/\/127\.0\.0\.1(:\d{1,5})?$/];

export function isAllowedOrigin(origin: string | null, allowLocal: boolean): boolean {
  if (!origin) return false;
  if (PUBLISHED_SITES.includes(origin)) return true;
  return allowLocal && LOCAL_SITES.some((pattern) => pattern.test(origin));
}

/**
 * The CORS headers that tell the browser "yes, this site may read my answer".
 * Only for allowed sites; everyone else gets none (so their browser blocks it).
 */
export function corsHeaders(origin: string | null, allowLocal: boolean): Record<string, string> {
  if (!origin || !isAllowedOrigin(origin, allowLocal)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
