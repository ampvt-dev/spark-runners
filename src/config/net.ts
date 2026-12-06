/**
 * NET SETTINGS: where the co-op relay lives.
 *
 * The relay is the little Cloudflare server in relay/ that passes messages
 * between up to four players' iPads (see relay/README.md).
 *
 * - For the published game, the build sets VITE_RELAY_URL to the deployed relay,
 *   like https://spark-runners-relay.<your-subdomain>.workers.dev
 * - When nothing is set, the game uses a relay running on this computer
 *   (`npx wrangler dev` in relay/), which listens on port 8787.
 *
 * Testing on an iPad over Wi-Fi? "localhost" on the iPad means the iPad itself,
 * so start the relay with `npx wrangler dev --ip 0.0.0.0` and run the game with
 * VITE_RELAY_URL=http://<this computer's Wi-Fi address>:8787 npm run dev
 */
export const RELAY_URL: string = import.meta.env.VITE_RELAY_URL ?? 'http://localhost:8787';
