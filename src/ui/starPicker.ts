/**
 * STAR PICKER (on the Missions screen): how should a beaten level play?
 * Normal, or Star 1, 2 or 3 (src/systems/stars.ts). Stars you haven't opened
 * yet are grey: clear the star before first.
 *
 * Also draws the little gold stars on a level's map node (starMarks), one
 * for each star cleared.
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { MAX_STARS } from '../systems/stars';
import { addText, Button } from './widgets';

const BUTTON_W = 86;
const BUTTON_H = 72;
const GAP = 12; // room between buttons, so a phone's bigger touch areas don't overlap

/** How wide the whole picker is (four buttons). */
export const PICKER_W = (MAX_STARS + 1) * BUTTON_W + MAX_STARS * GAP;

/** The star picked for each level, while the game is open (coming back to Missions remembers it). */
const picks = new Map<string, number>();
export const pickedStars = (levelId: string): number => picks.get(levelId) ?? 0;
export const pickStars = (levelId: string, stars: number): void => void picks.set(levelId, stars);

/**
 * Draws the picker's four buttons in a row, starting at `left`.
 * `open` is the most stars the pilot may pick, `picked` the one lit up.
 * Returns the buttons, so the info panel can clear them away.
 */
export function starPicker(
  scene: Phaser.Scene,
  left: number,
  y: number,
  open: number,
  picked: number,
  onPick: (stars: number) => void,
): Phaser.GameObjects.Container[] {
  const buttons: Phaser.GameObjects.Container[] = [];
  for (let n = 0; n <= MAX_STARS; n++) {
    const x = left + BUTTON_W / 2 + n * (BUTTON_W + GAP);
    const locked = n > open;
    const button = new Button(scene, x, y, '', () => onPick(n), {
      width: BUTTON_W,
      height: BUTTON_H,
      style: n === picked ? 'gold' : 'normal',
    }).setEnabled(!locked);
    if (n === 0) button.container.add(fitWord(scene, 'Normal', locked));
    else button.container.add(starRow(scene, 0, -1, n, 13, locked ? 0x7d7290 : PALETTE.supernovaGold));
    buttons.push(button.container);
  }
  return buttons;
}

/** Little gold stars on a map node: one for each star cleared (nothing for 0). */
export function starMarks(scene: Phaser.Scene, x: number, y: number, stars: number): void {
  if (stars > 0) starRow(scene, x, y, stars, 15, PALETTE.supernovaGold);
}

/** `count` stars side by side, centered on (x, y). `size` is how far each star's points reach. */
function starRow(scene: Phaser.Scene, x: number, y: number, count: number, size: number, color: number): Phaser.GameObjects.Star[] {
  const stars: Phaser.GameObjects.Star[] = [];
  for (let i = 0; i < count; i++) {
    const sx = x + (i - (count - 1) / 2) * size * 1.9;
    stars.push(scene.add.star(sx, y, 5, size * 0.45, size, color).setStrokeStyle(3, PALETTE.outline));
  }
  return stars;
}

/** A word that shrinks to fit inside a picker button (words grow on a phone). */
function fitWord(scene: Phaser.Scene, word: string, locked: boolean): Phaser.GameObjects.Text {
  const text = addText(scene, 0, -1, word, 20, locked ? '#7D7290' : '#FFFFFF');
  const room = BUTTON_W - 14;
  if (text.width > room) text.setScale(room / text.width);
  return text;
}
