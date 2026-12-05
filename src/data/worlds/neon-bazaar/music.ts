/**
 * MUSIC: Neon Bazaar's songs, written as notes for the built-in synthesizer.
 * (How to write a song: see the top of src/data/music.ts.)
 *
 * Night-market city pop: jazzy seventh chords, bouncy bass and syncopated
 * tunes, like a shopping street that never closes.
 *
 *   neon-bazaar    Rooftop Run (level 1)
 *   bazaar-lanes   Market Lanes (level 2) and the Secret Shop (secret)
 *   midnight-sale  Midnight Madness (level 3), fast and frantic
 *   billboard-sky  Billboard Sky (level 4), a big march over the city
 *   ad-bot         the Ad-Bot Blimp's boss fight: a catchy advert jingle, gone wrong
 */
import { bars, type Song } from '../../musicKit';

export const NEON_BAZAAR_SONGS: Song[] = [
  {
    id: 'neon-bazaar',
    name: 'Night Market Hustle',
    bpm: 128,
    bass: 'octave',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: ['Am7', 'Dm7', 'G', 'Cmaj7'],
        melody: bars('E5 - G5 A5 - . C6 -', 'A5 - G5 - F5 - D5 -', 'B4 - D5 - G5 - F5 E5', 'E5 - - - . . G4 -'),
      },
      B: {
        chords: ['Fmaj7', 'Em7', 'Dm7', 'E7'],
        melody: bars('A5 - C6 - B5 A5 - .', 'G5 - E5 - B4 - E5 -', 'F5 - A5 - D6 - C6 B5', 'G#5 - - - E5 - . .'),
      },
      C: {
        chords: ['Dm7', 'G', 'Cmaj7', 'Am7'],
        melody: bars('D5 - F5 - A5 - C6 -', 'B5 - - G5 - - D5 -', 'E5 - G5 - B5 - - .', 'A5 - - - - - . .'),
      },
    },
  },
  {
    id: 'bazaar-lanes',
    name: 'Haggle Shuffle',
    bpm: 108,
    bass: 'walk',
    arp: 'chord',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Dm7', 'G7', 'Dm7', 'G7'],
        melody: bars('D5 - F5 G5 A5 - . .', 'B5 - A5 - G5 - F5 -', 'D5 - F5 - A5 - C6 A5', 'B5 - - - G5 - . .'),
      },
      B: {
        chords: ['Bbmaj7', 'Am7', 'Gm7', 'A7'],
        melody: bars('F5 - A5 - D6 - C6 -', 'E5 - C5 - A4 - - .', 'D5 - F5 - Bb5 - A5 G5', 'A5 - - - C#5 - E5 -'),
      },
    },
  },
  {
    id: 'midnight-sale',
    name: 'Midnight Madness',
    bpm: 156,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Em', 'Em', 'C', 'D'],
        melody: bars('B4 B4 E5 - B4 B4 F#5 -', 'B4 B4 G5 - F#5 E5 D5 -', 'C5 - E5 - G5 - E5 C5', 'D5 - F#5 - A5 - F#5 D5'),
      },
      B: {
        chords: ['Am', 'D', 'G', 'B7'],
        melody: bars('A5 - - G5 E5 - C5 -', 'D5 - F#5 - A5 - - .', 'G5 - - F#5 D5 - B4 -', 'D#5 - F#5 - B5 - A5 F#5'),
      },
    },
  },
  {
    id: 'billboard-sky',
    name: 'Billboard Sky',
    bpm: 120,
    bass: 'pulse',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Cm', 'Fm', 'Bb', 'Eb'],
        melody: bars('G4 C5 Eb5 G5 - - F5 Eb5', 'F5 - - - C5 - Ab4 -', 'Bb4 D5 F5 Bb5 - - Ab5 G5', 'G5 - - - Eb5 - - .'),
      },
      B: {
        chords: ['Ab', 'Bb', 'G', 'G'],
        melody: bars('C6 - Ab5 - Eb5 - C5 -', 'D5 - F5 - Bb5 - D6 -', 'B5 - - - G5 - D5 -', 'B4 - D5 - G5 - - .'),
      },
    },
  },
  {
    id: 'ad-bot',
    name: 'Ad-Bot Blimp',
    bpm: 162,
    bass: 'gallop',
    arp: 'updown',
    drums: 'fast',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'B', 'B'],
    parts: {
      A: {
        chords: ['Gm', 'Eb', 'Bb', 'F'],
        melody: bars('D5 G5 - D5 Bb5 - A5 -', 'G5 - Eb5 F5 G5 - . .', 'F5 Bb5 - F5 D6 - C6 -', 'Bb5 - A5 - F5 - . .'),
      },
      B: {
        chords: ['Cm', 'Gm', 'Eb', 'D'],
        melody: bars('Eb5 - G5 - C6 - Eb6 D6', 'D6 - Bb5 - G5 - D5 -', 'Eb5 - G5 - Bb5 - Eb6 -', 'D6 - - - A5 - F#5 -'),
      },
    },
  },
];
