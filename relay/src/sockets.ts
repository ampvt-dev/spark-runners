/**
 * SOCKET HELPERS: small jobs the Room does with its WebSockets.
 */
import type { SysMessage } from './protocol';

/** WebSocket.readyState when a socket is open and can send. */
export const OPEN = 1;

/** Sends text, ignoring sockets that are already closing. */
export function safeSend(ws: WebSocket, text: string): void {
  if (ws.readyState !== OPEN) return;
  try {
    ws.send(text);
  } catch {
    // It closed between the check and the send; its close handler tidies up.
  }
}

/** Sends one of the relay's own messages. */
export function sendSys(ws: WebSocket, msg: SysMessage): void {
  safeSend(ws, JSON.stringify(msg));
}

/**
 * Closes a socket on purpose, saying why first.
 *
 * Why the extra "bye" message? The close code (like 4001) does reach the
 * player, but the connection can take several seconds to finish closing, and
 * a browser only reports the code once it has. The "bye" message arrives at
 * once, so the game can show "That room is full" straight away.
 */
export function sayBye(ws: WebSocket, code: number, reason: string): void {
  sendSys(ws, { type: '_sys', event: 'bye', code, reason });
  safeClose(ws, code, reason);
}

/** Closes a socket, ignoring "already closed" errors. */
export function safeClose(ws: WebSocket, code: number, reason: string): void {
  try {
    ws.close(code, reason);
  } catch {
    // Already closed: nothing to do.
  }
}
