/**
 * STORY RULES: filling in names, counting words, and deciding when a scene plays.
 * (No Phaser here, so the tests can check it.)
 */
import type { Speaker, StoryMood } from '../data/types';

export interface StoryNames {
  pilot: string;
  droid: string;
  mentor: string;
}

/** Swaps {pilot}, {droid} and {mentor} for the real names. */
export function fillNames(text: string, names: StoryNames): string {
  return text.replace(/\{(pilot|droid|mentor)\}/g, (_match, who: keyof StoryNames) => names[who]);
}

/** How many words a line has. */
export function wordCount(text: string): number {
  return text.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

/** The longest a story line may be. */
export const MAX_WORDS = 12;

/** True if this pilot hasn't watched this scene yet. */
export function shouldPlay(storySeen: string[], sceneId: string | undefined): sceneId is string {
  return !!sceneId && !storySeen.includes(sceneId);
}

/** Friends stand on the left, baddies on the right. */
export function sideOf(who: Speaker): 'left' | 'right' {
  if (who === 'nul1') return 'right'; // after his reboot, NUL-1 stands right where Emperor Null stood
  if (who === 'static') return 'right'; // Static Prime, from the Far Rift
  return who === 'null' || who === 'scrapjaw' ? 'right' : 'left';
}

/** The portrait picture for a speaker. The pilot uses their own avatar. */
export function portraitKey(who: Speaker, mood: StoryMood, avatar: string): string {
  if (who === 'pilot') return `portrait-${avatar}-neutral`;
  if (who === 'mentor') return `portrait-kestrel-${mood === 'panic' ? 'worried' : mood}`;
  if (who === 'scrapjaw') return 'portrait-scrapjaw-neutral';
  if (who === 'null') return `portrait-null-${mood === 'panic' ? 'worried' : mood}`;
  if (who === 'nul1') return `portrait-nul1-${mood === 'worried' || mood === 'panic' ? 'worried' : 'happy'}`;
  if (who === 'static') return `portrait-static-prime-${mood === 'panic' ? 'worried' : mood}`;
  return `portrait-droid-${mood}`;
}
