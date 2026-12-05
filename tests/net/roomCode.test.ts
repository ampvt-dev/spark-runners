import { describe, expect, it } from 'vitest';
import { ROOM_CODE_ALPHABET, ROOM_CODE_LENGTH, cleanRoomCode, isRoomCode, makeRoomCode } from '../../src/net/roomCode';

describe('room codes (game side)', () => {
  it('forgive small letters, spaces and dashes', () => {
    expect(cleanRoomCode('k7qd')).toBe('K7QD');
    expect(cleanRoomCode(' K7 QD ')).toBe('K7QD');
    expect(cleanRoomCode('k7-qd')).toBe('K7QD');
    expect(cleanRoomCode('K.7_Q-D')).toBe('K7QD');
    expect(isRoomCode(cleanRoomCode('k7-qd'))).toBe(true);
  });

  it('do not guess letters that are never in a code', () => {
    // O, 0, I, 1, L and vowels could be typos for several letters, so no guessing
    expect(cleanRoomCode('b0o1')).toBe('B0O1');
    expect(isRoomCode('B0O1')).toBe(false);
    expect(isRoomCode('LAKE')).toBe(false);
  });

  it('must be exactly 4 characters from the alphabet', () => {
    expect(isRoomCode('BCD9')).toBe(true);
    expect(isRoomCode('BCD')).toBe(false);
    expect(isRoomCode('BCD99')).toBe(false);
    expect(isRoomCode('')).toBe(false);
    expect(isRoomCode('bcd9')).toBe(false); // clean it first
  });

  it('can be made at random (for two-tab play)', () => {
    for (let i = 0; i < 100; i++) expect(isRoomCode(makeRoomCode())).toBe(true);
    expect(makeRoomCode(() => 0)).toBe('BBBB');
    expect(makeRoomCode(() => 0.999)).toBe('9999');
    expect(ROOM_CODE_LENGTH).toBe(4);
    expect(ROOM_CODE_ALPHABET).toHaveLength(27);
  });
});
