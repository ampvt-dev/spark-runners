/**
 * SPARK RUNNERS LEADERBOARD: the world's top Endless scores (a Cloudflare Worker).
 *
 * This file only connects the real Cloudflare parts (the D1 database and the
 * two rate limits in wrangler.toml) to the handler, which does the work.
 * See handler.ts for what it answers, and README.md for how to deploy it.
 */
import { handle } from './handler';
import { D1Store } from './store';

/** The things wrangler.toml connects to this Worker. */
export interface Env {
  DB: D1Database;
  SEND_LIMIT: RateLimit;
  READ_LIMIT: RateLimit;
  ALLOW_LOCAL?: string; // "true" only with `wrangler dev --var ALLOW_LOCAL:true`
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return handle(request, {
      store: new D1Store(env.DB),
      sendLimit: async (key) => (await env.SEND_LIMIT.limit({ key })).success,
      readLimit: async (key) => (await env.READ_LIMIT.limit({ key })).success,
      allowLocal: env.ALLOW_LOCAL === 'true',
      now: () => new Date(),
    });
  },
} satisfies ExportedHandler<Env>;
