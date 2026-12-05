/**
 * ROOM: one co-op game, living in its own Cloudflare "Durable Object".
 *
 * Every room code (like K7QD) gets its own Room. Cloudflare makes sure there is
 * only ever one Room per code in the whole world, so both players' connections
 * end up in the same place. The Room:
 *   - remembers that the code was handed out, and when (so unknown codes are refused)
 *   - seats the first player as host and the second as guest (seats.ts)
 *   - passes every message from one player to the other, without reading it
 *   - tells each player when the other arrives or leaves
 *   - cleans itself up after 2 hours with nobody in it
 *
 * Saving money: the Room uses Cloudflare's "hibernation" sockets. When nobody
 * is sending anything, the Room is put to sleep but the connections stay open,
 * and we aren't charged while it sleeps. Keep-alive pings are answered by
 * Cloudflare without waking the Room at all.
 *
 * Privacy: game messages are never logged or saved. The only thing stored is
 * the room's times and seats.
 */
import { DurableObject } from 'cloudflare:workers';
import type { Env } from './index';
import {
  CLOSE,
  KEEPALIVE_PING,
  KEEPALIVE_PONG,
  MAX_MESSAGE_CHARS,
  MESSAGES_PER_SECOND,
  ROOM_IDLE_MS,
  type Role,
} from './protocol';
import { TokenBucket } from './rateLimit';
import { chooseSeat, leaveSeat, otherRole, type Seats } from './seats';
import { OPEN, safeClose, safeSend, sayBye, sendSys } from './sockets';

/** What the Room saves in its storage. */
interface RoomState {
  createdAt: number;
  /** The last time someone joined or left. Used to clean up idle rooms. */
  lastActive: number;
  seats: Seats;
}

/** What each socket remembers about itself (this survives the Room sleeping). */
interface SocketInfo {
  role: Role;
  socketId: string;
}

/** Abnormal close codes that can't be sent back, so we answer with a plain goodbye. */
const NO_STATUS = 1005;
const ABNORMAL = 1006;

export class Room extends DurableObject<Env> {
  /** Each socket's rate limiter. Forgotten when the Room sleeps, which is fine: it refills. */
  private buckets = new Map<WebSocket, TokenBucket>();

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(KEEPALIVE_PING, KEEPALIVE_PONG));
  }

  /** Called by the Worker when it hands out this code. False = the code is already in use. */
  async reserve(): Promise<boolean> {
    const now = Date.now();
    const room = await this.load();
    const inUse = room && (this.playersOnline() > 0 || now - room.lastActive < ROOM_IDLE_MS);
    if (inUse) return false;
    await this.save({ createdAt: now, lastActive: now, seats: {} });
    await this.ctx.storage.setAlarm(now + ROOM_IDLE_MS);
    return true;
  }

  /** A player connecting. The Worker only sends WebSocket upgrades here. */
  async fetch(request: Request): Promise<Response> {
    const room = await this.load();
    if (!room) return this.refuse(CLOSE.NO_ROOM, 'no such room');

    const now = Date.now();
    const ticket = new URL(request.url).searchParams.get('ticket');
    const role = chooseSeat(room.seats, ticket, (id) => this.socketById(id) !== null, now);
    if (!role) return this.refuse(CLOSE.FULL, 'room full');

    // Coming back with your ticket keeps it; a new player gets a new one.
    const oldSeat = room.seats[role];
    const keptTicket = ticket && oldSeat?.ticket === ticket ? ticket : crypto.randomUUID();
    const oldSocket = oldSeat?.socketId ? this.socketById(oldSeat.socketId) : null;
    const socketId = crypto.randomUUID();
    room.seats[role] = { ticket: keptTicket, socketId, heldUntil: null };
    room.lastActive = now;
    await this.save(room);

    // The player came back before we noticed their old connection had died: close the old one.
    if (oldSocket) sayBye(oldSocket, CLOSE.REPLACED, 'replaced');

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server, [role]);
    server.serializeAttachment({ role, socketId } satisfies SocketInfo);

    const partner = this.openSocket(otherRole(role));
    sendSys(server, { type: '_sys', event: 'welcome', role, partner: partner !== null, ticket: keptTicket });
    if (partner) sendSys(partner, { type: '_sys', event: 'partner-joined' });
    return new Response(null, { status: 101, webSocket: client });
  }

  /** A message from one player: pass it to the other, unread. */
  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string') return; // text only
    if (message.length > MAX_MESSAGE_CHARS) return; // too big
    // Only the relay may send "_sys" messages, so players can't pretend to be it
    if (message.startsWith('{"type":"_sys"')) return;
    const me = ws.deserializeAttachment() as SocketInfo | null;
    if (!me) return; // a socket we're turning away
    if (!this.bucketFor(ws).take(Date.now())) return; // too many, too fast
    const partner = this.openSocket(otherRole(me.role));
    if (partner) safeSend(partner, message);
  }

  async webSocketClose(ws: WebSocket, code: number): Promise<void> {
    await this.playerGone(ws, code);
    // Finish the goodbye handshake. Some codes can't be sent back, so use a plain one.
    safeClose(ws, code === NO_STATUS || code === ABNORMAL ? CLOSE.LEAVING : code, 'bye');
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    await this.playerGone(ws, ABNORMAL);
  }

  /** Runs 2 hours after the last join or leave. Deletes the room if nobody's here. */
  async alarm(): Promise<void> {
    const room = await this.load();
    if (!room) return;
    const now = Date.now();
    if (this.playersOnline() > 0) {
      await this.ctx.storage.setAlarm(now + ROOM_IDLE_MS); // still playing: check again later
      return;
    }
    const expiresAt = room.lastActive + ROOM_IDLE_MS;
    if (now < expiresAt) {
      await this.ctx.storage.setAlarm(expiresAt);
      return;
    }
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
  }

  // --- Helpers ---------------------------------------------------------------------

  /**
   * Says no to a WebSocket with a reason the game can show.
   *
   * Why not just answer "404"? A browser hides the HTTP answer from the page if
   * a WebSocket fails to open, so the game couldn't tell "wrong code" from "no
   * internet". Opening the socket and closing it straight away with a code
   * (4004 = no such room, 4001 = room full) lets the game say the right thing.
   * It's opened the hibernation way, like players' sockets (the plain way
   * makes Cloudflare report an error when the player hangs up). It gets no
   * seat tag, so it never counts as a player.
   */
  private refuse(code: number, reason: string): Response {
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1], ['turned-away']);
    sayBye(pair[1], code, reason);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  /** How many players are connected (sockets being turned away don't count). */
  private playersOnline(): number {
    return this.ctx.getWebSockets('host').length + this.ctx.getWebSockets('guest').length;
  }

  /** A player's connection ended: hold or free their seat, and tell the other player. */
  private async playerGone(ws: WebSocket, code: number): Promise<void> {
    this.buckets.delete(ws);
    const me = ws.deserializeAttachment() as SocketInfo | null;
    const room = await this.load();
    if (!me || !room) return;
    const now = Date.now();
    if (!leaveSeat(room.seats, me.role, me.socketId, code, now)) return; // already replaced
    room.lastActive = now;
    await this.save(room);
    const partner = this.openSocket(otherRole(me.role));
    if (partner) sendSys(partner, { type: '_sys', event: 'partner-left' });
  }

  /** The open socket in a seat, if there is one. */
  private openSocket(role: Role): WebSocket | null {
    return this.ctx.getWebSockets(role).find((ws) => ws.readyState === OPEN) ?? null;
  }

  /** Finds an open socket by the id it was given when it connected. */
  private socketById(socketId: string): WebSocket | null {
    for (const ws of this.ctx.getWebSockets()) {
      const info = ws.deserializeAttachment() as SocketInfo | null;
      if (info?.socketId === socketId && ws.readyState === OPEN) return ws;
    }
    return null;
  }

  private bucketFor(ws: WebSocket): TokenBucket {
    let bucket = this.buckets.get(ws);
    if (!bucket) {
      bucket = new TokenBucket(MESSAGES_PER_SECOND, MESSAGES_PER_SECOND, Date.now());
      this.buckets.set(ws, bucket);
    }
    return bucket;
  }

  private load(): Promise<RoomState | undefined> {
    return this.ctx.storage.get<RoomState>('room');
  }

  private save(room: RoomState): Promise<void> {
    return this.ctx.storage.put('room', room);
  }
}
