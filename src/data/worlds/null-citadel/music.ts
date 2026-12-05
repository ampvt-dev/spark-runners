/**
 * MUSIC: the Null Citadel's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Clockwork music: neat, tidy, staccato notes with little gaps between them,
 * like a ticking clock, then BIG for the final fight.
 *
 *   null-citadel    Polished Halls (level 1): a neat, stately march
 *   conveyor-works  Conveyor Works (level 2): busy machines, rattling along
 *   clock-tower     The Clock Tower (level 3): tick, tock, a little mysterious
 *   throne-room     The Throne Room (level 4): a grand royal march
 *   emperor-null    the final fight with Emperor Null: fast, heroic, and huge
 */
import { bars, type Song } from '../../musicKit';

export const NULL_CITADEL_SONGS: Song[] = [
  {
    id: 'null-citadel',
    name: 'Polished Halls',
    bpm: 118,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'Gm', 'C', 'F'],
        melody: bars('D5 . F5 . A5 . F5 .', 'G5 . Bb5 . D6 - C6 .', 'E5 . G5 . C6 . G5 .', 'A5 - - - F5 . . .'),
      },
      B: {
        chords: ['Bb', 'C', 'Am', 'Dm'],
        melody: bars('F5 - D5 - Bb4 - D5 -', 'E5 - G5 - C6 - - .', 'A5 . G5 . E5 . C5 .', 'D5 - - - . . . .'),
      },
    },
  },
  {
    id: 'conveyor-works',
    name: 'Conveyor Works',
    bpm: 136,
    bass: 'octave',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'D', 'Bm'],
        melody: bars('E5 E5 . E5 G5 . E5 .', 'C5 C5 . C5 E5 . G5 .', 'D5 D5 . D5 F#5 . A5 .', 'B4 - D5 - F#5 - B5 -'),
      },
      B: {
        chords: ['C', 'D', 'Em', 'Em'],
        melody: bars('G5 - E5 - C5 - E5 G5', 'A5 - F#5 - D5 - F#5 A5', 'B5 - - G5 E5 - B4 -', 'E5 - - - . . . .'),
      },
    },
  },
  {
    id: 'clock-tower',
    name: 'Tick-Tock Tower',
    bpm: 104,
    bass: 'walk',
    arp: 'chord',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Am', 'Esus4', 'Am', 'E7'],
        melody: bars('A5 . E5 . A5 . E5 .', 'B5 . E5 . B5 . E5 .', 'C6 - B5 A5 E5 - C5 -', 'B4 - - - G#4 - . .'),
      },
      B: {
        chords: ['F', 'G', 'C', 'E7'],
        melody: bars('A5 - C6 - F5 - A5 -', 'B5 - D6 - G5 - B5 -', 'C6 - - - G5 - E5 -', 'G#5 - - - B5 - . .'),
      },
    },
  },
  {
    id: 'throne-room',
    name: 'The Throne Room',
    bpm: 112,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Cm', 'Ab', 'Eb', 'G'],
        melody: bars('C5 - - G4 C5 - Eb5 -', 'Ab5 - - G5 F5 - Eb5 -', 'G5 - - F5 Eb5 - Bb4 -', 'D5 - - - G5 - - .'),
      },
      B: {
        chords: ['Fm', 'Cm', 'Ab', 'G7'],
        melody: bars('F5 - Ab5 - C6 - Ab5 -', 'G5 - Eb5 - C5 - Eb5 -', 'Ab5 - C6 - Eb6 - C6 -', 'B5 - - - D6 - - .'),
      },
    },
  },
  {
    id: 'emperor-null',
    name: 'Emperor Null',
    bpm: 160,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'Bb', 'C', 'A7'],
        melody: bars('D5 F5 A5 - D6 - A5 -', 'Bb5 - A5 - F5 - D5 -', 'C5 E5 G5 - C6 - G5 -', 'A5 - G5 - E5 - C#5 -'),
      },
      B: {
        chords: ['Dm', 'Gm', 'Bb', 'A'],
        melody: bars('F5 - - E5 D5 - A4 -', 'Bb4 - D5 - G5 - Bb5 -', 'A5 - - G5 F5 - D5 -', 'E5 - - - C#5 - E5 -'),
      },
      C: {
        // The heroic bit: we're winning!
        chords: ['F', 'C', 'Bb', 'C'],
        melody: bars('A5 - - - C6 - A5 -', 'G5 - - - E5 - C5 -', 'D5 - F5 - Bb5 - D6 -', 'C6 - - - - - . .'),
      },
    },
  },
];
