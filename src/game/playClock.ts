/**
 * PLAY CLOCK: counts how long each pilot really plays today.
 *
 * Every frame, it adds the frame's time to the active pilot, but only when:
 *  - the game is on screen (not in the background),
 *  - a pilot is picked, and
 *  - a play screen is running (a level, the Hangar, the maps...). The title,
 *    the grown-ups area and the pause menu don't count.
 *
 * The same time goes on the break clock, which asks for a stretch now and then.
 *
 * When a pilot gets down to 5 minutes, and when their time runs out, it tells
 * the game (PLAY_TIME_NEARLY_UP and PLAY_TIME_UP on game.events), so a level
 * that's being played can have the droid say so. It never stops a level.
 *
 * The rules themselves are in src/systems/playTime.ts.
 */
import Phaser from 'phaser';
import {
  addBreakSecs,
  addExtraTime,
  addPlaySecs,
  dayKey,
  isBreakDue,
  isNearlyUp,
  isTimeUp,
  newBreakClock,
  resetBreak,
} from '../systems/playTime';
import type { Profile } from '../systems/save';
import { activeSlotIndex, commit, getSave } from './session';

/** Fired on game.events when the active pilot gets down to their last 5 minutes. */
export const PLAY_TIME_NEARLY_UP = 'play-time-nearly-up';
/** Fired on game.events when the active pilot's time for today runs out. */
export const PLAY_TIME_UP = 'play-time-up';

/**
 * Screens that count as playing. (The Paint Shop is part of the Hangar screen.
 * Supernova and Credits are the finale's screens, in versions that have them.)
 * Not counted: Title, Pilots, PilotEdit, Settings, Parents, PlayTime, SaveCode,
 * and Pause (the level is paused under it, so nothing here is running).
 */
const PLAY_SCENES = ['Level', 'Results', 'Hangar', 'Galaxy', 'Missions', 'Story', 'Chips', 'Coop', 'Downed', 'Supernova', 'Credits'];

/** A slow frame (or waking up from the background) never counts as more than 1 second. */
const MAX_STEP_SECS = 1;

/** Saves the play time about this often while playing, in seconds. */
const SAVE_EVERY_SECS = 30;

/** Play since the last stretch break (in memory only: closing the game is a break too). */
const breakClock = newBreakClock();

/** Seconds counted since the last save. */
let unsavedSecs = 0;

/** Starts counting. Call once, from main.ts. */
export function startPlayClock(game: Phaser.Game): void {
  game.events.on(Phaser.Core.Events.STEP, (_time: number, delta: number) => {
    const pilot = playingPilot(game);
    if (!pilot) return;
    const secs = Math.min(delta / 1000, MAX_STEP_SECS);
    const today = dayKey(new Date());

    // Was the pilot already in their last 5 minutes (or out of time) before this frame?
    const wasNearlyUp = isNearlyUp(pilot.playTime, today);
    const wasUp = isTimeUp(pilot.playTime, today);
    addPlaySecs(pilot.playTime, secs, today);
    addBreakSecs(breakClock, secs);

    // Just crossed a line? Tell whoever is listening (the level's droid).
    if (!wasUp && isTimeUp(pilot.playTime, today)) game.events.emit(PLAY_TIME_UP);
    else if (!wasNearlyUp && isNearlyUp(pilot.playTime, today)) game.events.emit(PLAY_TIME_NEARLY_UP);

    unsavedSecs += secs;
    if (unsavedSecs >= SAVE_EVERY_SECS) {
      unsavedSecs = 0;
      commit(); // (the game also saves whenever it goes to the background: see session.ts)
    }
  });
}

/** The pilot to count time for right now, or null if nobody is playing. */
function playingPilot(game: Phaser.Game): Profile | null {
  if (document.visibilityState !== 'visible') return null;
  const pilot = getSave().profiles[activeSlotIndex()];
  if (!pilot) return null;
  const playing = PLAY_SCENES.some((key) => game.scene.isActive(key));
  return playing ? pilot : null;
}

/** The pilot who's playing (or null if their slot is empty). Never makes a new pilot. */
function activePilot(): Profile | null {
  return getSave().profiles[activeSlotIndex()];
}

// --- Asking about today's play time -------------------------------------------

/** True when the active pilot has used up today's play time. */
export function timeIsUpNow(): boolean {
  const pilot = activePilot();
  return pilot !== null && isTimeUp(pilot.playTime, dayKey(new Date()));
}

/** True when the active pilot is in their last 5 minutes today (or out of time). */
export function nearlyUpNow(): boolean {
  const pilot = activePilot();
  return pilot !== null && isNearlyUp(pilot.playTime, dayKey(new Date()));
}

/** A grown-up gave the active pilot 15 more minutes today. Saves straight away. */
export function addGrownUpTime(): void {
  const pilot = activePilot();
  if (!pilot) return;
  addExtraTime(pilot.playTime, dayKey(new Date()));
  commit();
}

// --- Stretch breaks ---------------------------------------------------------------

/** True when it's time for a stretch (and reminders are on). */
export function breakIsDue(): boolean {
  return isBreakDue(breakClock, getSave().settings.breakEveryMins);
}

/** The stretch reminder is showing: start the break clock again. */
export function startBreak(): void {
  resetBreak(breakClock);
}

/** For testing in the browser console: pretend this many minutes were played since the last break. */
export function fakeBreakMins(mins: number): void {
  breakClock.secs = mins * 60;
}
