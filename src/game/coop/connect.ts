/**
 * CONNECTING TWO IPADS: host a game (get a code) or join one (type the code).
 *
 * Normally this goes through the relay on the internet (relay/ folder).
 * For testing on one computer, open the game in two tabs with `?link=local`
 * in the address, and they talk to each other directly.
 */
import { RELAY_URL } from '../../config/net';
import { hostLocal, joinLocal } from '../../net/localLink';
import { hostGame, joinGame } from '../../net/relayLink';
import type { CoopLink, CoopMsg } from './protocol';

const useLocal = () => new URLSearchParams(window.location.search).get('link') === 'local';

/** Starts a new game and waits for a co-pilot. The link's `code` is what they type. */
export async function hostCoop(): Promise<CoopLink> {
  return useLocal() ? hostLocal<CoopMsg>() : hostGame<CoopMsg>(RELAY_URL);
}

/** Joins the game with this code. Fails with a reason the lobby can explain. */
export async function joinCoop(code: string): Promise<CoopLink> {
  return useLocal() ? joinLocal<CoopMsg>(code) : joinGame<CoopMsg>(RELAY_URL, code);
}

/** Why joining failed, in words a kid understands. */
export function joinProblem(err: unknown): string {
  const reason = String((err as { reason?: string })?.reason ?? (err as Error)?.message ?? err);
  if (reason.includes('no-room')) return "No game with that code. Check it with your co-pilot.";
  if (reason.includes('full')) return 'That game already has two pilots.';
  return "Couldn't reach the internet. Try again in a moment.";
}
