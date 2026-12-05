import { describe, expect, it } from 'vitest';
import {
  BREAK_CHOICES,
  DEFAULT_BREAK_MINS,
  EXTRA_MINS,
  LIMIT_CHOICES,
  NEARLY_UP_SECS,
  PLAY_TIME_LINES,
  STRETCH_SECS,
  STRETCH_STEPS,
  addBreakSecs,
  addExtraTime,
  addPlaySecs,
  checkGrownUpAnswer,
  dayKey,
  isBreakDue,
  isNearlyUp,
  isTimeUp,
  makeGrownUpQuestion,
  minsLabel,
  minsToday,
  newBreakClock,
  newPlayTime,
  nextChoice,
  resetBreak,
  rollOver,
  secsLeft,
  secsToday,
  type PlayTime,
} from '../src/systems/playTime';

const TODAY = '2026-12-05';
const TOMORROW = '2026-12-06';

/** A pilot's play time with a limit, played `mins` minutes today. */
function played(mins: number, limitMins: number): PlayTime {
  return { day: TODAY, secs: mins * 60, extraMins: 0, limitMins };
}

/** A pretend Math.random that gives these numbers in turn. */
function steady(...values: number[]): () => number {
  let i = 0;
  return () => values[i++ % values.length];
}

describe('play time choices', () => {
  it('offers the break and limit choices the grown-ups picked', () => {
    expect(BREAK_CHOICES).toEqual([0, 20, 30, 45, 60]);
    expect(LIMIT_CHOICES).toEqual([0, 30, 45, 60, 90, 120]);
    expect(DEFAULT_BREAK_MINS).toBe(30);
    expect(EXTRA_MINS).toBe(15);
    expect(NEARLY_UP_SECS).toBe(300);
    expect(STRETCH_SECS).toBe(10);
  });

  it('steps through the choices and goes round', () => {
    expect(nextChoice(BREAK_CHOICES, 30)).toBe(45);
    expect(nextChoice(BREAK_CHOICES, 60)).toBe(0);
    expect(nextChoice(LIMIT_CHOICES, 0)).toBe(30);
    expect(nextChoice(LIMIT_CHOICES, 120)).toBe(0);
  });

  it('sends a choice that is not on the list back to the first one', () => {
    expect(nextChoice(LIMIT_CHOICES, 37)).toBe(0);
  });

  it('labels 0 minutes as Off', () => {
    expect(minsLabel(0)).toBe('Off');
    expect(minsLabel(45)).toBe('45 min');
  });

  it('starts new pilots with no limit and nothing played', () => {
    expect(newPlayTime()).toEqual({ day: '', secs: 0, extraMins: 0, limitMins: 0 });
  });
});

describe('days', () => {
  it("uses the iPad's local date, with two-digit months and days", () => {
    expect(dayKey(new Date(2026, 0, 7, 9, 30))).toBe('2026-01-07');
    expect(dayKey(new Date(2026, 11, 25, 12, 0))).toBe('2026-12-25');
  });

  it('changes at local midnight, not before', () => {
    expect(dayKey(new Date(2026, 11, 5, 23, 59, 59))).toBe('2026-12-05');
    expect(dayKey(new Date(2026, 11, 6, 0, 0, 0))).toBe('2026-12-06');
  });

  it('starts a new count on a new day, keeping the limit', () => {
    const pt: PlayTime = { day: TODAY, secs: 4000, extraMins: 15, limitMins: 60 };
    rollOver(pt, TOMORROW);
    expect(pt).toEqual({ day: TOMORROW, secs: 0, extraMins: 0, limitMins: 60 });
  });

  it('leaves the count alone on the same day', () => {
    const pt: PlayTime = { day: TODAY, secs: 4000, extraMins: 15, limitMins: 60 };
    rollOver(pt, TODAY);
    expect(pt).toEqual({ day: TODAY, secs: 4000, extraMins: 15, limitMins: 60 });
  });

  it("doesn't count yesterday's play as today's", () => {
    const pt: PlayTime = { day: TODAY, secs: 600, extraMins: 0, limitMins: 0 };
    expect(secsToday(pt, TODAY)).toBe(600);
    expect(secsToday(pt, TOMORROW)).toBe(0);
    expect(minsToday(pt, TODAY)).toBe(10);
    expect(minsToday(pt, TOMORROW)).toBe(0);
  });
});

describe('counting play', () => {
  it('adds seconds of play', () => {
    const pt = newPlayTime();
    addPlaySecs(pt, 1.5, TODAY);
    addPlaySecs(pt, 2, TODAY);
    expect(pt.day).toBe(TODAY);
    expect(pt.secs).toBeCloseTo(3.5);
  });

  it('counts whole minutes only', () => {
    const pt = newPlayTime();
    addPlaySecs(pt, 119, TODAY);
    expect(minsToday(pt, TODAY)).toBe(1);
  });

  it('starts again from 0 after midnight', () => {
    const pt = played(50, 60);
    addPlaySecs(pt, 10, TOMORROW);
    expect(pt.day).toBe(TOMORROW);
    expect(pt.secs).toBe(10);
  });
});

describe('the daily limit', () => {
  it('has no time left to count without a limit', () => {
    const pt = played(500, 0);
    expect(secsLeft(pt, TODAY)).toBeNull();
    expect(isNearlyUp(pt, TODAY)).toBe(false);
    expect(isTimeUp(pt, TODAY)).toBe(false);
  });

  it('counts down the time left today', () => {
    expect(secsLeft(played(20, 30), TODAY)).toBe(600);
    expect(secsLeft(played(0, 45), TODAY)).toBe(2700);
  });

  it('never goes below 0 left', () => {
    expect(secsLeft(played(40, 30), TODAY)).toBe(0);
  });

  it('is nearly up with 5 minutes or less left', () => {
    expect(isNearlyUp(played(24, 30), TODAY)).toBe(false); // 6 minutes left
    expect(isNearlyUp(played(25, 30), TODAY)).toBe(true); // 5 minutes left
    expect(isNearlyUp(played(29, 30), TODAY)).toBe(true);
    expect(isTimeUp(played(29, 30), TODAY)).toBe(false);
  });

  it('is up when the minutes are used', () => {
    expect(isTimeUp(played(30, 30), TODAY)).toBe(true);
    expect(isTimeUp(played(45, 30), TODAY)).toBe(true);
    expect(isNearlyUp(played(30, 30), TODAY)).toBe(true); // (still "nearly up" too)
  });

  it('notices the exact moment time runs out', () => {
    const pt = played(29, 30);
    addPlaySecs(pt, 59, TODAY);
    expect(isTimeUp(pt, TODAY)).toBe(false);
    addPlaySecs(pt, 1, TODAY);
    expect(isTimeUp(pt, TODAY)).toBe(true);
  });

  it('gives a fresh day after midnight', () => {
    const pt = played(90, 60);
    expect(isTimeUp(pt, TODAY)).toBe(true);
    expect(isTimeUp(pt, TOMORROW)).toBe(false);
    expect(secsLeft(pt, TOMORROW)).toBe(3600);
  });
});

describe("a grown-up's 15 extra minutes", () => {
  it('adds 15 minutes for today', () => {
    const pt = played(30, 30);
    expect(isTimeUp(pt, TODAY)).toBe(true);
    addExtraTime(pt, TODAY);
    expect(pt.extraMins).toBe(15);
    expect(secsLeft(pt, TODAY)).toBe(900);
    expect(isTimeUp(pt, TODAY)).toBe(false);
  });

  it('can be added more than once', () => {
    const pt = played(60, 30);
    addExtraTime(pt, TODAY);
    addExtraTime(pt, TODAY);
    expect(secsLeft(pt, TODAY)).toBe(0); // 30 + 15 + 15 = 60 minutes, all played
    addExtraTime(pt, TODAY);
    expect(secsLeft(pt, TODAY)).toBe(900);
  });

  it("doesn't carry over to tomorrow", () => {
    const pt = played(40, 30);
    addExtraTime(pt, TODAY);
    expect(secsLeft(pt, TOMORROW)).toBe(1800);
    addPlaySecs(pt, 1, TOMORROW);
    expect(pt.extraMins).toBe(0);
  });

  it('starts a new day first if the numbers are old', () => {
    const pt: PlayTime = { day: TODAY, secs: 5000, extraMins: 30, limitMins: 30 };
    addExtraTime(pt, TOMORROW);
    expect(pt).toEqual({ day: TOMORROW, secs: 0, extraMins: 15, limitMins: 30 });
  });
});

describe('the break clock', () => {
  it('is due once the play passes the reminder time', () => {
    const clock = newBreakClock();
    addBreakSecs(clock, 29 * 60);
    expect(isBreakDue(clock, 30)).toBe(false);
    addBreakSecs(clock, 60);
    expect(isBreakDue(clock, 30)).toBe(true);
  });

  it('is never due when reminders are off', () => {
    const clock = newBreakClock();
    addBreakSecs(clock, 10 * 60 * 60);
    expect(isBreakDue(clock, 0)).toBe(false);
  });

  it('starts again when the reminder shows', () => {
    const clock = newBreakClock();
    addBreakSecs(clock, 45 * 60);
    expect(isBreakDue(clock, 45)).toBe(true);
    resetBreak(clock);
    expect(clock.secs).toBe(0);
    expect(isBreakDue(clock, 45)).toBe(false);
  });

  it('follows a new reminder choice straight away', () => {
    const clock = newBreakClock();
    addBreakSecs(clock, 25 * 60);
    expect(isBreakDue(clock, 30)).toBe(false);
    expect(isBreakDue(clock, 20)).toBe(true);
  });
});

describe('the grown-up question', () => {
  it('is a 2-digit number times a 1-digit number', () => {
    const q = makeGrownUpQuestion(steady(0.125, 0.5)); // 12 + 11 = 23, 3 + 3 = 6
    expect(q).toEqual({ text: '23 × 6', answer: 138 });
  });

  it('stays between 12 × 3 and 99 × 9', () => {
    expect(makeGrownUpQuestion(steady(0)).text).toBe('12 × 3');
    expect(makeGrownUpQuestion(steady(0.9999)).text).toBe('99 × 9');
    for (let i = 0; i < 200; i++) {
      const q = makeGrownUpQuestion();
      const [big, small] = q.text.split(' × ').map(Number);
      expect(big).toBeGreaterThanOrEqual(12);
      expect(big).toBeLessThanOrEqual(99);
      expect(small).toBeGreaterThanOrEqual(3);
      expect(small).toBeLessThanOrEqual(9);
      expect(q.answer).toBe(big * small);
    }
  });

  it('checks the typed answer', () => {
    const q = makeGrownUpQuestion(steady(0.125, 0.5)); // 23 × 6 = 138
    expect(checkGrownUpAnswer(q, '138')).toBe(true);
    expect(checkGrownUpAnswer(q, '0138')).toBe(true); // a leading 0 is fine
    expect(checkGrownUpAnswer(q, '137')).toBe(false);
    expect(checkGrownUpAnswer(q, '')).toBe(false);
  });
});

describe("the droid's play-time lines", () => {
  it('are 12 words or fewer', () => {
    for (const line of [...Object.values(PLAY_TIME_LINES), ...STRETCH_STEPS]) {
      expect(line.split(' ').length, line).toBeLessThanOrEqual(12);
    }
  });

  it('give the 5-minute warning and the time-up line the grown-ups asked for', () => {
    expect(PLAY_TIME_LINES.nearlyUp).toBe('5 more minutes of play today!');
    expect(PLAY_TIME_LINES.timeUp).toBe("Time's up after this level. Finish strong!");
  });
});
