/**
 * GROWN-UP GATE: "Grown-ups only: what is 23 × 4?"
 *
 *   askGrownUp(scene, onPass, onCancel)
 *
 * Covers the screen with a question and a number pad (0–9, Delete, OK) and a
 * Cancel button. The right answer closes it and calls onPass. A wrong answer
 * gets a new question. Little kids can't do the sum yet; grown-ups can.
 *
 * Used before the grown-ups area opens (TitleScene) and before a grown-up
 * gives 15 more minutes of play (src/ui/playTimeCards.ts).
 * The questions come from src/systems/playTime.ts.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config/display';
import { playSound } from '../game/audio';
import { checkGrownUpAnswer, makeGrownUpQuestion } from '../systems/playTime';
import { addText, box, Button, coverScreen } from './widgets';

/** Drawn on top of everything, even the play-time cards. */
const DEPTH = 3000;

/** The number pad's keys, row by row. */
const KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['Delete', '0', 'OK'],
];

/** The longest answer you can type (the biggest answer is 99 × 9 = 891). */
const MAX_DIGITS = 4;

export function askGrownUp(scene: Phaser.Scene, onPass: () => void, onCancel: () => void = () => {}): void {
  const cx = GAME_W / 2;
  const cy = GAME_H / 2;
  let question = makeGrownUpQuestion();
  let typed = '';

  // Everything we draw, so it can all be taken away again
  const parts: Phaser.GameObjects.GameObject[] = [];
  const buttons: Button[] = [];
  const keep = <T extends Phaser.GameObjects.GameObject>(obj: T): T => {
    parts.push(obj);
    return obj;
  };
  const close = () => {
    for (const obj of parts) obj.destroy();
    for (const button of buttons) button.destroy();
  };

  // Dim everything behind, and swallow taps so they don't reach the screen underneath
  keep(coverScreen(scene, 0x0c0912, 0.85).setInteractive().setDepth(DEPTH));
  keep(box(scene, cx, cy, 560, 800).setDepth(DEPTH));
  keep(addText(scene, cx, cy - 345, 'Grown-ups only', 40, '#FFD277').setDepth(DEPTH));
  const ask = keep(addText(scene, cx, cy - 285, `What is ${question.text}?`, 36).setDepth(DEPTH));
  keep(box(scene, cx, cy - 205, 260, 80, 0x5a4e72, 0x1a1424).setDepth(DEPTH));
  const answer = keep(addText(scene, cx, cy - 205, '', 44).setDepth(DEPTH));
  const note = keep(addText(scene, cx, cy - 140, '', 22, '#FF9F8F').setDepth(DEPTH));

  const press = (key: string) => {
    if (key === 'Delete') {
      typed = typed.slice(0, -1);
    } else if (key === 'OK') {
      if (typed === '') return;
      if (checkGrownUpAnswer(question, typed)) {
        close();
        onPass();
        return;
      }
      // Wrong: a new question, so guessing doesn't help
      playSound(scene, 'sfx-ui-error');
      question = makeGrownUpQuestion();
      typed = '';
      ask.setText(`What is ${question.text}?`);
      note.setText("Not quite. Here's a new one!");
    } else if (typed.length < MAX_DIGITS) {
      typed += key;
    }
    answer.setText(typed);
  };

  // The number pad: 3 keys across, 4 rows
  KEYS.forEach((row, r) => {
    row.forEach((key, c) => {
      const x = cx + (c - 1) * 150;
      const y = cy - 55 + r * 100;
      const word = key.length > 1; // Delete and OK
      const style = key === 'OK' ? 'go' : key === 'Delete' ? 'danger' : 'normal';
      buttons.push(new Button(scene, x, y, key, () => press(key), { width: 136, height: 86, size: word ? 26 : 38, style, depth: DEPTH + 1 }));
    });
  });

  buttons.push(
    new Button(scene, cx, cy + 345, 'Cancel', () => {
      close();
      onCancel();
    }, { width: 260, height: 70, size: 26, style: 'quiet', depth: DEPTH + 1 }),
  );
}
