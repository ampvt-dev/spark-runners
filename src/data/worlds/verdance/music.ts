/**
 * MUSIC: Verdance's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Warmer and bouncier than Frostline: sunny major chords for the jungle,
 * and a stiff, plinky march for Null's tidy hedges and his cube factory.
 *
 *   verdance      Canopy Run (level 1), a happy jungle hop
 *   falls         Waterfall Gorge (level 2) and Glowcap Grotto (secret), flowing
 *   hedge-maze    The Hedge Maze (level 3), a neat little robot march
 *   cube-factory  The Cube Factory (level 4), clanky and serious
 *   logger        the Logger Walker's boss fight
 */
import { bars, type Song } from '../../musicKit';

export const VERDANCE_SONGS: Song[] = [
  {
    id: 'verdance',
    name: 'Jungle Hop',
    bpm: 128,
    bass: 'octave',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: ['G', 'F', 'C', 'G'],
        melody: bars('G4 . B4 D5 - B4 D5 -', 'F5 - E5 D5 C5 - A4 -', 'E5 - G5 - C6 - B5 A5', 'G5 - - - D5 - . .'),
      },
      B: {
        chords: ['Em', 'C', 'D', 'G'],
        melody: bars('B5 - A5 G5 E5 - G5 -', 'E5 - C5 - G5 - E5 -', 'F#5 - A5 - D6 - C6 A5', 'B5 - - - G5 - . .'),
      },
      C: {
        chords: ['C', 'D', 'Em', 'F'],
        melody: bars('E5 - - G5 - - C6 -', 'D5 - - F#5 - - A5 -', 'B5 - G5 - E5 - G5 -', 'F5 - A5 - C6 - - -'),
      },
    },
  },
  {
    id: 'falls',
    name: 'Waterfall Gorge',
    bpm: 104,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Emaj7', 'C#m7', 'Amaj7', 'B'],
        melody: bars('G#5 - B5 - E6 - D#6 B5', 'C#6 - - - G#5 - E5 -', 'A5 - C#6 - E6 - C#6 A5', 'B5 - - - F#5 - D#5 -'),
      },
      B: {
        chords: ['F#m7', 'G#m7', 'Amaj7', 'B'],
        melody: bars('F#5 - A5 - C#6 - B5 A5', 'G#5 - B5 - D#6 - - .', 'E6 - C#6 - A5 - B5 C#6', 'B5 - - - - - . .'),
      },
    },
  },
  {
    id: 'hedge-maze',
    name: 'Hedge Maze',
    bpm: 144,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'C', 'A', 'B'],
    parts: {
      A: {
        chords: ['Am', 'Dm', 'E', 'Am'],
        melody: bars('A4 . C5 . E5 . A5 .', 'F5 . E5 . D5 . F5 .', 'E5 . G#5 . B5 . G#5 E5', 'A5 - . . E5 . . .'),
      },
      B: {
        chords: ['F', 'G', 'Em', 'Am'],
        melody: bars('C6 . A5 . F5 . A5 .', 'B5 . G5 . D5 . G5 .', 'E5 . G5 . B5 . G5 .', 'A5 - - - . . . .'),
      },
      C: {
        chords: ['Dm', 'Am', 'Bdim', 'E'],
        melody: bars('D5 D5 F5 . A5 . F5 .', 'E5 E5 A5 . C6 . A5 .', 'B4 . D5 . F5 . D5 .', 'E5 - - - G#4 - - -'),
      },
    },
  },
  {
    id: 'cube-factory',
    name: 'The Cube Factory',
    bpm: 120,
    bass: 'pulse',
    arp: 'updown',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Cm', 'Ab', 'Bb', 'G'],
        melody: bars('C5 - - Eb5 - - G5 -', 'Ab5 - - G5 - - Eb5 -', 'F5 - - D5 - - Bb4 -', 'B4 - - - D5 - G4 -'),
      },
      B: {
        chords: ['Fm', 'Cm', 'Ab', 'G7'],
        melody: bars('F5 - Ab5 - C6 - Ab5 -', 'G5 - Eb5 - C5 - Eb5 -', 'Ab5 - - G5 F5 - Eb5 -', 'D5 - - - B4 - - -'),
      },
    },
  },
  {
    id: 'logger',
    name: 'Logger Walker',
    bpm: 158,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'D', 'B'],
        melody: bars('E5 - E5 G5 B5 - A5 G5', 'G5 - E5 - C5 - E5 -', 'F#5 - A5 - D6 - C6 A5', 'B5 - - - D#5 - F#5 -'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'B7'],
        melody: bars('A5 - C6 - E6 - D6 C6', 'B5 - G5 - E5 - G5 B5', 'C6 - B5 - A5 - G5 E5', 'F#5 - D#5 - B4 - - -'),
      },
    },
  },
];
