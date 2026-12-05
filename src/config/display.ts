/**
 * SCREEN SETTINGS
 *
 * All game code uses a 768 × 1024 world (portrait, 3:4), whatever the device.
 * Robots, bullets and ships only ever live in that box, so an iPad and a
 * phone playing together always agree.
 *
 * A 3:4 iPad shows exactly that box. A taller screen (a phone) shows it 768
 * units wide with extra space above and below, for backgrounds, the
 * dashboard and roomier menus. The math for that is in
 * src/systems/screenLayout.ts and src/systems/hudLayout.ts; this file
 * reads the real screen and points each scene's camera.
 *
 * In Pretty graphics the picture is drawn at 2× (1536 dots wide) so art looks
 * sharp on Retina iPads; in Fast graphics it's 1×. Phones get just enough
 * dots for their own screen. Nobody has to think about that: the camera
 * zooms to fit and everything else uses game units.
 */
import Phaser from 'phaser';
import { GRAPHICS_KEY, parseGraphics, renderScale } from '../systems/graphics';
import { levelLayout, type LevelLayout } from '../systems/hudLayout';
import { measureView, menuLayout, renderScaleFor, type Insets, type MenuLayout, type View } from '../systems/screenLayout';

export { GAME_W, GAME_H } from '../systems/screenLayout';
import { GAME_W, GAME_H } from '../systems/screenLayout';

/** A phone turned sideways: touch screen, wide and short (the same test index.html uses for "Turn me back!"). */
export const SIDEWAYS_QUERY = '(orientation: landscape) and (max-height: 600px) and (pointer: coarse)';

/** False in the unit tests, which run without a browser (they get an iPad-shaped screen). */
const IN_BROWSER = typeof window !== 'undefined' && typeof document !== 'undefined';

/** The graphics settings, read once as the game starts (changing them restarts the game). */
export const GRAPHICS = parseGraphics(readStorage(GRAPHICS_KEY));

/** How the game fits on the screen right now. */
let view: View = measureView(readScreen());
/** A new screen shape (after a resize), waiting for the next screen to start. */
let waiting: View | null = null;

/** Real dots per game unit: 2 in Pretty graphics, 1 in Fast (phones: just enough for their screen). */
export const RENDER_SCALE = renderScaleFor(renderScale(GRAPHICS), view, IN_BROWSER ? window.devicePixelRatio || 1 : 1);
/** Extras (weather, moving light, cloud shadows, engine sparkles) are only drawn in Pretty graphics. */
export const FANCY_FX = GRAPHICS.quality === 'pretty';

/** The font for all text: big, bold and friendly. */
export const FONT = '"Avenir Next Rounded", "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif';

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage blocked: use the defaults
  }
}

/**
 * The screen's size and its notch / home bar, in points. The notch sizes come
 * from a hidden helper in index.html that is padded by the safe areas.
 * While developing, `?safe=47,34` pretends there's a notch (47) and a home bar (34).
 */
export function readScreen(): { width: number; height: number; insets: Insets } {
  if (!IN_BROWSER) return { width: GAME_W, height: GAME_H, insets: { top: 0, bottom: 0, left: 0, right: 0 } };
  const box = document.getElementById('game')?.getBoundingClientRect();
  const width = box?.width || window.innerWidth;
  const height = box?.height || window.innerHeight;
  const probe = document.getElementById('safe-area');
  const css = probe ? getComputedStyle(probe) : null;
  const px = (value: string | undefined) => parseFloat(value ?? '') || 0;
  const insets = {
    top: px(css?.paddingTop),
    bottom: px(css?.paddingBottom),
    left: px(css?.paddingLeft),
    right: px(css?.paddingRight),
  };
  const fake = import.meta.env.DEV ? new URLSearchParams(location.search).get('safe') : null;
  if (fake) {
    const [top, bottom] = fake.split(',').map(Number);
    insets.top = top || 0;
    insets.bottom = bottom || 0;
  }
  // A phone on its side (showing "Turn me back!"): guess its standing-up shape instead
  if (window.matchMedia(SIDEWAYS_QUERY).matches) {
    const notch = Math.max(insets.left, insets.right);
    return { width: height, height: width, insets: { top: notch, bottom: insets.bottom, left: 0, right: 0 } };
  }
  return { width, height, insets };
}

/** How the game fits on the screen right now. */
export function currentView(): View {
  return view;
}

/** True on a phone-sized screen (bigger text and tap areas). */
export function isSmallScreen(): boolean {
  return view.small;
}

/** The canvas size in real dots, for the game config in main.ts. */
export function canvasSize(): { width: number; height: number } {
  return { width: Math.round(GAME_W * RENDER_SCALE), height: Math.round(view.height * RENDER_SCALE) };
}

/**
 * The screen changed shape (turned, resized). The new shape is used when the
 * next screen starts, so nothing jumps around in the middle of a level.
 * Returns true if the shape really is different.
 */
export function screenChanged(): boolean {
  const next = measureView(readScreen());
  const differs = next.height !== view.height || next.small !== view.small || insetsDiffer(next.insets, view.insets);
  waiting = differs ? next : null;
  return differs;
}

function insetsDiffer(a: Insets, b: Insets): boolean {
  return Math.abs(a.top - b.top) > 1 || Math.abs(a.bottom - b.bottom) > 1;
}

/** Uses the waiting screen shape, unless a level is open (pause and "ship down" sit on top of it). */
function useWaitingShape(scene: Phaser.Scene): void {
  if (!waiting) return;
  const levelOpen = scene.scene.key !== 'Level' && (scene.scene.isActive('Level') || scene.scene.isPaused('Level'));
  if (levelOpen) return;
  view = waiting;
  waiting = null;
  const size = canvasSize();
  scene.scale.setGameSize(size.width, size.height);
  scene.cameras.main.setSize(size.width, size.height);
}

/**
 * Points a menu scene's camera at the 768 × 1024 box, zoomed to fit, with any
 * extra height split above and below. Returns where things go
 * (see pinTop, pinBottom and spread in src/systems/screenLayout.ts).
 */
export function setupCamera(scene: Phaser.Scene): MenuLayout {
  useWaitingShape(scene);
  scene.cameras.main.setZoom(RENDER_SCALE).centerOn(GAME_W / 2, GAME_H / 2);
  return menuLayout(view);
}

/** Points the level's camera: on a phone the field sits under a band for the top strip. */
export function setupLevelCamera(scene: Phaser.Scene): LevelLayout {
  useWaitingShape(scene);
  const layout = levelLayout(view);
  scene.cameras.main.setZoom(RENDER_SCALE).centerOn(GAME_W / 2, layout.viewTop + view.height / 2);
  return layout;
}

/** Where the menu camera's edges are, for scenes that need the numbers without moving the camera. */
export function currentMenuLayout(): MenuLayout {
  return menuLayout(view);
}
