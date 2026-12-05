/**
 * LOUDSPEAKER RULES: when the market's loudspeaker talks, and when a
 * shop-robot shouts a sales pitch. (No Phaser here, so the tests can check it.)
 *
 *  - Announcements: a level can list lines with a time (Level.announcements).
 *    Each one plays once, when the level's clock reaches it. Starting from a
 *    checkpoint skips the ones that already played.
 *  - Sales pitches: robots with `pitches` shout one as they fly in, but not
 *    every time, and never two close together, so the screen doesn't fill up.
 *
 * The part you see on screen is src/ui/Loudspeaker.ts.
 */
import type { Announcement } from '../data/types';

/** The announcements whose time came after `from` and up to `to` (seconds into the level). */
export function announcementsDue(list: Announcement[] = [], from: number, to: number): Announcement[] {
  return list.filter((a) => a.at > from && a.at <= to);
}

/** Seconds the announcement box takes to pop in, and to fade away. */
export const ANNOUNCE_IN = 0.22;
export const ANNOUNCE_OUT = 0.3;

/** Seconds an announcement stays up to read: longer lines stay longer, but never more than 4.5. */
export function announcementHold(text: string): number {
  return Math.min(4.5, 2.2 + text.split(' ').length * 0.18);
}

/** Seconds an announcement is on screen in all, popping in and fading out included. */
export function announcementSecs(text: string): number {
  return ANNOUNCE_IN + announcementHold(text) + ANNOUNCE_OUT;
}

/** Seconds a robot has to wait after another robot's sales pitch. */
export const PITCH_GAP = 5;
/** How often a shop-robot shouts when it's allowed to (0.4 = 4 times in 10). */
export const PITCH_CHANCE = 0.4;

/** Decides when the next sales pitch may be shouted. */
export class PitchTimer {
  private lastAt = -Infinity;

  /**
   * Call when a shop-robot flies in. Returns the line to shout, or null to stay quiet.
   * `roll` is a random number from 0 to 1 (tests pass in a fixed one).
   */
  pick(pitches: string[] | undefined, now: number, roll: number): string | null {
    if (!pitches || pitches.length === 0) return null;
    if (now - this.lastAt < PITCH_GAP) return null;
    if (roll >= PITCH_CHANCE) return null;
    this.lastAt = now;
    // The same roll picks which line, so it needs no second random number
    const index = Math.floor((roll / PITCH_CHANCE) * pitches.length);
    return pitches[Math.min(index, pitches.length - 1)];
  }
}
