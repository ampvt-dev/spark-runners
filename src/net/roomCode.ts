/**
 * ROOM CODES: the 4-character codes friends share to play together, like  K7QD
 *
 * The letters are picked so codes are easy to read out and type:
 *   - no vowels (A E I O U), so a code can never spell a word
 *   - no letters that look like numbers (no O/0, no I/1/L)
 *
 * Typing a code: cleanRoomCode() forgives capitals, spaces and dashes
 * ("k7 qd", "K7-QD"). It does NOT guess what O, 0, I, 1 or L meant: none of
 * them are ever in a code, and each could be a typo for several letters. So
 * they're left in, and isRoomCode() says no. (The game's code keyboard should
 * only show the alphabet's keys, so kids can't type them anyway.)
 *
 * The relay has the same alphabet in relay/src/roomCodes.ts (a test checks they match).
 */

export const ROOM_CODE_ALPHABET = 'BCDFGHJKMNPQRSTVWXZ23456789';
export const ROOM_CODE_LENGTH = 4;

/** Capitals, with spaces, dashes, dots and underscores taken out. */
export function cleanRoomCode(text: string): string {
  return text.toUpperCase().replace(/[\s\-._]/g, '');
}

/** True if the (cleaned) text is a real room code: 4 characters from the alphabet. */
export function isRoomCode(text: string): boolean {
  if (text.length !== ROOM_CODE_LENGTH) return false;
  return [...text].every((ch) => ROOM_CODE_ALPHABET.includes(ch));
}

/**
 * A random room code. The relay makes codes for online games; this one is for
 * playing in two browser tabs (localLink.ts), where there's no relay.
 */
export function makeRoomCode(random: () => number = Math.random): string {
  let code = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    code += ROOM_CODE_ALPHABET[Math.floor(random() * ROOM_CODE_ALPHABET.length)];
  }
  return code;
}
