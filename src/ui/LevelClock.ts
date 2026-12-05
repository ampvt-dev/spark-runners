/**
 * LEVEL CLOCK: the countdown for a level with a time limit (Level.timeLimit,
 * like the Junk Dimension's Lost and Found).
 *
 * It sits just under the progress bar and shows the time left, like "0:42".
 * For the last 10 seconds it turns orange-red and gets bigger, so you know
 * to hurry. When it reaches zero, the level ends.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { addText } from './widgets';

/** The last few seconds, when the clock turns red. */
const HURRY_SECS = 10;

/** Seconds as a clock: 75 → "1:15", 9 → "0:09". */
export function clockText(secs: number): string {
  const whole = Math.max(0, Math.ceil(secs));
  const minutes = Math.floor(whole / 60);
  const seconds = whole % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export class LevelClock {
  private text: Phaser.GameObjects.Text;
  private shown = '';

  constructor(scene: Phaser.Scene, y: number) {
    this.text = addText(scene, GAME_W / 2, y, '', 34, '#FFD277').setDepth(101);
  }

  /** Call every frame with the seconds left. */
  update(secsLeft: number): void {
    const label = clockText(secsLeft);
    if (label === this.shown) return; // only redraw when the number changes
    this.shown = label;
    const hurry = secsLeft <= HURRY_SECS;
    this.text.setText(label).setColor(hurry ? '#FF7A59' : '#FFD277').setScale(hurry ? 1.25 : 1);
  }
}
