/**
 * PLAY TIME: the rules for break reminders and the daily play limit.
 *
 *  - BREAKS: after a set amount of play (30 minutes unless a grown-up picks
 *    another), the droid suggests a stretch at the next natural stop: the
 *    end of a level, or the pause menu. Never in the middle of a level.
 *  - DAILY LIMIT (off unless a grown-up turns it on): each pilot gets so many
 *    minutes a day. Five minutes before the end the droid says so. When time
 *    is up, the pilot still finishes the level they're in, then that's all
 *    for today. A grown-up can add 15 more minutes. A new day starts at
 *    midnight, on this iPad's clock.
 *
 * It's a gentle house rule, not a lock. For a hard limit, grown-ups can use
 * Screen Time in the iPad's Settings.
 *
 * Play time is kept on this iPad only (in each pilot's save), never in save codes.
 * No Phaser in here, so the tests can check every rule (tests/playTime.test.ts).
 * The clock that counts real play is src/game/playClock.ts.
 */

/** Break reminder choices, in minutes of play. 0 means "off". */
export const BREAK_CHOICES = [0, 20, 30, 45, 60];
/** The break reminder for a new save. */
export const DEFAULT_BREAK_MINS = 30;

/** Daily limit choices, in minutes. 0 means "off" (no limit). */
export const LIMIT_CHOICES = [0, 30, 45, 60, 90, 120];

/** How many minutes a grown-up's "+15 min" adds. */
export const EXTRA_MINS = 15;

/** The droid's warning comes when this many seconds are left today (5 minutes). */
export const NEARLY_UP_SECS = 5 * 60;

/** How long the stretch card waits before "Keep going" appears, in seconds. */
export const STRETCH_SECS = 10;

/** One pilot's play time today. Saved with the pilot, on this iPad only. */
export interface PlayTime {
  day: string; // the day these numbers are for, like '2026-12-05' (the iPad's own date)
  secs: number; // seconds played on that day
  extraMins: number; // minutes a grown-up added on that day
  limitMins: number; // the daily limit in minutes; 0 = no limit. Stays the same every day.
}

/** The droid's lines (12 words or fewer, gentle, never a scolding). */
export const PLAY_TIME_LINES = {
  nearlyUp: '5 more minutes of play today!',
  fewLeft: 'Just a few minutes of play left today. Make them count!',
  timeUp: "Time's up after this level. Finish strong!",
  doneTitle: "That's all for today!",
  done: 'Great flying! See you tomorrow.',
  stretchTitle: 'Time for a stretch!',
  stretch: 'My circuits need a stretch too. Beep, boop!',
};

/** Things to do on a stretch break, shown on the stretch card. */
export const STRETCH_STEPS = ['Wiggle your fingers', 'Roll your shoulders', 'Look at something far away'];

/** A pilot's play time when they're new: nothing played, no limit. */
export function newPlayTime(): PlayTime {
  return { day: '', secs: 0, extraMins: 0, limitMins: 0 };
}

// --- Days -------------------------------------------------------------------------

/** Adds a 0 in front of single digits: 7 → '07'. */
function twoDigits(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

/**
 * The day key for a date, like '2026-12-05'. It uses the iPad's LOCAL date
 * (not world time), so a new day starts at the family's own midnight.
 */
export function dayKey(date: Date): string {
  const month = date.getMonth() + 1; // (January is month 0 in JavaScript)
  return `${date.getFullYear()}-${twoDigits(month)}-${twoDigits(date.getDate())}`;
}

/** If it's a new day, starts the day's count again from 0 (the limit itself stays). */
export function rollOver(pt: PlayTime, today: string): void {
  if (pt.day === today) return;
  pt.day = today;
  pt.secs = 0;
  pt.extraMins = 0;
}

/** Seconds played today (0 if the saved numbers are from another day). */
export function secsToday(pt: PlayTime, today: string): number {
  return pt.day === today ? pt.secs : 0;
}

/** Whole minutes played today. */
export function minsToday(pt: PlayTime, today: string): number {
  return Math.floor(secsToday(pt, today) / 60);
}

// --- Counting and the daily limit -----------------------------------------------

/** Adds some seconds of play. Starts a new count first if it's a new day. */
export function addPlaySecs(pt: PlayTime, secs: number, today: string): void {
  rollOver(pt, today);
  pt.secs += secs;
}

/** Seconds of play left today, or null when there's no limit. Never below 0. */
export function secsLeft(pt: PlayTime, today: string): number | null {
  if (pt.limitMins <= 0) return null;
  const extra = pt.day === today ? pt.extraMins : 0;
  const allowed = (pt.limitMins + extra) * 60;
  return Math.max(0, allowed - secsToday(pt, today));
}

/** True when 5 minutes or less are left today (including when time is up). */
export function isNearlyUp(pt: PlayTime, today: string): boolean {
  const left = secsLeft(pt, today);
  return left !== null && left <= NEARLY_UP_SECS;
}

/** True when today's time is used up. (Never true without a limit.) */
export function isTimeUp(pt: PlayTime, today: string): boolean {
  return secsLeft(pt, today) === 0;
}

/** A grown-up gives 15 more minutes, for today only. */
export function addExtraTime(pt: PlayTime, today: string): void {
  rollOver(pt, today);
  pt.extraMins += EXTRA_MINS;
}

/**
 * The next choice in a list, going round to the start after the last one.
 * Used by the grown-ups' buttons that step through Off, 20, 30...
 * (Anything not in the list goes to the first choice.)
 */
export function nextChoice(choices: number[], current: number): number {
  const index = choices.indexOf(current);
  return choices[(index + 1) % choices.length];
}

/** How a minutes choice reads on a button: 0 is "Off". */
export function minsLabel(mins: number): string {
  return mins <= 0 ? 'Off' : `${mins} min`;
}

// --- The break clock ---------------------------------------------------------------

/** Seconds of play since the last stretch break. Kept in memory: closing the game is a break too. */
export interface BreakClock {
  secs: number;
}

export function newBreakClock(): BreakClock {
  return { secs: 0 };
}

/** Adds some seconds of play to the break clock. */
export function addBreakSecs(clock: BreakClock, secs: number): void {
  clock.secs += secs;
}

/** True when it's time for a stretch. `everyMins` 0 means reminders are off. */
export function isBreakDue(clock: BreakClock, everyMins: number): boolean {
  if (everyMins <= 0) return false;
  return clock.secs >= everyMins * 60;
}

/** The stretch reminder has shown: start counting again. */
export function resetBreak(clock: BreakClock): void {
  clock.secs = 0;
}

// --- The grown-up question ---------------------------------------------------------

/**
 * A question little kids can't answer yet, but grown-ups can: a 2-digit number
 * times a 1-digit number, like "23 × 4". It keeps the grown-ups area for grown-ups.
 */
export interface GrownUpQuestion {
  text: string; // what's shown, like '23 × 4'
  answer: number; // like 92
}

/**
 * Makes a new question. `random` gives a number from 0 up to (not including) 1,
 * like Math.random. Tests pass their own, so the questions are always the same.
 */
export function makeGrownUpQuestion(random: () => number = Math.random): GrownUpQuestion {
  const big = 12 + Math.floor(random() * 88); // 12 to 99
  const small = 3 + Math.floor(random() * 7); // 3 to 9 (no × 1 or × 2: too easy)
  return { text: `${big} × ${small}`, answer: big * small };
}

/** True if what was typed on the number pad is the right answer. */
export function checkGrownUpAnswer(question: GrownUpQuestion, typed: string): boolean {
  if (typed === '') return false;
  return Number(typed) === question.answer;
}
