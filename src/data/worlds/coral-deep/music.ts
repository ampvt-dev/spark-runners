/**
 * MUSIC: Coral Deep's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Bouncy and bubbly on the reef, dreamy in the kelp, a jaunty sea tune over
 * the shipwrecks, and a slow, deep march down into the trench.
 *
 *   coral-deep   Glow Reef (level 1)
 *   kelp-forest  Kelp Forest (level 2) and the Pearl Grotto (secret)
 *   shipwreck    Shipwreck Shoals (level 3)
 *   trench       The Bubbling Vents (level 4), a slow, deep march
 *   dredger      the Tide Dredger's boss fight
 */
import { bars, type Song } from '../../musicKit';

export const CORAL_DEEP_SONGS: Song[] = [
  {
    id: 'coral-deep',
    name: 'Reef Run',
    bpm: 126,
    bass: 'walk',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: ['F', 'Dm', 'Bb', 'C'],
        melody: bars('F5 - A5 - C6 - A5 G5', 'F5 - D5 - A4 - D5 -', 'Bb4 - D5 - F5 - G5 A5', 'G5 - - - E5 - C5 -'),
      },
      B: {
        chords: ['Bb', 'C', 'Am', 'Dm'],
        melody: bars('D6 - C6 - Bb5 - A5 -', 'G5 - A5 - C6 - - .', 'A5 - G5 - F5 - E5 F5', 'D5 - - - . . . .'),
      },
      C: {
        chords: ['Gm7', 'C7', 'Fmaj7', 'F'],
        melody: bars('G5 - Bb5 - D6 - C6 Bb5', 'C6 - - - E5 - G5 -', 'A5 - - - C6 - A5 -', 'F5 - - - . . . .'),
      },
    },
  },
  {
    id: 'kelp-forest',
    name: 'Kelp Sway',
    bpm: 104,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Em7', 'Cmaj7', 'Am7', 'B7'],
        melody: bars('E5 - G5 - B5 - - .', 'C6 - B5 - G5 - E5 -', 'A5 - - - C6 - B5 A5', 'F#5 - - - D#5 - B4 -'),
      },
      B: {
        chords: ['Gmaj7', 'Dmaj7', 'Cmaj7', 'B7'],
        melody: bars('B5 - - - D6 - B5 -', 'A5 - - - F#5 - D5 -', 'E5 - G5 - B5 - A5 G5', 'F#5 - - - - - . .'),
      },
    },
  },
  {
    id: 'shipwreck',
    name: 'Sunken Ship Shuffle',
    bpm: 144,
    bass: 'gallop',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'C', 'Bb', 'A'],
        melody: bars('D5 - F5 - A5 - G5 F5', 'E5 - C5 - G5 - E5 -', 'F5 - D5 - Bb4 - D5 F5', 'E5 - - - C#5 - A4 -'),
      },
      B: {
        chords: ['Gm', 'Dm', 'Bb', 'A7'],
        melody: bars('G5 - Bb5 - D6 - C6 Bb5', 'A5 - F5 - D5 - F5 A5', 'Bb5 - A5 - G5 - F5 E5', 'C#5 - - - E5 - A5 -'),
      },
      C: {
        chords: ['F', 'C', 'Dm', 'Dm'],
        melody: bars('A5 - - - C6 - - -', 'G5 - - - E5 - - -', 'F5 - E5 - D5 - - -', 'D5 - - - . . . .'),
      },
    },
  },
  {
    id: 'trench',
    name: 'Down in the Trench',
    bpm: 116,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Cm', 'Cm', 'Ab', 'G'],
        melody: bars('G4 . G4 . C5 - Eb5 -', 'D5 - C5 - G4 - - .', 'Ab4 . Ab4 . C5 - F5 -', 'D5 - - - B4 - G4 -'),
      },
      B: {
        chords: ['Fm', 'Cm', 'Ab', 'G7'],
        melody: bars('F5 - Ab5 - G5 - F5 -', 'Eb5 - G5 - C6 - - .', 'Ab5 - G5 - F5 - Eb5 D5', 'B4 - - - D5 - G5 -'),
      },
    },
  },
  {
    id: 'dredger',
    name: 'Tide Dredger',
    bpm: 162,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Gm', 'Bb', 'Cm', 'D'],
        melody: bars('D5 G5 Bb5 G5 D6 - Bb5 -', 'F5 Bb5 D6 Bb5 F6 - D6 -', 'Eb6 - D6 C6 G5 - C6 -', 'D6 - A5 - F#5 - D5 -'),
      },
      B: {
        chords: ['Eb', 'F', 'Gm', 'Gm'],
        melody: bars('G5 - Bb5 - Eb6 - - .', 'F5 - A5 - C6 - - .', 'D6 - C6 - Bb5 - A5 -', 'G5 - - - - - . .'),
      },
    },
  },
];
