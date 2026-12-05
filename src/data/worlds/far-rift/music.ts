/**
 * MUSIC: the Far Rift's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Spooky-silly space music: minor chords, twinkly arpeggios that skip about
 * like a glitchy TV, and a few odd notes that sound "off" on purpose.
 * Never scary: think a haunted house ride made of tin foil.
 *
 *   far-rift      The Tear (level 1), floaty and curious
 *   channel-snow  Channel Snow (level 2), fast and fizzy
 *   buffer-zone   Buffer Zone (level 3), stop-start, like something loading
 *   the-signal    The Signal (level 4), a slow, big march toward the end
 *   static-prime  Static Prime's boss fight: loud, heroic, and a little bit silly
 */
import { bars, type Song } from '../../musicKit';

export const FAR_RIFT_SONGS: Song[] = [
  {
    id: 'far-rift',
    name: 'Into the Tear',
    bpm: 112,
    bass: 'pulse',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B'],
    parts: {
      A: {
        chords: ['Em', 'Cmaj7', 'Am7', 'B7'],
        melody: bars('E5 - G5 - B5 - . A5', 'G5 - E5 - C5 - . .', 'A4 - C5 - E5 - G5 F#5', 'D#5 - - - B4 - . .'),
      },
      B: {
        chords: ['Cmaj7', 'D', 'Bm', 'Em'],
        melody: bars('G5 - E5 - G5 - C6 -', 'A5 - F#5 - D5 - . .', 'B5 - F#5 - D5 - B4 -', 'E5 - - - - - . .'),
      },
      C: {
        chords: ['Am', 'Em', 'F', 'B7'],
        melody: bars('C6 - B5 A5 - . E5 -', 'G5 - - E5 - . B4 -', 'A5 - C6 - F5 - A5 -', 'B5 - - - D#5 - F#5 -'),
      },
    },
  },
  {
    id: 'channel-snow',
    name: 'Channel Snow',
    bpm: 140,
    bass: 'gallop',
    arp: 'up',
    drums: 'fast',
    loop: true,
    order: ['A', 'B', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Dm', 'Bb', 'C', 'A7'],
        melody: bars('D5 F5 A5 - D6 - A5 -', 'Bb5 - F5 - D5 - F5 -', 'G5 - E5 - C5 E5 G5 -', 'A5 - - - C#5 - E5 -'),
      },
      B: {
        chords: ['Gm', 'Dm', 'Bb', 'A'],
        melody: bars('G5 - Bb5 - D6 - C6 Bb5', 'A5 - F5 - D5 - . .', 'F5 - Bb5 - D6 - F6 -', 'E6 - - - C#6 - A5 -'),
      },
      C: {
        chords: ['Dm', 'C', 'Bb', 'A7'],
        melody: bars('A5 A5 . A5 D6 - . .', 'G5 G5 . G5 C6 - . .', 'F5 F5 . F5 Bb5 - A5 G5', 'A5 - - - - - . .'),
      },
    },
  },
  {
    id: 'buffer-zone',
    name: 'Please Wait',
    bpm: 100,
    bass: 'walk',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Am', 'Am', 'Fmaj7', 'E7'],
        melody: bars('A4 . A4 . C5 . E5 .', 'A5 - - - . . . .', 'F5 . A5 . C6 . E5 .', 'G#5 - - - E5 - . .'),
      },
      B: {
        chords: ['Dm7', 'G7', 'Cmaj7', 'E7'],
        melody: bars('D5 - F5 - A5 - C6 -', 'B5 - G5 - F5 - D5 -', 'E5 - G5 - B5 - - .', 'G#5 - B5 - E6 - - -'),
      },
    },
  },
  {
    id: 'the-signal',
    name: 'The Signal',
    bpm: 96,
    bass: 'octave',
    arp: 'updown',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Cm', 'Ab', 'Eb', 'G'],
        melody: bars('C5 - Eb5 - G5 - - .', 'Ab5 - G5 - Eb5 - C5 -', 'Bb4 - Eb5 - G5 - Bb5 -', 'B4 - - - D5 - G5 -'),
      },
      B: {
        chords: ['Fm', 'Cm', 'Ab', 'G7'],
        melody: bars('F5 - Ab5 - C6 - - .', 'Eb6 - D6 - C6 - G5 -', 'Ab5 - C6 - Eb6 - D6 C6', 'B5 - - - G5 - . .'),
      },
      C: {
        chords: ['Ab', 'Bb', 'Cm', 'G'],
        melody: bars('C6 - - Bb5 Ab5 - - .', 'D6 - - C6 Bb5 - - .', 'Eb6 - D6 - C6 - G5 -', 'G5 - - - - - . .'),
      },
    },
  },
  {
    id: 'static-prime',
    name: 'Static Prime',
    bpm: 150,
    bass: 'gallop',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'C', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'D', 'B7'],
        melody: bars('E5 - B5 - E6 - D6 B5', 'C6 - G5 - E5 - G5 -', 'F#5 - A5 - D6 - C6 A5', 'B5 - - - D#6 - B5 -'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'D'],
        melody: bars('A5 - C6 - E6 - D6 C6', 'B5 - G5 - E5 - G5 -', 'C6 - E6 - G6 - E6 C6', 'D6 - - - F#6 - D6 -'),
      },
      C: {
        chords: ['Em', 'Em', 'C', 'B'],
        melody: bars('E6 . E6 . E6 . D6 B5', 'E6 - - - . . . .', 'G6 . G6 . E6 . C6 .', 'B5 - - - D#6 - F#6 -'),
      },
    },
  },
];
