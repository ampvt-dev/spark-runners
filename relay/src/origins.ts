/**
 * ORIGINS: which websites may use the relay.
 *
 * A browser tells us which site a request comes from (the "Origin", like
 * https://ampvt-dev.github.io). We only answer the game's own sites, so other
 * websites can't quietly use our relay (and our free Cloudflare allowance).
 *
 * Allowed:
 *   - the published game on GitHub Pages
 *   - the game running on this computer (http://localhost:5173, http://127.0.0.1:4173 ...)
 *   - the game running on the home Wi-Fi for iPad testing (http://192.168.1.20:5173 ...)
 *
 * Requests with no Origin at all (curl, the smoke test) aren't from a web page,
 * so the Worker lets those through. Origins don't stop a determined person;
 * they stop other websites.
 */

/** Published sites, written out in full. Add a new one here if the game moves. */
const PUBLISHED_SITES = ['https://ampvt-dev.github.io'];

/** Local test addresses: any port (or none). */
const LOCAL_SITES = [
  /^http:\/\/localhost(:\d{1,5})?$/,
  /^http:\/\/127\.0\.0\.1(:\d{1,5})?$/,
  /^http:\/\/192\.168\.\d{1,3}\.\d{1,3}(:\d{1,5})?$/,
];

export function isAllowedOrigin(origin: string): boolean {
  return PUBLISHED_SITES.includes(origin) || LOCAL_SITES.some((pattern) => pattern.test(origin));
}

/**
 * The CORS headers that tell the browser "yes, this site may read my answer".
 * Only added for allowed origins; everyone else gets no headers (so the
 * browser blocks the answer).
 */
export function corsHeaders(origin: string | null): Record<string, string> {
  if (!origin || !isAllowedOrigin(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
