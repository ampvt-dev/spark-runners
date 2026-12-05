/**
 * The game and the relay are built separately, so each has its own copy of
 * the shared numbers. These tests catch the copies drifting apart.
 */
import { describe, expect, it } from 'vitest';
import * as game from '../../src/net/protocol';
import * as gameCodes from '../../src/net/roomCode';
import * as relay from '../../relay/src/protocol';
import * as relayCodes from '../../relay/src/roomCodes';

describe('game and relay agree', () => {
  it('on the room code alphabet and length', () => {
    expect(gameCodes.ROOM_CODE_ALPHABET).toBe(relayCodes.ROOM_CODE_ALPHABET);
    expect(gameCodes.ROOM_CODE_LENGTH).toBe(relayCodes.ROOM_CODE_LENGTH);
  });

  it('on close codes, keep-alive words and the size limit', () => {
    expect(game.CLOSE).toEqual(relay.CLOSE);
    expect(game.KEEPALIVE_PING).toBe(relay.KEEPALIVE_PING);
    expect(game.KEEPALIVE_PONG).toBe(relay.KEEPALIVE_PONG);
    expect(game.MAX_MESSAGE_CHARS).toBe(relay.MAX_MESSAGE_CHARS);
  });

  it('on which codes are valid', () => {
    for (const code of ['BCD9', 'ZZZZ', '2345', 'B0D9', 'bcd9', 'BCD', 'BCDFG']) {
      expect(gameCodes.isRoomCode(code)).toBe(relayCodes.isRoomCode(code));
    }
  });
});
