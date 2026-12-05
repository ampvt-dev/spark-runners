/**
 * MUSIC: the Junk Dimension's songs, written as notes for the built-in
 * synthesizer. (How to write a song: see the top of src/data/music.ts.)
 *
 * A bit wonky and playful, like a toy box tipped over:
 *   junk-dimension  The Lost Sock Nebula: a floaty, curious tune
 *   junk-drawer     The Odd Sock Drawer and the Lost and Found: a fast scrap rush
 *   junk-night      Topsy-Turvy Night: sneaky and silly, in a minor key
 *   lintsalot       Sir Lintsalot's boss fight: big, fast and heroic
 */
import { bars, type Song } from '../../musicKit';

export const JUNK_DIMENSION_SONGS: Song[] = [
  {
    id: 'junk-dimension',
    name: 'Odd Sock Nebula',
    bpm: 128,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: ['C', 'Am', 'F', 'G7'],
        melody: bars('E5 - G5 - C6 - B5 A5', 'A5 - E5 - C5 - E5 -', 'F5 - A5 - C6 - D6 C6', 'B5 - - - G5 - D5 -'),
      },
      B: {
        chords: ['F', 'G', 'Em', 'Am'],
        melody: bars('A5 - G5 - F5 - E5 F5', 'G5 - - - D5 - G5 -', 'E5 - G5 - B5 - G5 E5', 'A5 - - - . . . .'),
      },
      C: {
        chords: ['Dm7', 'G7', 'Cmaj7', 'C'],
        melody: bars('D5 F5 A5 - C6 - A5 -', 'B5 - G5 - F5 - D5 -', 'E5 - G5 - B5 - - -', 'C6 - - - . . . .'),
      },
    },
  },
  {
    id: 'junk-drawer',
    name: 'Scrap Rush',
    bpm: 150,
    bass: 'octave',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['G', 'Em', 'C', 'D'],
        melody: bars('G5 - B5 - D6 - B5 G5', 'E5 - G5 - B5 - G5 -', 'C6 - B5 - A5 - G5 E5', 'F#5 - - - A5 - D5 -'),
      },
      B: {
        chords: ['C', 'D', 'Bm', 'Em'],
        melody: bars('E6 - D6 - C6 - B5 -', 'A5 - F#5 - D5 - - .', 'B5 - A5 - G5 - F#5 G5', 'E5 - - - . . . .'),
      },
    },
  },
  {
    id: 'junk-night',
    name: 'Topsy-Turvy Night',
    bpm: 112,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'Bb', 'Gm', 'A7'],
        melody: bars('A4 - D5 - F5 - E5 D5', 'F5 - D5 - Bb4 - - .', 'G4 - Bb4 - D5 - C5 Bb4', 'A4 - - - C#5 - E5 -'),
      },
      B: {
        chords: ['F', 'C', 'Bb', 'A'],
        melody: bars('C6 - A5 - F5 - A5 -', 'G5 - E5 - C5 - - .', 'D5 - F5 - Bb5 - A5 G5', 'A5 - - - . . . .'),
      },
    },
  },
  {
    id: 'lintsalot',
    name: 'Sir Lintsalot',
    bpm: 158,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'Am', 'B7'],
        melody: bars('E5 G5 B5 G5 E6 - B5 -', 'C6 - G5 - E5 - G5 C6', 'A5 - C6 - E6 - D6 C6', 'B5 - - - D#5 - F#5 -'),
      },
      B: {
        chords: ['C', 'D', 'G', 'B'],
        melody: bars('G5 - C6 - E6 - - .', 'F#5 - A5 - D6 - - .', 'G5 - B5 - D6 - B5 -', 'D#6 - - - B5 - . .'),
      },
    },
  },
];
