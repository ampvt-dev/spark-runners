/**
 * SCREEN WATCH: notices when the screen turns or changes size.
 *
 *  - A phone turned sideways shows "Turn me back!" (drawn by index.html), and
 *    a level that's being played pauses, so no robot gets a free shot.
 *  - Any other change of shape (an iPad split screen, a browser window being
 *    resized) is remembered, and the next screen that opens uses it.
 *    Screens with nothing to lose redraw themselves straight away.
 */
import Phaser from 'phaser';
import { SIDEWAYS_QUERY, screenChanged } from '../config/display';

/** Fired on game.events when a phone is turned sideways. The level pauses itself. */
export const SIDEWAYS = 'screen-sideways';

/** Screens that can simply be drawn again at the new size (nothing typed or bought is lost). */
const SAFE_TO_REDRAW = ['Title', 'Pilots', 'Galaxy'];

export function watchScreen(game: Phaser.Game): void {
  const sideways = window.matchMedia(SIDEWAYS_QUERY);
  let timer: number | undefined;

  const check = () => {
    if (sideways.matches) {
      game.events.emit(SIDEWAYS);
      return; // the shape while sideways doesn't matter: the game is covered up
    }
    // Phaser measures the screen the moment a turn starts, sometimes before it has
    // finished turning, and then keeps the sideways size. Now it has settled, measure again.
    game.scale.refresh();
    if (!screenChanged()) return;
    for (const key of SAFE_TO_REDRAW) {
      const scene = game.scene.getScene(key);
      if (scene && game.scene.isActive(key)) scene.scene.restart();
    }
  };
  // Wait for the screen to settle (turning takes a moment) before measuring
  const soon = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(check, 250);
  };
  window.addEventListener('resize', soon);
  window.addEventListener('orientationchange', soon);
  sideways.addEventListener('change', () => {
    if (sideways.matches) game.events.emit(SIDEWAYS);
  });
}
