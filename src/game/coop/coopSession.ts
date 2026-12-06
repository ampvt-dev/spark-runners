/**
 * CO-OP SESSION: who you're playing with right now (if anyone).
 *
 *   coop.active      → true while in a co-op game
 *   coop.isHost      → the host picks the missions and keeps the clock
 *   coop.seat        → our seat: 0 for the host, 1 to 3 for guests
 *   coop.others      → the other pilots: seat, name, picture and ship, ready or not
 *   coop.on(fn)      → hear messages from the others: fn(msg, seat) (returns "stop listening")
 *   coop.onLeft(fn)  → hear when a pilot leaves the game: fn(seat)
 *   coop.send(msg)   → tell everyone something
 *   coop.leave()     → hang up
 *
 * Up to four pilots: the host and three guests. Screens come and go, but the
 * connection stays here, so you can go from the lobby to a level to the
 * results and back without reconnecting.
 */
import { activeProfile, shipLookOf } from '../session';
import { HOST_SEAT, launchCrew, trusted } from '../../systems/coop';
import { PROTOCOL_VERSION, type CoopLink, type CoopMsg, type PilotCard } from './protocol';

type Listener = (msg: CoopMsg, from: number) => void;
type StatusListener = (status: string) => void;
type LeftListener = (seat: number) => void;

/** Another pilot in the game. */
export interface CoPilot {
  seat: number;
  /** Their name, picture and ship. Null until their "hello" arrives. */
  card: PilotCard | null;
  /** A guest waiting in the lobby, ready to launch (not in the Hangar, not out of play time). */
  ready: boolean;
  /** Their game is a different version from ours, so they can't fly with us. */
  clash: boolean;
}

class CoopSession {
  private link: CoopLink | null = null;
  private stops: (() => void)[] = [];
  private listeners = new Set<Listener>();
  private statusListeners = new Set<StatusListener>();
  private leftListeners = new Set<LeftListener>();
  private pilots = new Map<number, CoPilot>();
  /** Guest: the mission the host is looking at (for the lobby). */
  hostPicking: string | null = null;
  /** Guest: the last "ready" we told everyone (told again to anyone who joins after). */
  private myReady: boolean | null = null;

  /** True while in a co-op game (even if the others may be coming back). */
  get active(): boolean {
    return this.link !== null;
  }
  get isHost(): boolean {
    return this.link?.role === 'host';
  }
  /** Our seat: 0 for the host, 1 to 3 for guests. */
  get seat(): number {
    return this.link?.seat ?? HOST_SEAT;
  }
  get code(): string {
    return this.link?.code ?? '';
  }
  get status(): string {
    return this.link?.status ?? 'closed';
  }
  /** Round trip to the host's iPad and back, in milliseconds. */
  get rttMs(): number {
    return this.link?.rttMs ?? 0;
  }
  /** The other pilots, smallest seat first. */
  get others(): CoPilot[] {
    return [...this.pilots.values()].sort((a, b) => a.seat - b.seat);
  }
  /** Connected, and we know who at least one other pilot is. */
  get ready(): boolean {
    return this.status === 'connected' && this.others.some((p) => p.card !== null);
  }
  /** Someone's game is a different version from ours (so they should update). */
  get versionClash(): boolean {
    return this.others.some((p) => p.clash);
  }
  /** Host: the seats that would fly if we launched now (see launchCrew). */
  get launchCrew(): number[] {
    return launchCrew(this.others.map((p) => ({ seat: p.seat, ready: p.ready, known: p.card !== null, clash: p.clash })));
  }
  /** Host: at least one guest is ready to fly. */
  get canLaunch(): boolean {
    return this.isHost && this.status === 'connected' && this.launchCrew.length > 1;
  }

  /** Another pilot's name, picture and ship (null if we don't know them yet). */
  card(seat: number): PilotCard | null {
    return this.pilots.get(seat)?.card ?? null;
  }

  /** Starts using a new connection (from hosting or joining). */
  begin(link: CoopLink): void {
    this.leave();
    this.link = link;
    this.hostPicking = null;
    this.myReady = null;
    for (const seat of link.peers) this.arrived(seat);
    this.stops.push(
      link.onMessage((msg, from) => this.receive(msg, from)),
      link.onPeer((seat, here) => (here ? this.arrived(seat) : this.departed(seat))),
      link.onStatus((status) => {
        if (status === 'connected') this.sayHello(false);
        if (status === 'lost' || status === 'closed') this.pilots.clear();
        this.changed();
      }),
    );
    if (link.status === 'connected') this.sayHello(false);
  }

  send(msg: CoopMsg): void {
    if (msg.type === 'ready') this.myReady = msg.ready;
    this.link?.send(msg);
  }

  /** Listens to the others. Call the returned function to stop (e.g. when a screen closes). */
  on(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Listens for anything about the game changing (someone joined, left, said hello, got ready...). */
  onStatus(fn: StatusListener): () => void {
    this.statusListeners.add(fn);
    return () => this.statusListeners.delete(fn);
  }

  /** Listens for a pilot leaving the game (closing the app, losing Wi-Fi, tapping Leave). */
  onLeft(fn: LeftListener): () => void {
    this.leftListeners.add(fn);
    return () => this.leftListeners.delete(fn);
  }

  /** Hangs up. The others hear that our seat left. */
  leave(): void {
    for (const stop of this.stops) stop();
    this.stops = [];
    this.link?.close();
    this.link = null;
    this.pilots.clear();
  }

  /** Sends our pilot card again, e.g. after buying parts, so the others see the new ship. */
  refreshHello(): void {
    if (this.status === 'connected') this.sayHello(true); // (they know us already: no need to answer)
  }

  private sayHello(reply: boolean): void {
    this.send({ type: 'hello', v: PROTOCOL_VERSION, pilot: myPilotCard(), reply });
  }

  /** Someone sat down. (They say hello themselves, and we answer.) */
  private arrived(seat: number): void {
    if (!this.pilots.has(seat)) this.pilots.set(seat, { seat, card: null, ready: false, clash: false });
    this.changed();
  }

  private departed(seat: number): void {
    this.pilots.delete(seat);
    for (const fn of [...this.leftListeners]) fn(seat);
    this.changed();
  }

  private receive(msg: CoopMsg, from: number): void {
    if (!trusted(msg.type, from)) return; // a guest can't send host-only messages
    if (msg.type === 'hello' || msg.type === 'ready') {
      // (A message can arrive just before the relay says they joined)
      if (!this.pilots.has(from)) this.pilots.set(from, { seat: from, card: null, ready: false, clash: false });
      const pilot = this.pilots.get(from)!;
      if (msg.type === 'hello') {
        pilot.card = msg.pilot;
        pilot.clash = msg.v !== PROTOCOL_VERSION;
        if (!msg.reply) {
          // Someone new: answer once, so everyone knows each other (and whether we're ready)
          this.sayHello(true);
          if (this.myReady !== null) this.send({ type: 'ready', ready: this.myReady });
        }
      } else {
        pilot.ready = msg.ready;
      }
      this.changed();
    }
    if (msg.type === 'picking') this.hostPicking = msg.levelId;
    for (const fn of [...this.listeners]) fn(msg, from);
  }

  private changed(): void {
    for (const fn of [...this.statusListeners]) fn(this.status);
  }
}

/** The active pilot, as the co-pilots will see them. */
export function myPilotCard(): PilotCard {
  const p = activeProfile();
  return { name: p.name, avatar: p.avatar, difficulty: p.difficulty, loadout: { ...p.loadout }, look: shipLookOf(p) };
}

export const coop = new CoopSession();
