import { describe, expect, it } from 'vitest';
import { chordNotes, chordTone, noteFrequency, noteNumber, readMelody } from '../src/systems/notes';
import { SONGS } from '../src/data/music';

describe('notes', () => {
  it('knows how fast notes vibrate', () => {
    expect(noteFrequency('A4')).toBeCloseTo(440);
    expect(noteFrequency('A5')).toBeCloseTo(880);
    expect(noteFrequency('C4')).toBeCloseTo(261.63, 1);
  });

  it('reads sharps and flats', () => {
    expect(noteNumber('C#4')).toBe(noteNumber('Db4'));
    expect(noteNumber('Bb3')).toBe(noteNumber('A#3'));
    expect(noteNumber('-')).toBeNull();
    expect(noteNumber('H4')).toBeNull();
  });

  it('builds chords', () => {
    expect(chordNotes('C', 4)).toEqual([60, 64, 67]);
    expect(chordNotes('Am', 4)).toEqual([69, 72, 76]);
    expect(chordNotes('G7', 3)).toEqual([55, 59, 62, 65]);
    expect(() => chordNotes('Q', 4)).toThrow();
  });

  it('wraps chord tones up an octave', () => {
    expect(chordTone([60, 64, 67], 3)).toBe(72);
  });

  it('reads a melody bar, with held notes and rests', () => {
    expect(readMelody(['C5', '-', '-', '.', 'E5', 'G5', '-', '.'])).toEqual([
      { step: 0, midi: 72, length: 3 },
      { step: 4, midi: 76, length: 1 },
      { step: 5, midi: 79, length: 2 },
    ]);
  });
});

describe('songs', () => {
  it.each(SONGS.map((s) => [s.id, s] as const))('%s is written correctly', (_id, song) => {
    for (const name of song.order) expect(song.parts[name], `part ${name}`).toBeDefined();
    for (const [name, part] of Object.entries(song.parts)) {
      expect(part.chords, `part ${name}`).toHaveLength(4);
      expect(part.melody, `part ${name}`).toHaveLength(4);
      for (const chord of part.chords) expect(() => chordNotes(chord, 3)).not.toThrow();
      for (const bar of part.melody) {
        expect(bar, `part ${name}: ${bar.join(' ')}`).toHaveLength(8);
        for (const token of bar) expect(token === '-' || token === '.' || noteNumber(token) !== null, token).toBe(true);
      }
    }
  });
});
