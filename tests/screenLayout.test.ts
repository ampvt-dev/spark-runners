import { describe, expect, it } from 'vitest';
import {
  GAME_H,
  GAME_W,
  MAX_VIEW_H,
  measureView,
  menuLayout,
  pinBottom,
  pinTop,
  readableTextSize,
  renderScaleFor,
  spread,
  tapSize,
  type ScreenInfo,
} from '../src/systems/screenLayout';

const none = { top: 0, bottom: 0, left: 0, right: 0 };
/** Screens to test with, in points. Insets are for the home-screen app (notch and home bar). */
const IPAD: ScreenInfo = { width: 768, height: 1024, insets: none };
const IPAD_HOME_BAR: ScreenInfo = { width: 1024, height: 1366, insets: { top: 24, bottom: 20, left: 0, right: 0 } };
const IPAD_PRO_11: ScreenInfo = { width: 834, height: 1194, insets: { top: 24, bottom: 20, left: 0, right: 0 } };
const IPHONE: ScreenInfo = { width: 390, height: 844, insets: { top: 47, bottom: 34, left: 0, right: 0 } };
const BIG_IPHONE: ScreenInfo = { width: 430, height: 932, insets: { top: 59, bottom: 34, left: 0, right: 0 } };
const SMALL_IPHONE: ScreenInfo = { width: 375, height: 667, insets: { top: 20, bottom: 0, left: 0, right: 0 } };
const LAPTOP: ScreenInfo = { width: 1440, height: 800, insets: none };

describe('measuring the view', () => {
  it('shows exactly 768 × 1024 on a 3:4 iPad', () => {
    const view = measureView(IPAD);
    expect(view.height).toBe(GAME_H);
    expect(view.pointsPerUnit).toBe(1);
    expect(view.small).toBe(false);
  });

  it('keeps a big 3:4 iPad the same shape, with its home bar in game units', () => {
    const view = measureView(IPAD_HOME_BAR);
    expect(view.height).toBe(GAME_H);
    expect(view.small).toBe(false);
    expect(view.insets.bottom).toBeCloseTo(15, 0); // 20 points ÷ 1.33 points per unit
  });

  it('gives an iPhone extra height, still 768 units wide', () => {
    const view = measureView(IPHONE);
    expect(view.height).toBe(Math.round((GAME_W * 844) / 390)); // about 1662
    expect(view.pointsPerUnit).toBeCloseTo(0.508, 3);
    expect(view.small).toBe(true);
    expect(view.insets.top).toBeCloseTo(92.5, 0);
    expect(view.insets.bottom).toBeCloseTo(67, 0);
  });

  it('treats a slightly tall iPad as an iPad, not a phone', () => {
    const view = measureView(IPAD_PRO_11);
    expect(view.height).toBeGreaterThan(GAME_H);
    expect(view.height).toBeLessThan(1120);
    expect(view.small).toBe(false);
  });

  it('never goes shorter than 1024: a wide window gets bars at the sides', () => {
    const view = measureView(LAPTOP);
    expect(view.height).toBe(GAME_H);
    expect(view.pointsPerUnit).toBeCloseTo(800 / GAME_H, 5);
    expect(view.small).toBe(false); // a short laptop window isn't a phone
  });

  it('stops at the tallest shape, and a bar then covers the notch', () => {
    const view = measureView({ width: 300, height: 1000, insets: { top: 40, bottom: 0, left: 0, right: 0 } });
    expect(view.height).toBe(MAX_VIEW_H);
    // The picture is 300 × 703 points, so there's a 148-point bar above it: the notch is inside the bar
    expect(view.insets.top).toBe(0);
  });
});

describe('menu layout', () => {
  it('changes nothing on a 3:4 iPad', () => {
    const m = menuLayout(measureView(IPAD));
    expect(m).toMatchObject({ top: 0, bottom: GAME_H, upBy: 0, downBy: 0 });
    expect(pinTop(m, 60)).toBe(60);
    expect(pinBottom(m, 950)).toBe(950);
    expect(spread(m, 380)).toBe(380);
  });

  it("doesn't push top buttons down on an iPad with a status bar", () => {
    const m = menuLayout(measureView(IPAD_HOME_BAR));
    expect(m.upBy).toBe(0);
    expect(m.downBy).toBe(0);
  });

  it('splits an iPhone’s extra height above and below the 1024 box', () => {
    const view = measureView(IPHONE);
    const m = menuLayout(view);
    const extra = view.height - GAME_H;
    expect(m.top).toBeCloseTo(-extra / 2, 5);
    expect(m.bottom).toBeCloseTo(GAME_H + extra / 2, 5);
    expect(m.safeTop).toBeCloseTo(m.top + view.insets.top, 5);
    // A top button moves up to just under the notch, a bottom one down to just above the home bar
    expect(pinTop(m, 0)).toBeCloseTo(m.safeTop, 5);
    expect(pinBottom(m, GAME_H)).toBeCloseTo(m.safeBottom, 5);
  });

  it('spreads the middle of a menu evenly from the notch to the home bar', () => {
    const m = menuLayout(measureView(IPHONE));
    expect(spread(m, 0)).toBeCloseTo(m.safeTop, 5);
    expect(spread(m, GAME_H)).toBeCloseTo(m.safeBottom, 5);
    expect(spread(m, GAME_H / 2)).toBeCloseTo((m.safeTop + m.safeBottom) / 2, 5);
    // Things only get further apart, never closer
    expect(spread(m, 700) - spread(m, 380)).toBeGreaterThan(700 - 380);
  });
});

describe('readable text and big buttons', () => {
  it('leaves every size alone on an iPad', () => {
    const view = measureView(IPAD);
    expect(readableTextSize(16, view)).toBe(16);
    expect(tapSize(56, view)).toBe(56);
  });

  it('makes small text about 12 points tall on an iPhone', () => {
    const view = measureView(IPHONE);
    const size = readableTextSize(18, view);
    expect(size * view.pointsPerUnit).toBeGreaterThanOrEqual(11.9);
    expect(size).toBeLessThanOrEqual(18 * 1.5);
  });

  it('grows tiny text at most 1.5 times, so it still fits its box', () => {
    expect(readableTextSize(12, measureView(IPHONE))).toBe(18);
  });

  it('leaves big text alone on an iPhone', () => {
    expect(readableTextSize(48, measureView(IPHONE))).toBe(48);
  });

  it('makes touch areas at least 44 points on every phone', () => {
    for (const screen of [IPHONE, BIG_IPHONE, SMALL_IPHONE]) {
      const view = measureView(screen);
      expect(tapSize(56, view) * view.pointsPerUnit).toBeGreaterThanOrEqual(44);
      expect(tapSize(200, view)).toBe(200); // already big enough
    }
  });
});

describe('render scale', () => {
  it('keeps the graphics setting on an iPad', () => {
    expect(renderScaleFor(2, measureView(IPAD), 2)).toBe(2);
    expect(renderScaleFor(1, measureView(IPAD), 2)).toBe(1);
  });

  it('gives a phone just enough dots for its screen, so it uses no more memory than an iPad', () => {
    const view = measureView(BIG_IPHONE); // 430 points × 3 dots = 1290 dots across
    const scale = renderScaleFor(2, view, 3);
    expect(GAME_W * scale).toBe(1290);
    const phoneDots = GAME_W * scale * view.height * scale;
    const iPadDots = GAME_W * 2 * GAME_H * 2;
    expect(phoneDots).toBeLessThan(iPadDots * 1.2);
  });

  it('never goes below 1, and Fast stays at 1', () => {
    expect(renderScaleFor(2, measureView(IPHONE), 1)).toBe(1);
    expect(renderScaleFor(1, measureView(IPHONE), 3)).toBe(1);
  });
});
