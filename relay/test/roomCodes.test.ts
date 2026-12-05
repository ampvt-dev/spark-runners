import { describe, expect, it } from 'vitest';
import { ROOM_CODE_ALPHABET, ROOM_CODE_LENGTH, isRoomCode, makeRoomCode } from '../src/roomCodes';

/** A pretend random source that hands out the given bytes in order. */
function scriptedBytes(values: number[]) {
  let i = 0;
  return (count: number) => Array.from({ length: count }, () => values[i++ % values.length]!);
}

describe('room codes', () => {
  it('use 27 easy-to-read characters: no vowels and no look-alikes', () => {
    expect(ROOM_CODE_ALPHABET).toHaveLength(27);
    expect(new Set(ROOM_CODE_ALPHABET).size).toBe(27);
    for (const bad of 'AEIOUYL01') expect(ROOM_CODE_ALPHABET).not.toContain(bad);
  });

  it('are 4 characters from the alphabet', () => {
    for (let i = 0; i < 200; i++) {
      const code = makeRoomCode();
      expect(code).toHaveLength(ROOM_CODE_LENGTH);
      expect(isRoomCode(code)).toBe(true);
    }
  });

  it('skip unfair random bytes so every character is equally likely', () => {
    // 243 and up would favor the first letters, so they are skipped
    expect(makeRoomCode(scriptedBytes([250, 0, 255, 1, 243, 2, 26]))).toBe('BCD9');
    // 27 wraps back to the first letter
    expect(makeRoomCode(scriptedBytes([27, 28, 29, 30]))).toBe('BCDF');
  });

  it('come out fairly spread across the alphabet', () => {
    const counts = new Map<string, number>();
    for (let i = 0; i < 5000; i++) for (const ch of makeRoomCode()) counts.set(ch, (counts.get(ch) ?? 0) + 1);
    expect(counts.size).toBe(27);
    // 20000 characters / 27 ≈ 741 each. Allow plenty of wiggle room.
    for (const n of counts.values()) expect(n).toBeGreaterThan(550);
  });

  it('are checked exactly', () => {
    expect(isRoomCode('BCD9')).toBe(true);
    expect(isRoomCode('bcd9')).toBe(false); // the game cleans codes before sending them
    expect(isRoomCode('BCD')).toBe(false);
    expect(isRoomCode('BCD9X')).toBe(false);
    expect(isRoomCode('BOD9')).toBe(false);
    expect(isRoomCode('B-D9')).toBe(false);
  });
});
