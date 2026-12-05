/**
 * CO-OP SESSION: who you're playing with right now (if anyone).
 *
 *   coop.active     → true while connected to a co-pilot
 *   coop.isHost     → the host picks the missions and keeps the clock
 *   coop.partner    → your co-pilot's name, picture and ship
 *   coop.on(fn)     → hear messages from the co-pilot (returns "stop listening")
 *   coop.send(msg)  → tell the co-pilot something
 *   coop.leave()    → hang up
 *
 * Screens come and go, but the connection stays here, so you can go from
 * the lobby to a level to the results and back without reconnecting.
 */
import { activeProfile, shipLookOf } from '../session';
import { PROTOCOL_VERSION, type CoopLink, type CoopMsg, type PilotCard } from './protocol';

type Listener = (msg: CoopMsg) => void;
type StatusListener = (status: string) => void;

class CoopSession {
  private link: CoopLink | null = null;
  private stops: (() => void)[] = [];
  private listeners = new Set<Listener>();
  private statusListeners = new Set<StatusListener>();
  partner: PilotCard | null = null;
  /** Host: the guest is waiting in the lobby, so a mission can launch. */
  partnerReady = false;
  /** Guest: the mission the host is looking at (for the lobby). */
  hostPicking: string | null = null;
  /** Set when the co-pilot's game is a different version, so we can say so. */
  versionClash = false;

  /** True while a co-pilot is (or may come back) on the line. */
  get active(): boolean {
    return this.link !== null;
  }
  get isHost(): boolean {
    return this.link?.role === 'host';
  }
  get code(): string {
    return this.link?.code ?? '';
  }
  get status(): string {
    return this.link?.status ?? 'closed';
  }
  /** Round trip to the co-pilot's iPad and back, in milliseconds. */
  get rttMs(): number {
    return this.link?.rttMs ?? 0;
  }
  /** Connected, and we know who the co-pilot is. */
  get ready(): boolean {
    return this.status === 'connected' && this.partner !== null;
  }

  /** Starts using a new connection (from hosting or joining). */
  begin(link: CoopLink): void {
    this.leave();
    this.link = link;
    this.partner = null;
    this.partnerReady = false;
    this.hostPicking = null;
    this.versionClash = false;
    this.stops.push(
      link.onMessage((msg) => this.receive(msg)),
      link.onStatus((status) => {
        if (status === 'connected') this.sayHello(false);
        if (status === 'partner-left' || status === 'lost' || status === 'closed') {
          this.partner = null;
          this.partnerReady = false;
        }
        for (const fn of this.statusListeners) fn(status);
      }),
    );
    if (link.status === 'connected') this.sayHello(false);
  }

  send(msg: CoopMsg): void {
    this.link?.send(msg);
  }

  /** Listens to the co-pilot. Call the returned function to stop (e.g. when a screen closes). */
  on(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Listens for the connection changing (co-pilot joined, left, lost...). */
  onStatus(fn: StatusListener): () => void {
    this.statusListeners.add(fn);
    return () => this.statusListeners.delete(fn);
  }

  /** Hangs up. The co-pilot sees "partner left". */
  leave(): void {
    for (const stop of this.stops) stop();
    this.stops = [];
    this.link?.close();
    this.link = null;
    this.partner = null;
    this.partnerReady = false;
  }

  /** Sends our pilot card again, e.g. after buying parts, so the co-pilot sees the new ship. */
  refreshHello(): void {
    if (this.status === 'connected') this.sayHello(false);
  }

  private sayHello(reply: boolean): void {
    this.send({ type: 'hello', v: PROTOCOL_VERSION, pilot: myPilotCard(), reply });
  }

  private receive(msg: CoopMsg): void {
    if (msg.type === 'hello') {
      this.versionClash = msg.v !== PROTOCOL_VERSION;
      this.partner = msg.pilot;
      if (!msg.reply) this.sayHello(true); // answer once, so both sides know each other
      for (const fn of this.statusListeners) fn(this.status);
    }
    if (msg.type === 'ready') this.partnerReady = msg.ready;
    if (msg.type === 'picking') this.hostPicking = msg.levelId;
    for (const fn of this.listeners) fn(msg);
  }
}

/** The active pilot, as the co-pilot will see them. */
export function myPilotCard(): PilotCard {
  const p = activeProfile();
  return { name: p.name, avatar: p.avatar, difficulty: p.difficulty, loadout: { ...p.loadout }, look: shipLookOf(p) };
}

export const coop = new CoopSession();
