/**
 * CO-OP MESSAGES: everything the iPads in a co-op game say to each other.
 *
 * Each message is a small object with a `type`. Every message goes to
 * everyone else in the game, and arrives with the seat it came from (0 is
 * the host; 1 to 3 are guests). The relay (relay/ folder) passes them along
 * without reading them. See src/systems/coop.ts for the rules that use them.
 */
import type { DifficultyId } from '../../data/difficulty';
import type { Formation, PathName } from '../../data/types';
import type { Loadout } from '../../systems/save';
import type { ShipLook } from '../../systems/shipLook';
import type { BoostKind } from '../../data/types';

/**
 * Bump this if the messages change, so old and new versions don't mix.
 * (2: boss parts and signature moves. 3: up to four pilots. 4: the threat
 * pass: robots' armor changed, and both iPads must agree on it.)
 * The relay turns away games older than its MIN_GAME_VERSION (relay/src/protocol.ts),
 * and a guest whose version isn't the host's.
 */
export const PROTOCOL_VERSION = 4;

/** What your co-pilots need to draw your ship and show your name. */
export interface PilotCard {
  name: string;
  avatar: string;
  difficulty: DifficultyId;
  loadout: Loadout;
  look: ShipLook;
}

export type CoopMsg =
  /** "Hi, here's my pilot." Sent when I join; everyone answers with theirs (reply: true). */
  | { type: 'hello'; v: number; pilot: PilotCard; reply: boolean }
  /** The host is choosing a mission (shown in the guests' lobby). */
  | { type: 'picking'; levelId: string | null }
  /** A guest is in the lobby, ready to launch (or not: in the Hangar, on the results...). */
  | { type: 'ready'; ready: boolean }
  /**
   * The host started a level. `crew` is the seats flying it (the host, and
   * the guests that were ready); everyone in it goes. `startAt` is a
   * checkpoint time (0 = the start).
   */
  | { type: 'start'; levelId: string; startAt: number; world: DifficultyId; crew: number[] }
  /**
   * About 15 times a second, from each iPad: my ship, my clock, and the robots
   * my bullets hit since last time. The host also sends its boss's health.
   */
  | {
      type: 'tick';
      time: number;
      x: number;
      y: number;
      armor: number;
      alive: boolean;
      nose: number; // Nose Cannon level (power-ups show on the co-pilot's ship too)
      tail: number; // Tail Gun mode
      hits: [string, number][]; // [robot name, damage]
      boss: number; // damage to the boss
      bossState?: [number, number]; // host only: [phase, armor]
      bossParts?: number[]; // host only: armor left on each of the boss's parts (0 = shot off)
      partHits?: [string, number][]; // [boss part name, damage] (see partKey in src/systems/bossParts.ts)
    }
  /** Host only: a loose flyer appears. */
  | { type: 'flyer'; id: string; enemy: string; x: number; y: number; side: 1 | -1 }
  /** Host only: the boss calls in helpers. `n` names them (see summonRobotId). */
  | { type: 'summon'; n: number; enemy: string; count: number; formation: Formation; path: PathName; x: number }
  /** Host only: the boss starts a signature move. `slot` numbers it (see moveSlots), `at` and `pace` are its plan. */
  | { type: 'bossMove'; phase: number; slot: number; at: [number, number][]; pace: number }
  /** I used my Spark Burst (robot damage comes in my next tick). */
  | { type: 'spark' }
  /** My ship went down / came back. */
  | { type: 'down' }
  | { type: 'up' }
  /** I paused / resumed: everyone waits while anyone is pausing. */
  | { type: 'pause' }
  | { type: 'resume' }
  /** Host only: every ship is down, everyone back to the checkpoint. `crew` is who's still flying. */
  | { type: 'retry'; startAt: number; crew: number[] }
  /** Host only: the level is won. */
  | { type: 'clear' }
  /** I left the mission (back to the lobby). The other pilot can keep flying. */
  | { type: 'quit' }
  /** I grabbed a rare power-up. It only changes my ship: this is so your iPad draws my ship right (its shimmer, its speed). */
  | { type: 'boost'; kind: BoostKind };

export type CoopMsgType = CoopMsg['type'];

/**
 * The connection the co-op code needs. src/net/ provides real ones (through the
 * relay, or between tabs for testing). See NetLink in src/net/link.ts.
 */
export interface CoopLink {
  readonly role: 'host' | 'guest';
  readonly seat: number; // 0 = host, 1 to 3 = guests
  readonly peers: readonly number[]; // the other players' seats
  readonly code: string;
  readonly status: string; // 'connecting' | 'waiting' | 'connected' | 'reconnecting' | 'partner-left' | 'lost' | 'closed'
  readonly rttMs: number;
  send(msg: CoopMsg): void;
  onMessage(fn: (msg: CoopMsg, from: number) => void): () => void;
  onStatus(fn: (status: string) => void): () => void;
  onPeer(fn: (seat: number, here: boolean) => void): () => void;
  close(): void;
}
