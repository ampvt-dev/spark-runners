/**
 * ROOM: one co-op game, living in its own Cloudflare "Durable Object".
 *
 * Every room code (like K7QD) gets its own Room. Cloudflare makes sure there is
 * only ever one Room per code in the whole world, so every player's connection
 * ends up in the same place. The Room:
 *   - remembers that the code was handed out, and when (so unknown codes are refused)
 *   - seats up to four players: the first is the host (seat 0), the rest are
 *     guests (seats 1 to 3). A fifth is turned away (seats.ts)
 *   - turns away games that are too old, or a different version from the host's
 *   - passes every message from one player to all the others, without reading it
 *   - tells everyone when a player arrives or leaves, and which seat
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
  type SysMessage,
} from './protocol';
import { TokenBucket } from './rateLimit';
import { chooseSeat, hostVersion, leaveSeat, readVersion, roleOf, versionProblem, type Seats } from './seats';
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
  seat: number;
  socketId: string;
}

/** Every player's socket carries this tag (sockets being turned away don't). */
const PLAYER = 'player';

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
    const params = new URL(request.url).searchParams;
    const ticket = params.get('ticket');
    const version = readVersion(params.get('v'));
    const isLive = (id: string) => this.socketById(id) !== null;

    // Too old, or a different version from the host's game? Say which one should update.
    const problem = versionProblem(version, hostVersion(room.seats, isLive, now));
    if (problem === 'old-game') return this.refuse(CLOSE.OLD_GAME, 'update the game');
    if (problem === 'old-host') return this.refuse(CLOSE.OLD_HOST, "update the host's game");

    const seat = chooseSeat(room.seats, ticket, isLive, now);
    if (seat === null) return this.refuse(CLOSE.FULL, 'room full');

    // Coming back with your ticket keeps it; a new player gets a new one.
    const oldSeat = room.seats[seat];
    const keptTicket = ticket && oldSeat?.ticket === ticket ? ticket : crypto.randomUUID();
    const oldSocket = oldSeat?.socketId ? this.socketById(oldSeat.socketId) : null;
    const socketId = crypto.randomUUID();
    // (version can't be null here: versionProblem turns away games that don't send one)
    room.seats[seat] = { ticket: keptTicket, socketId, heldUntil: null, version: version ?? 0 };
    room.lastActive = now;
    await this.save(room);

    // The player came back before we noticed their old connection had died: close the old one.
    if (oldSocket) sayBye(oldSocket, CLOSE.REPLACED, 'replaced');

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    const peers = this.seatsHere().filter((n) => n !== seat); // who's here already
    this.ctx.acceptWebSocket(server, [PLAYER]);
    server.serializeAttachment({ seat, socketId } satisfies SocketInfo);

    sendSys(server, { type: '_sys', event: 'welcome', role: roleOf(seat), seat, peers, ticket: keptTicket });
    this.tellOthers(server, { type: '_sys', event: 'player-joined', seat });
    return new Response(null, { status: 101, webSocket: client });
  }

  /** A message from one player: pass it to everyone else, unread. */
  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string') return; // text only
    if (message.length > MAX_MESSAGE_CHARS) return; // too big
    // Only the relay may send "_sys" messages, so players can't pretend to be it
    if (message.startsWith('{"type":"_sys"')) return;
    if (!infoOf(ws)) return; // a socket we're turning away
    if (!this.bucketFor(ws).take(Date.now())) return; // too many, too fast
    for (const other of this.playerSockets()) if (other !== ws) safeSend(other, message);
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
   * (4004 = no such room, 4001 = room full, 4002 = update your game...) lets
   * the game say the right thing. It's opened the hibernation way, like
   * players' sockets (the plain way makes Cloudflare report an error when the
   * player hangs up). It gets no player tag, so it never counts as a player.
   */
  private refuse(code: number, reason: string): Response {
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1], ['turned-away']);
    sayBye(pair[1], code, reason);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  /** How many players are connected (sockets being turned away don't count). */
  private playersOnline(): number {
    return this.ctx.getWebSockets(PLAYER).length;
  }

  /** Every player's socket that's open right now. */
  private playerSockets(): WebSocket[] {
    return this.ctx.getWebSockets(PLAYER).filter((ws) => ws.readyState === OPEN);
  }

  /** The seat numbers of the players connected right now, smallest first. */
  private seatsHere(): number[] {
    const seats = this.playerSockets().map((ws) => infoOf(ws)?.seat);
    return [...new Set(seats.filter((n): n is number => n !== undefined))].sort((a, b) => a - b);
  }

  /** Tells every other player something. */
  private tellOthers(me: WebSocket, msg: SysMessage): void {
    for (const other of this.playerSockets()) if (other !== me) sendSys(other, msg);
  }

  /** A player's connection ended: hold or free their seat, and tell the others. */
  private async playerGone(ws: WebSocket, code: number): Promise<void> {
    this.buckets.delete(ws);
    const me = infoOf(ws);
    const room = await this.load();
    if (!me || !room) return;
    const now = Date.now();
    if (!leaveSeat(room.seats, me.seat, me.socketId, code, now)) return; // already replaced
    room.lastActive = now;
    await this.save(room);
    this.tellOthers(ws, { type: '_sys', event: 'player-left', seat: me.seat });
  }

  /** Finds an open socket by the id it was given when it connected. */
  private socketById(socketId: string): WebSocket | null {
    for (const ws of this.ctx.getWebSockets(PLAYER)) {
      if (infoOf(ws)?.socketId === socketId && ws.readyState === OPEN) return ws;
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

/** What a socket remembers about itself (null for a socket we're turning away). */
function infoOf(ws: WebSocket): SocketInfo | null {
  const info = ws.deserializeAttachment() as Partial<SocketInfo> | null;
  return typeof info?.seat === 'number' && typeof info.socketId === 'string' ? (info as SocketInfo) : null;
}
