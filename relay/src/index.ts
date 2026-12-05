/**
 * SPARK RUNNERS RELAY: the front door of the co-op server (a Cloudflare Worker).
 *
 * Two iPads can't easily talk straight to each other over the internet, so
 * both connect here and the relay passes messages between them. It's
 * friends-only: you can only join by knowing a room's 4-character code.
 *
 *   POST /rooms          → makes a room and answers { "code": "K7QD" }
 *   GET  /rooms/K7QD     → (as a WebSocket) joins that room
 *   GET  /               → "the relay is running", handy for checking a deploy
 *
 * Each room is handled by its own Room (room.ts). This file just checks the
 * request and sends it to the right Room.
 */
import { corsHeaders, isAllowedOrigin } from './origins';
import type { Room } from './room';
import { isRoomCode, makeRoomCode } from './roomCodes';

export { Room } from './room';

/** The things wrangler.toml connects to this Worker. */
export interface Env {
  ROOMS: DurableObjectNamespace<Room>;
}

/** How many random codes to try before giving up (a clash is very rare). */
const CODE_TRIES = 8;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    // Web pages from other sites get a polite no.
    if (origin && !isAllowedOrigin(origin)) return new Response('This site may not use the relay.', { status: 403 });
    const cors = corsHeaders(origin);

    // The browser asking "may I?" before a request.
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    if (url.pathname === '/rooms' && request.method === 'POST') return createRoom(env, cors);

    const join = url.pathname.match(/^\/rooms\/([^/]+)$/);
    if (join && request.method === 'GET') {
      if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
        return new Response('Connect to a room with a WebSocket.', { status: 426, headers: cors });
      }
      const code = (join[1] ?? '').toUpperCase();
      // A code with letters no code ever has can't be a room. (The game checks
      // codes before connecting, so only other programs ever see this 404.)
      if (!isRoomCode(code)) return new Response('No such room.', { status: 404, headers: cors });
      // The Room says no with close code 4004 if nobody made this code.
      return roomFor(env, code).fetch(request);
    }

    if (url.pathname === '/' && request.method === 'GET') {
      return new Response('Spark Runners relay is running.', { headers: cors });
    }
    return new Response('Not found.', { status: 404, headers: cors });
  },
} satisfies ExportedHandler<Env>;

/** Picks a free code, asks its Room to remember it, and sends the code back. */
async function createRoom(env: Env, cors: Record<string, string>): Promise<Response> {
  for (let i = 0; i < CODE_TRIES; i++) {
    const code = makeRoomCode();
    if (await roomFor(env, code).reserve()) return json({ code }, 201, cors);
  }
  return json({ error: 'busy' }, 503, cors);
}

/** The one Room in the world for this code. */
function roomFor(env: Env, code: string): DurableObjectStub<Room> {
  return env.ROOMS.get(env.ROOMS.idFromName(code));
}

function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}
