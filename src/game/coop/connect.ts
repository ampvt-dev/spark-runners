/**
 * CONNECTING IPADS: host a game (get a code) or join one (type the code).
 * Up to four pilots: the host and three guests, all with the same code.
 *
 * Normally this goes through the relay on the internet (relay/ folder).
 * For testing on one computer, open the game in several tabs with
 * `?link=local` in the address, and they talk to each other directly.
 *
 * Both ways, our game says which co-op version it is (PROTOCOL_VERSION), and
 * games with a different version from the host's are turned away.
 */
import { RELAY_URL } from '../../config/net';
import { hostLocal, joinLocal } from '../../net/localLink';
import { hostGame, joinGame } from '../../net/relayLink';
import { PROTOCOL_VERSION, type CoopLink, type CoopMsg } from './protocol';

const useLocal = () => new URLSearchParams(window.location.search).get('link') === 'local';
const version = PROTOCOL_VERSION;

/** Starts a new game and waits for co-pilots. The link's `code` is what they type. */
export async function hostCoop(): Promise<CoopLink> {
  return useLocal() ? hostLocal<CoopMsg>(undefined, { version }) : hostGame<CoopMsg>(RELAY_URL, { version });
}

/** Joins the game with this code. Fails with a reason the lobby can explain. */
export async function joinCoop(code: string): Promise<CoopLink> {
  return useLocal() ? joinLocal<CoopMsg>(code, { version }) : joinGame<CoopMsg>(RELAY_URL, code, { version });
}

/** Why hosting or joining failed, in words a kid understands. */
export function joinProblem(err: unknown): string {
  const reason = String((err as { reason?: string })?.reason ?? (err as Error)?.message ?? err);
  if (reason.includes('no-room')) return 'No game with that code. Check it with your co-pilot.';
  if (reason.includes('full')) return 'That game already has four pilots.';
  if (reason.includes('old-game')) return 'Your game needs an update first! On the title screen, tap Update game.';
  if (reason.includes('old-host')) return "The host's game needs an update first! Ask them to tap Update game on the title screen.";
  return "Couldn't reach the internet. Try again in a moment.";
}
