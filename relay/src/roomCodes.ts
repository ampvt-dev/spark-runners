/**
 * ROOM CODES: the 4-character codes friends share to play together, like  K7QD
 *
 * The letters are picked so codes are easy to read out and type:
 *   - no vowels (A E I O U), so a code can never spell a word
 *   - no letters that look like numbers or each other (no O/0, I/1/L)
 * That leaves 27 letters and digits, so there are 27 × 27 × 27 × 27 = 531,441
 * codes. Rooms only last a couple of hours, so running out isn't a worry.
 *
 * The game has the same alphabet in src/net/roomCode.ts (a test checks they match).
 */

export const ROOM_CODE_ALPHABET = 'BCDFGHJKMNPQRSTVWXZ23456789';
export const ROOM_CODE_LENGTH = 4;

/** Gives `count` random bytes (numbers 0–255). Swappable so tests can be predictable. */
export type RandomBytes = (count: number) => ArrayLike<number>;

const cryptoBytes: RandomBytes = (count) => crypto.getRandomValues(new Uint8Array(count));

/**
 * Makes a random room code.
 *
 * Why the "biggest fair byte" check: a byte is 0–255, which doesn't divide
 * evenly by 27. If we used every byte, the first few letters would come up a
 * little more often. So bytes from 243 (= 27 × 9) up are thrown away and we
 * roll again, which keeps every letter equally likely.
 */
export function makeRoomCode(randomBytes: RandomBytes = cryptoBytes): string {
  const size = ROOM_CODE_ALPHABET.length;
  const biggestFair = Math.floor(256 / size) * size;
  let code = '';
  while (code.length < ROOM_CODE_LENGTH) {
    const bytes = randomBytes(8);
    for (let i = 0; i < bytes.length && code.length < ROOM_CODE_LENGTH; i++) {
      const byte = bytes[i]!;
      if (byte < biggestFair) code += ROOM_CODE_ALPHABET[byte % size];
    }
  }
  return code;
}

/** True if the text is exactly a room code: 4 characters, all from the alphabet, in capitals. */
export function isRoomCode(text: string): boolean {
  if (text.length !== ROOM_CODE_LENGTH) return false;
  return [...text].every((ch) => ROOM_CODE_ALPHABET.includes(ch));
}
