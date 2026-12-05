/**
 * SCREEN LAYOUT: fitting the game onto any portrait screen.
 *
 * The game world is always 768 × 1024 game units. Robots, bullets and ships
 * live there on every device, so an iPad and a phone playing together always
 * agree. A 3:4 iPad shows exactly that, like it always has.
 *
 * A phone is taller and thinner (about 9:19.5). It still shows the game 768
 * units wide, so there is EXTRA height above and below. This file works out
 * how much, and where menus and buttons should go so nothing hides under the
 * notch or the home bar. The level's own layout is in hudLayout.ts.
 *
 * Two kinds of numbers here:
 *   points: the screen's own size (CSS pixels). An iPhone is about 390 points wide.
 *   units:  game units. The game is always 768 units wide.
 *
 * Plain math, no Phaser, so the tests can check it (tests/screenLayout.test.ts).
 */

/** The game world: 768 × 1024 game units, on every device. */
export const GAME_W = 768;
export const GAME_H = 1024;

/** The tallest view we fill (about 21:9). Even taller screens get thin bars. */
export const MAX_VIEW_H = 1800;
/** A screen less than this much taller than 3:4 counts as exactly 3:4 (a hair-thin bar, like before). */
const SNAP_TO_IPAD = 16;
/** Text should be at least this big on the real screen, in points. */
export const MIN_TEXT_PT = 12;
/** Small text grows at most this much on a phone, so it still fits its box. */
export const MAX_TEXT_GROWTH = 1.5;
/** Buttons should be at least this big to tap, in points (Apple's advice for fingers). */
export const MIN_TAP_PT = 44;
/** Fewer screen points per game unit than this counts as a small screen (a phone). iPads are about 1. */
const SMALL_BELOW = 0.8;

/** How much the notch, rounded corners and home bar cover at each edge. */
export interface Insets {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/** The screen as the browser reports it, in points. */
export interface ScreenInfo {
  width: number;
  height: number;
  insets: Insets;
}

/** How the game fits on a screen. */
export interface View {
  height: number; // game units tall (it's always 768 wide): 1024 on a 3:4 iPad, about 1660 on an iPhone
  pointsPerUnit: number; // screen points per game unit: 1 on a 768-point iPad, about 0.5 on an iPhone
  small: boolean; // a phone-sized screen: text and tap areas get bigger
  insets: Insets; // the notch and home bar, in game units
}

/** Keeps `n` between `lo` and `hi`. */
function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

/** Works out how the game fits on this screen. */
export function measureView(screen: ScreenInfo): View {
  // As tall as the screen's shape allows, but never shorter than 1024
  const shape = screen.height / screen.width;
  let height = Math.round(clamp(GAME_W * shape, GAME_H, MAX_VIEW_H));
  if (height - GAME_H < SNAP_TO_IPAD) height = GAME_H;

  // The game's picture fills the screen's width (or its height, on a wide screen)
  const pictureW = Math.min(screen.width, (screen.height * GAME_W) / height);
  const pictureH = (pictureW * height) / GAME_W;
  const pointsPerUnit = pictureW / GAME_W;

  // Any bars beside or above the picture already keep it clear of the notch
  const barX = (screen.width - pictureW) / 2;
  const barY = (screen.height - pictureH) / 2;
  const toUnits = (pt: number, bar: number) => Math.max(0, pt - bar) / pointsPerUnit;
  const insets = {
    top: toUnits(screen.insets.top, barY),
    bottom: toUnits(screen.insets.bottom, barY),
    left: toUnits(screen.insets.left, barX),
    right: toUnits(screen.insets.right, barX),
  };

  // Small = phone-sized. A wide screen (a computer window) never counts, even a short one.
  const small = pointsPerUnit < SMALL_BELOW && screen.height >= screen.width;
  return { height, pointsPerUnit, small, insets };
}

// --- Menus ---------------------------------------------------------------------------

/**
 * Where things go on a menu screen. Menus are drawn for 768 × 1024, and the
 * camera keeps that box in the middle of the screen. On a phone, the extra
 * height is split above and below it (so `top` is less than 0).
 */
export interface MenuLayout {
  top: number; // game y of the screen's top edge (0 on a 3:4 iPad)
  bottom: number; // game y of the screen's bottom edge (1024 on a 3:4 iPad)
  safeTop: number; // just below the notch
  safeBottom: number; // just above the home bar
  upBy: number; // how far things pinned to the top move up (0 on a 3:4 iPad)
  downBy: number; // how far things pinned to the bottom move down (0 on a 3:4 iPad)
}

export function menuLayout(view: View): MenuLayout {
  const half = (view.height - GAME_H) / 2;
  const top = 0 - half; // (0 - half, so a 3:4 iPad gets a plain 0)
  const bottom = GAME_H + half;
  const safeTop = top + view.insets.top;
  const safeBottom = bottom - view.insets.bottom;
  // Never move things DOWN from the top (or up from the bottom): iPads stay exactly as they were
  const upBy = Math.max(0, -safeTop);
  const downBy = Math.max(0, safeBottom - GAME_H);
  return { top, bottom, safeTop, safeBottom, upBy, downBy };
}

/** A top bar's y (back button, title): moved up to just below the notch. */
export function pinTop(m: MenuLayout, y: number): number {
  return y - m.upBy;
}

/** A bottom bar's y (Done, Fly!): moved down to just above the home bar. */
export function pinBottom(m: MenuLayout, y: number): number {
  return y + m.downBy;
}

/**
 * The middle of a screen: spreads things out to fill the extra height.
 * 0 goes where pinTop(0) goes, 1024 where pinBottom(1024) goes, and
 * everything in between is spaced out evenly. Use it on the CENTER of a
 * group (a card, a keyboard), then place the group's insides around it as
 * usual: things only ever get further apart, so nothing can overlap.
 */
export function spread(m: MenuLayout, y: number): number {
  const span = GAME_H + m.upBy + m.downBy;
  return -m.upBy + (y / GAME_H) * span;
}

// --- Text and buttons -----------------------------------------------------------------

/**
 * How big text should be drawn, in game units. On a phone, small text grows
 * to about 12 points on the real screen (but at most 1.5 times bigger).
 * Big text, and every text on an iPad, stays as it is.
 */
export function readableTextSize(size: number, view: View): number {
  if (!view.small) return size;
  const smallest = MIN_TEXT_PT / view.pointsPerUnit;
  const grown = Math.min(smallest, size * MAX_TEXT_GROWTH);
  return Math.round(Math.max(size, grown));
}

/** How big a button's touch area should be (game units): at least 44 points on a phone. */
export function tapSize(size: number, view: View): number {
  if (!view.small) return size;
  return Math.max(size, Math.ceil(MIN_TAP_PT / view.pointsPerUnit));
}

/**
 * Real dots per game unit. iPads get what the graphics setting asks for
 * (2 for Pretty). A phone's taller picture would need more memory than an
 * iPad's, so phones get just enough dots for their own screen instead
 * (about 1.5 on an iPhone), and never fewer than 1. The answer always makes
 * the 768-unit width a whole number of dots.
 */
export function renderScaleFor(wanted: number, view: View, devicePixelRatio: number): number {
  if (!view.small) return wanted;
  const screenDots = Math.round(GAME_W * view.pointsPerUnit * devicePixelRatio);
  const scale = clamp(screenDots / GAME_W, 1, wanted);
  return Math.round(GAME_W * scale) / GAME_W;
}
