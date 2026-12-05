import { describe, expect, it } from 'vitest';
import { DASH_H, MIN_PAD, TOP_BAND, levelLayout } from '../src/systems/hudLayout';
import { GAME_H, measureView, type ScreenInfo } from '../src/systems/screenLayout';

const none = { top: 0, bottom: 0, left: 0, right: 0 };
const IPAD: ScreenInfo = { width: 768, height: 1024, insets: none };
const IPAD_HOME_BAR: ScreenInfo = { width: 1024, height: 1366, insets: { top: 24, bottom: 20, left: 0, right: 0 } };
const IPAD_PRO_11: ScreenInfo = { width: 834, height: 1194, insets: { top: 24, bottom: 20, left: 0, right: 0 } };
const IPAD_MINI: ScreenInfo = { width: 744, height: 1133, insets: { top: 24, bottom: 20, left: 0, right: 0 } };
const IPHONE: ScreenInfo = { width: 390, height: 844, insets: { top: 47, bottom: 34, left: 0, right: 0 } };
const BIG_IPHONE: ScreenInfo = { width: 430, height: 932, insets: { top: 59, bottom: 34, left: 0, right: 0 } };
const SMALL_IPHONE: ScreenInfo = { width: 375, height: 667, insets: { top: 20, bottom: 0, left: 0, right: 0 } };
const IPHONE_IN_SAFARI: ScreenInfo = { width: 390, height: 664, insets: none }; // toolbars showing
const SMALL_IPHONE_IN_SAFARI: ScreenInfo = { width: 375, height: 548, insets: none };

const layoutFor = (screen: ScreenInfo) => levelLayout(measureView(screen));
const PHONES = [IPHONE, BIG_IPHONE, SMALL_IPHONE, IPHONE_IN_SAFARI];
const IPADS = [IPAD, IPAD_HOME_BAR, IPAD_PRO_11, IPAD_MINI, SMALL_IPHONE_IN_SAFARI];

describe('level layout on a 3:4 iPad', () => {
  it('is exactly the old layout', () => {
    const l = layoutFor(IPAD);
    expect(l.tall).toBe(false);
    expect(l.viewTop).toBe(0);
    expect(l.viewBottom).toBe(GAME_H);
    expect(l.stripY).toBe(24);
    expect(l.dashTop).toBe(GAME_H - DASH_H); // 864
    expect(l.blockTop).toBe(l.dashTop);
    expect(l.pad).toBeNull();
    expect(l.tipsY).toBe(l.dashTop - 70);
  });

  it('still lifts the dashboard above an iPad home bar, as before', () => {
    const view = measureView(IPAD_HOME_BAR);
    const l = levelLayout(view);
    expect(l.dashTop).toBeCloseTo(GAME_H - DASH_H - view.insets.bottom, 5);
    expect(l.stripY).toBeCloseTo(24 + view.insets.top, 5);
  });
});

describe('level layout on slightly tall iPads', () => {
  it('keeps the strip over the field and just makes the dashboard taller', () => {
    for (const screen of [IPAD_PRO_11, IPAD_MINI, SMALL_IPHONE_IN_SAFARI]) {
      const l = layoutFor(screen);
      expect(l.tall).toBe(false);
      expect(l.viewTop).toBe(0);
      expect(l.dashTop).toBe(GAME_H - DASH_H);
      expect(l.viewBottom).toBeGreaterThan(GAME_H);
    }
  });
});

describe('level layout on phones', () => {
  it('puts the top strip in its own band above the field, below the notch', () => {
    for (const screen of PHONES) {
      const view = measureView(screen);
      const l = levelLayout(view);
      expect(l.tall).toBe(true);
      expect(l.viewTop).toBeCloseTo(-(view.insets.top + TOP_BAND), 5);
      expect(l.stripY).toBeGreaterThan(l.viewTop + view.insets.top);
      expect(l.stripY).toBeLessThan(0); // above the field
    }
  });

  it('shows the whole screen: the view is exactly as tall as the phone', () => {
    for (const screen of PHONES) {
      const view = measureView(screen);
      const l = levelLayout(view);
      expect(l.viewBottom - l.viewTop).toBe(view.height);
    }
  });

  it('puts the gauges and Spark button at the bottom, above the home bar, with a drag pad between', () => {
    for (const screen of PHONES) {
      const view = measureView(screen);
      const l = levelLayout(view);
      expect(l.blockTop + DASH_H).toBeCloseTo(l.viewBottom - view.insets.bottom, 5);
      expect(l.pad).not.toBeNull();
      expect(l.pad!.top).toBe(l.dashTop);
      expect(l.pad!.bottom).toBe(l.blockTop);
      expect(l.pad!.bottom - l.pad!.top).toBeGreaterThanOrEqual(MIN_PAD);
      expect(l.tipsY).toBeGreaterThan(l.pad!.top);
      expect(l.tipsY).toBeLessThan(l.pad!.bottom);
    }
  });
});

describe('the same game on every screen (co-op)', () => {
  it('keeps the ship flying in the same box on every phone and tall iPad', () => {
    for (const screen of [...PHONES, IPAD, IPAD_PRO_11, IPAD_MINI, SMALL_IPHONE_IN_SAFARI]) {
      expect(layoutFor(screen).dashTop).toBe(GAME_H - DASH_H);
    }
  });

  it('never lets the ship fly lower than on a 3:4 iPad', () => {
    for (const screen of [...PHONES, ...IPADS]) {
      expect(layoutFor(screen).dashTop).toBeLessThanOrEqual(GAME_H - DASH_H);
    }
  });
});
