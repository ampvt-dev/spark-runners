/**
 * SCREEN SETTINGS
 *
 * All game code uses a 768 × 1024 screen (portrait, 3:4), whatever the iPad.
 * In Pretty graphics the picture is actually drawn at 2× (1536 × 2048) so art
 * looks sharp on Retina screens; in Fast graphics it's drawn at 1×, which is
 * much less work for older iPads. Nobody has to think about that: the camera
 * zooms to fit and everything else uses the 768 × 1024 numbers.
 */
import Phaser from 'phaser';
import { GRAPHICS_KEY, parseGraphics, renderScale } from '../systems/graphics';

export const GAME_W = 768;
export const GAME_H = 1024;

/** The graphics settings, read once as the game starts (changing them restarts the game). */
export const GRAPHICS = parseGraphics(readStorage(GRAPHICS_KEY));
/** Real dots per game unit: 2 in Pretty graphics, 1 in Fast. */
export const RENDER_SCALE = renderScale(GRAPHICS);
/** Extras (weather, moving light, cloud shadows, engine sparkles) are only drawn in Pretty graphics. */
export const FANCY_FX = GRAPHICS.quality === 'pretty';

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage blocked: use the defaults
  }
}

/** The font for all text: big, bold and friendly. */
export const FONT = '"Avenir Next Rounded", "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif';

/** Points the scene's camera at the 768 × 1024 game area, zoomed to fit. */
export function setupCamera(scene: Phaser.Scene): void {
  scene.cameras.main.setZoom(RENDER_SCALE).centerOn(GAME_W / 2, GAME_H / 2);
}

/**
 * How much of the screen edge the iPad covers (rounded corners, home bar),
 * in game units. Comes from the CSS variables set in index.html.
 */
export function safeInsets(game: Phaser.Game): { top: number; bottom: number; left: number; right: number } {
  const css = getComputedStyle(document.documentElement);
  const px = (name: string) => parseFloat(css.getPropertyValue(name)) || 0;
  const canvasCssWidth = game.canvas.getBoundingClientRect().width || GAME_W;
  const toGame = GAME_W / canvasCssWidth;
  return {
    top: px('--sat') * toGame,
    bottom: px('--sab') * toGame,
    left: px('--sal') * toGame,
    right: px('--sar') * toGame,
  };
}
