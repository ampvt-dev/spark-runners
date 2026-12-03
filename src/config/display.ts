/**
 * SCREEN SETTINGS
 *
 * All game code uses a 768 × 1024 screen (portrait, 3:4), whatever the iPad.
 * The picture is actually drawn at 2× (1536 × 2048) so art looks sharp on
 * Retina screens, but nobody has to think about that: the camera zooms in 2×
 * and everything else uses the 768 × 1024 numbers.
 */
import Phaser from 'phaser';

export const GAME_W = 768;
export const GAME_H = 1024;
export const RENDER_SCALE = 2;

/** The font for all text: big, bold and friendly. */
export const FONT = '"Avenir Next Rounded", "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif';

/** Points the scene's camera at the 768 × 1024 game area, zoomed 2×. */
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
