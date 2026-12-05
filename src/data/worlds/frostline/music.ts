/**
 * MUSIC: Frostline's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Colder and sparklier than Rustfall: more minor-seventh chords, more
 * high arpeggios, like icicles ringing.
 *
 *   frostline     Crackle Plains (level 1)
 *   frost-lake    Frozen Lake (level 2) and the Crystal Cave (secret)
 *   blizzard      Whiteout (level 3), fast and stormy
 *   ice-fortress  The Ice Fortress (level 4), a slow, cold march
 *   cryo          the Cryo Sentinel's boss fight
 */
import { bars, type Song } from '../../musicKit';

export const FROSTLINE_SONGS: Song[] = [
  {
    id: 'frostline',
    name: 'Snowfield Run',
    bpm: 132,
    bass: 'octave',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: ['Em', 'Cmaj7', 'G', 'D'],
        melody: bars('B4 - E5 - G5 - F#5 E5', 'E5 - - - B4 - C5 -', 'D5 - G5 - B5 - A5 G5', 'F#5 - - - D5 - . .'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'B7'],
        melody: bars('A5 - G5 - E5 - C5 -', 'B4 - E5 - G5 - - .', 'C6 - B5 - A5 - G5 E5', 'F#5 - - - D#5 - B4 -'),
      },
      C: {
        chords: ['C', 'D', 'Em', 'Em'],
        melody: bars('E5 - - - G5 - - -', 'F#5 - - - A5 - - -', 'B5 - - - - - G5 -', 'E5 - - - . . . .'),
      },
    },
  },
  {
    id: 'frost-lake',
    name: 'Northern Lights',
    bpm: 112,
    bass: 'walk',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Dmaj7', 'Bm7', 'Gmaj7', 'A7'],
        melody: bars('F#5 - A5 - C#6 - A5 -', 'B5 - - - F#5 - D5 -', 'G5 - B5 - D6 - B5 -', 'A5 - - - E5 - C#5 -'),
      },
      B: {
        chords: ['Em7', 'F#m7', 'Gmaj7', 'A7'],
        melody: bars('E5 - G5 - B5 - - .', 'A5 - F#5 - C#5 - - .', 'D5 - F#5 - B5 - A5 G5', 'A5 - - - - - . .'),
      },
    },
  },
  {
    id: 'blizzard',
    name: 'Whiteout Rush',
    bpm: 154,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Fm', 'Db', 'Eb', 'C'],
        melody: bars('F5 . F5 Ab5 C6 - Bb5 Ab5', 'Ab5 - F5 - Db5 - F5 -', 'G5 - Bb5 - Eb6 - Db6 C6', 'C6 - - - E5 - G5 -'),
      },
      B: {
        chords: ['Bbm', 'Fm', 'Db', 'C'],
        melody: bars('Bb5 - Db6 - C6 - Bb5 Ab5', 'Ab5 - F5 - C5 - F5 Ab5', 'Db6 - C6 - Bb5 - Ab5 F5', 'G5 - - - E5 - C5 -'),
      },
    },
  },
  {
    id: 'ice-fortress',
    name: 'Fortress of Ice',
    bpm: 118,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Bm', 'G', 'Em', 'F#'],
        melody: bars('B4 - - - D5 - C#5 B4', 'G4 - - - B4 - D5 -', 'E5 - D5 - C#5 - B4 -', 'A#4 - - - C#5 - - -'),
      },
      B: {
        chords: ['Bm', 'A', 'G', 'F#'],
        melody: bars('F#5 - - E5 D5 - - -', 'E5 - - D5 C#5 - - -', 'D5 - C#5 - B4 - G4 -', 'A#4 - - - F#4 - - -'),
      },
    },
  },
  {
    id: 'cryo',
    name: 'Cryo Sentinel',
    bpm: 160,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Am', 'F', 'G', 'E'],
        melody: bars('A5 - A5 - C6 - B5 A5', 'A5 - F5 - C5 - F5 -', 'G5 - B5 - D6 - C6 B5', 'B5 - - - G#5 - E5 -'),
      },
      B: {
        chords: ['Dm', 'Am', 'F', 'E7'],
        melody: bars('D6 - C6 - A5 - F5 -', 'E5 - A5 - C6 - E6 -', 'F6 - E6 - D6 - C6 -', 'B5 - G#5 - E5 - B4 -'),
      },
    },
  },
];
