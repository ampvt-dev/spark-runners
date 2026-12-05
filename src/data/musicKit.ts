/**
 * MUSIC KIT: what a song is made of, and a shortcut for typing notes.
 *
 * Shared by src/data/music.ts and by each world's own songs
 * (like src/data/worlds/frostline/music.ts). How to write a song is
 * explained at the top of src/data/music.ts.
 */
import type { ARP_STYLES, BASS_STYLES, DRUM_STYLES } from '../systems/notes';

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
export const bar = (notes: string): string[] => notes.trim().split(/\s+/);
export const bars = (...lines: string[]) => lines.map(bar);
