/**
 * MUSIC: every song in the game, written as notes. Edit away!
 *
 * The game plays these with a little built-in synthesizer (src/game/music.ts),
 * like an old game console. When the designer delivers a real music file
 * (named music-<id>.mp3, see ASSETS.md), the game plays that instead.
 *
 * How a song is written:
 *   - A song is made of PARTS. Each part is 4 bars long.
 *   - `chords`: one chord per bar. The bass and the sparkly arpeggio
 *     play these by themselves. 'Am' = A minor, 'F' = F major, 'G7', 'Dm7',
 *     'Fmaj7', 'Esus4', 'Bdim' all work too.
 *   - `melody`: one line per bar, 8 notes per bar (eighth notes).
 *       'C5' plays C in octave 5     '-' holds the note before it longer
 *       '.' is a rest (silence)      'F#4' and 'Bb4' are sharps and flats
 *   - `order`: which parts to play, in order. Then it loops back to the start.
 */
import { BASS_STYLES, ARP_STYLES, DRUM_STYLES } from '../systems/notes';

export interface SongPart {
  chords: string[]; // 4 chords, one per bar
  melody: string[][]; // 4 bars of 8 notes
}

export interface Song {
  id: string;
  name: string;
  bpm: number; // beats per minute: how fast
  bass: keyof typeof BASS_STYLES;
  arp: keyof typeof ARP_STYLES;
  drums: keyof typeof DRUM_STYLES;
  parts: Record<string, SongPart>;
  order: string[];
  loop: boolean;
}

/** Splits 'A4 . C5 . E5 - D5 C5' into notes, so bars are quick to type. */
const bar = (notes: string): string[] => notes.trim().split(/\s+/);
const bars = (...lines: string[]) => lines.map(bar);

export const SONGS: Song[] = [
  {
    id: 'title',
    name: 'Spark Runners Theme',
    bpm: 116,
    bass: 'pulse',
    arp: 'updown',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['C', 'G', 'Am', 'F'],
        melody: bars('G4 - C5 - E5 - G5 -', 'G5 - F5 E5 D5 - B4 -', 'C5 - E5 - A5 - G5 E5', 'F5 - - - E5 - D5 -'),
      },
      B: {
        chords: ['F', 'G', 'Em', 'Am'],
        melody: bars('A5 - G5 F5 C5 - F5 -', 'G5 - - - D5 - G5 -', 'E5 - D5 - B4 - E5 -', 'A5 - - - G5 - - -'),
      },
      C: {
        chords: ['F', 'G', 'C', 'C'],
        melody: bars('F5 - A5 - C6 - A5 -', 'B5 - - - G5 - D5 -', 'E5 - - - - - - -', '. . . . . . . .'),
      },
    },
  },
  {
    id: 'hangar',
    name: 'Workbench Groove',
    bpm: 96,
    bass: 'walk',
    arp: 'chord',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Fmaj7', 'Dm7', 'Gm7', 'C7'],
        melody: bars('A4 - C5 - E5 - - .', 'D5 - C5 - A4 - - .', 'Bb4 - D5 - F5 - E5 D5', 'E5 - - - G4 - . .'),
      },
      B: {
        chords: ['Bbmaj7', 'Am7', 'Gm7', 'C7'],
        melody: bars('D5 - F5 - A5 - - .', 'G5 - E5 - C5 - - .', 'Bb4 - A4 - G4 - F4 G4', 'C5 - - - - - . .'),
      },
    },
  },
  {
    id: 'rustfall',
    name: 'Junkyard Dash',
    bpm: 140,
    bass: 'octave',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A', 'A'],
    parts: {
      A: {
        chords: ['Am', 'F', 'G', 'Am'],
        melody: bars('A4 . C5 . E5 - D5 C5', 'A4 - - . F4 A4 C5 -', 'B4 - D5 - G5 - F5 E5', 'E5 - - - . . A4 B4'),
      },
      B: {
        chords: ['Dm', 'Am', 'F', 'E'],
        melody: bars('D5 - F5 - A5 - G5 F5', 'E5 - C5 - A4 - C5 E5', 'F5 - E5 - D5 - C5 D5', 'E5 - - - G#4 - B4 -'),
      },
      C: {
        chords: ['F', 'G', 'Em', 'Am'],
        melody: bars('C5 - - - D5 - - -', 'D5 - - - B4 - G4 -', 'E5 - - - G5 - - -', 'A5 - - - - - . .'),
      },
    },
  },
  {
    id: 'canyon',
    name: 'Canyon Echo',
    bpm: 128,
    bass: 'gallop',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'Bb', 'C', 'Dm'],
        melody: bars('D5 - - A4 D5 - E5 F5', 'F5 - - D5 Bb4 - - -', 'C5 - E5 - G5 - F5 E5', 'D5 - - - - - . .'),
      },
      B: {
        chords: ['Gm', 'Dm', 'Bb', 'A'],
        melody: bars('G5 - - F5 D5 - Bb4 -', 'A4 - - - F5 - E5 D5', 'D5 - F5 - Bb5 - A5 G5', 'A5 - - - C#5 - E5 -'),
      },
    },
  },
  {
    id: 'storm',
    name: 'Sandstorm Sprint',
    bpm: 150,
    bass: 'octave',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'D', 'Em'],
        melody: bars('E5 . E5 G5 B5 - A5 G5', 'G5 - E5 - C5 - E5 -', 'F#5 - A5 - D6 - C6 B5', 'B5 - - - E5 - F#5 G5'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'B'],
        melody: bars('A5 - C6 - B5 - A5 G5', 'G5 - E5 - B4 - E5 G5', 'C6 - B5 - A5 - G5 E5', 'F#5 - - - D#5 - B4 -'),
      },
    },
  },
  {
    id: 'den',
    name: 'Into the Den',
    bpm: 120,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Cm', 'Ab', 'Fm', 'G'],
        melody: bars('C5 - - - Eb5 - D5 C5', 'Ab4 - - - C5 - Eb5 -', 'F5 - Eb5 - D5 - C5 -', 'B4 - - - D5 - - -'),
      },
      B: {
        chords: ['Cm', 'Bb', 'Ab', 'G'],
        melody: bars('G5 - - F5 Eb5 - - -', 'F5 - - Eb5 D5 - - -', 'Eb5 - D5 - C5 - Ab4 -', 'B4 - - - G4 - - -'),
      },
    },
  },
  {
    id: 'boss',
    name: 'Big Robot Trouble',
    bpm: 156,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Gm', 'Eb', 'F', 'D'],
        melody: bars('G5 - G5 - Bb5 - A5 G5', 'G5 - Eb5 - Bb4 - Eb5 -', 'F5 - A5 - C6 - Bb5 A5', 'A5 - - - F#5 - D5 -'),
      },
      B: {
        chords: ['Cm', 'Gm', 'Eb', 'D'],
        melody: bars('C6 - Bb5 - G5 - Eb5 -', 'D5 - G5 - Bb5 - D6 -', 'Eb6 - D6 - C6 - Bb5 -', 'A5 - F#5 - D5 - A4 -'),
      },
    },
  },
  {
    id: 'victory',
    name: 'Level Clear!',
    bpm: 140,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: false,
    order: ['A'],
    parts: {
      A: {
        chords: ['C', 'F', 'G', 'C'],
        melody: bars('C5 E5 G5 C6 - - G5 C6', 'A5 - F5 - C6 - A5 -', 'B5 - G5 - D6 - B5 -', 'C6 - - - - - . .'),
      },
    },
  },
];
