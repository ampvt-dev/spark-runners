/**
 * ENDLESS HUD: the score and distance, at the top left during an Endless run.
 *
 *   SCORE 1,234
 *   2.4 km · best 5,000
 *
 * The rest of the HUD is the normal one (src/ui/Hud.ts). Its progress bar
 * shows how far through the current world you are.
 *
 * A big score shrinks a little so it never runs into the boss's health bar
 * (which is 400 wide, in the middle of the top bar).
 */

/** Half the boss bar's width, plus a gap: the score must end before this far from the middle. */
const KEEP_CLEAR = 200 + 14;
import type Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { distanceText } from '../systems/endless';
import type { LevelLayout } from '../systems/hudLayout';
import { addText } from './widgets';

export class EndlessHud {
  private scoreText: Phaser.GameObjects.Text;
  private distanceLine: Phaser.GameObjects.Text;
  private lastScore = -1;
  private lastMetres = -1;
  private readonly maxW: number; // how wide the score may be

  constructor(
    scene: Phaser.Scene,
    layout: LevelLayout,
    private best: number,
  ) {
    const x = 16 + layout.insetLeft;
    this.maxW = GAME_W / 2 - KEEP_CLEAR - x;
    this.scoreText = addText(scene, x, layout.stripY + 4, 'SCORE 0', 24, '#FFD277').setOrigin(0, 0.5).setDepth(101);
    this.distanceLine = addText(scene, x, layout.stripY + 34, '', 17, '#E8DCCB').setOrigin(0, 0.5).setDepth(101);
  }

  /** Call every frame; it only redraws the words when they change. */
  update(score: number, metres: number): void {
    if (score !== this.lastScore) {
      this.lastScore = score;
      this.scoreText.setText(`SCORE ${score.toLocaleString('en-US')}`);
      this.scoreText.setScale(Math.min(1, this.maxW / this.scoreText.width));
    }
    // The distance changes every frame, but it's only shown to the nearest 10 m
    const shown = Math.floor(metres / 10) * 10;
    if (shown !== this.lastMetres) {
      this.lastMetres = shown;
      const best = this.best > 0 ? ` · best ${Math.max(this.best, score).toLocaleString('en-US')}` : '';
      this.distanceLine.setText(`${distanceText(shown)}${best}`);
      this.distanceLine.setScale(Math.min(1, (this.maxW + 60) / this.distanceLine.width)); // (it's below the bar, so it may be a bit wider)
    }
  }
}
