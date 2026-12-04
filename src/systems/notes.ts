/**
 * NOTES: music math for the built-in synthesizer.
 *
 *  - noteFrequency('A4') → 440 (how fast the speaker wiggles, in Hz)
 *  - chordNotes('Am', 3) → the notes of A minor, starting in octave 3
 *  - the bass, arpeggio and drum styles that songs pick from
 *
 * No Phaser and no sound in here, so it's easy to test.
 */

const LETTERS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** Turns 'C#5' or 'Bb4' into a MIDI note number (A4 = 69). Returns null if it isn't a note. */
export function noteNumber(name: string): number | null {
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(name);
  if (!m) return null;
  const shift = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  return (Number(m[3]) + 1) * 12 + LETTERS[m[1]] + shift;
}

/** How fast a MIDI note vibrates, in Hz. */
export const midiFrequency = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export function noteFrequency(name: string): number | null {
  const n = noteNumber(name);
  return n === null ? null : midiFrequency(n);
}

/** The steps (in semitones above the root) of each kind of chord. */
const CHORD_SHAPES: Record<string, number[]> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  maj7: [0, 4, 7, 11],
  sus4: [0, 5, 7],
  dim: [0, 3, 6],
};

/** The MIDI notes of a chord like 'F#m7', with its root in `octave`. Throws on a typo. */
export function chordNotes(chord: string, octave: number): number[] {
  const m = /^([A-G])(#|b)?(.*)$/.exec(chord);
  const shape = m ? CHORD_SHAPES[m[3]] : undefined;
  if (!m || !shape) throw new Error(`Unknown chord "${chord}"`);
  const root = noteNumber(`${m[1]}${m[2] ?? ''}${octave}`)!;
  return shape.map((step) => root + step);
}

// --- Styles: 16 steps per bar (sixteenth notes) ------------------------------------

/**
 * Bass styles. Each number is which chord note to play on that step
 * (0 = root, 1 = next chord note...), +12 for an octave up, or null for silence.
 */
export const BASS_STYLES = {
  pulse: [0, null, 0, null, 0, null, 0, null, 0, null, 0, null, 0, null, 0, null],
  octave: [0, null, 12, null, 0, null, 12, null, 0, null, 12, null, 0, null, 12, null],
  gallop: [0, null, 0, 0, 0, null, 0, 0, 0, null, 0, 0, 0, null, 12, 0],
  walk: [0, null, null, null, 1, null, null, null, 2, null, null, null, 1, null, null, null],
} satisfies Record<string, (number | null)[]>;

/** Arpeggio styles: which chord notes to cycle through, one per step. 'chord' strums on beats 1 and 3. */
export const ARP_STYLES = {
  up: [0, 1, 2, 3],
  updown: [0, 1, 2, 3, 2, 1],
  chord: [],
  none: [],
} satisfies Record<string, number[]>;

/** Drum styles: k = kick, s = snare, h = hi-hat, . = nothing. */
export const DRUM_STYLES = {
  rock: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
  march: { k: 'x...x...x...x...', s: '....x.......x.xx', h: '..x...x...x...x.' },
  chill: { k: 'x.......x.......', s: '....x.......x...', h: 'x.xxx.x.x.xxx.x.' },
  fast: { k: 'x.x.x.x.x.x.x.x.', s: '....x.......x...', h: 'xxxxxxxxxxxxxxxx' },
  none: { k: '................', s: '................', h: '................' },
} satisfies Record<string, { k: string; s: string; h: string }>;

/** The note to play for chord-note index `i` (wraps up into the next octave). */
export function chordTone(notes: number[], i: number): number {
  const octaves = Math.floor(i / notes.length);
  return notes[i % notes.length] + octaves * 12;
}

/**
 * Reads a melody bar (8 eighth notes) into notes with lengths, in eighths.
 * 'C5 - - .' → one C5 lasting 3 eighths, then a rest.
 */
export function readMelody(bar: string[]): { step: number; midi: number; length: number }[] {
  const out: { step: number; midi: number; length: number }[] = [];
  bar.forEach((token, i) => {
    if (token === '-' && out.length && out[out.length - 1].step + out[out.length - 1].length === i) {
      out[out.length - 1].length++;
      return;
    }
    const midi = noteNumber(token);
    if (midi !== null) out.push({ step: i, midi, length: 1 });
  });
  return out;
}
