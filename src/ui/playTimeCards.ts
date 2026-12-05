/**
 * PLAY-TIME CARDS: the droid's two "natural stop" cards.
 *
 *   showStretchCard(scene, onDone)
 *     "Time for a stretch!" Wiggle your fingers, look far away...
 *     The "Keep going" button only appears after 10 seconds.
 *
 *   showAllDoneCard(scene, onHangar, onMoreTime)
 *     "That's all for today!" with a Hangar button, and a small
 *     "Grown-up: +15 min" button that asks the grown-up question first.
 *
 * Both cover the whole screen (all of a phone's extra height too) and swallow
 * taps, so nothing behind them can be pressed. They're shared by the Results,
 * Pause, Missions and co-op lobby screens. They never show in the middle of a
 * level: the rules are in src/systems/playTime.ts.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config/display';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { coop } from '../game/coop/coopSession';
import { addGrownUpTime } from '../game/playClock';
import { PLAY_TIME_LINES, STRETCH_SECS, STRETCH_STEPS } from '../systems/playTime';
import { askGrownUp } from './grownUpGate';
import { addText, box, Button, coverScreen } from './widgets';

/** Drawn on top of everything on the screen (the grown-up question goes above this). */
const DEPTH = 1000;

/** Anything drawn on a card: text, pictures, shapes (they all have a depth). */
type Drawn = Phaser.GameObjects.GameObject & Phaser.GameObjects.Components.Depth;

/** A card in the middle of the screen. `keep` remembers what's drawn on it; `close` takes it all away. */
interface Card {
  keep<T extends Drawn>(obj: T): T;
  button(button: Button): Button;
  close(): void;
}

/** Dims the screen, swallows taps, and draws an empty card `height` tall with the droid on top. */
function openCard(scene: Phaser.Scene, height: number, mood: 'happy' | 'neutral'): Card {
  const parts: Drawn[] = [];
  const buttons: Button[] = [];
  const card: Card = {
    keep(obj) {
      parts.push(obj);
      obj.setDepth(DEPTH);
      return obj;
    },
    button(button) {
      buttons.push(button);
      return button;
    },
    close() {
      scene.tweens.killTweensOf(parts); // (the droid's bobbing)
      for (const obj of parts) obj.destroy();
      for (const button of buttons) button.destroy();
    },
  };
  const cx = GAME_W / 2;
  const cy = GAME_H / 2;
  card.keep(coverScreen(scene, 0x0c0912, 0.7).setInteractive());
  card.keep(box(scene, cx, cy, 640, height));

  // The droid peeks over the top of the card, bobbing gently
  const face = card.keep(addArt(scene, cx, cy - height / 2, `portrait-droid-${mood}`));
  face.setScale(140 / face.width);
  scene.tweens.add({ targets: face, y: face.y - 10, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  playSound(scene, 'sfx-droid-blip-1');
  return card;
}

/**
 * "Time for a stretch!" A few things to do, then "Keep going" appears after
 * 10 seconds. `onDone` runs when the pilot taps it.
 */
export function showStretchCard(scene: Phaser.Scene, onDone: () => void = () => {}): void {
  const cx = GAME_W / 2;
  const cy = GAME_H / 2;
  const card = openCard(scene, 580, 'happy');
  card.keep(addText(scene, cx, cy - 190, PLAY_TIME_LINES.stretchTitle, 44, '#FFD277'));
  card.keep(addText(scene, cx, cy - 130, `"${PLAY_TIME_LINES.stretch}"`, 24, '#E8DCCB').setWordWrapWidth(580));

  // What to do, one line each
  STRETCH_STEPS.forEach((step, i) => {
    card.keep(addText(scene, cx, cy - 50 + i * 54, step, 30, '#9BE7FF'));
  });

  // A countdown, then the button
  let left = STRETCH_SECS;
  const countdown = card.keep(addText(scene, cx, cy + 175, `Stretch with me... ${left}`, 26, '#B9AECB'));
  scene.time.addEvent({
    delay: 1000,
    repeat: STRETCH_SECS - 1,
    callback: () => {
      left -= 1;
      if (left > 0) {
        countdown.setText(`Stretch with me... ${left}`);
        return;
      }
      countdown.setVisible(false);
      card.button(
        new Button(scene, cx, cy + 175, 'Keep going', () => {
          card.close();
          onDone();
        }, { width: 320, height: 86, size: 32, style: 'go', depth: DEPTH + 1 }),
      );
    },
  });
}

/**
 * "That's all for today!" for a pilot whose play time is used up.
 *
 *  - Hangar: runs `onHangar`. In co-op this also leaves the co-op game (like
 *    the lobby's Leave button), so the co-pilot isn't left waiting.
 *  - Grown-up: +15 min: asks the grown-up question, adds 15 minutes for today,
 *    closes the card and runs `onMoreTime`.
 */
export function showAllDoneCard(scene: Phaser.Scene, onHangar: () => void, onMoreTime: () => void = () => {}): void {
  const cx = GAME_W / 2;
  const cy = GAME_H / 2;
  const card = openCard(scene, 520, 'happy');
  card.keep(addText(scene, cx, cy - 150, PLAY_TIME_LINES.doneTitle, 44, '#FFD277'));
  card.keep(addText(scene, cx, cy - 85, `"${PLAY_TIME_LINES.done}"`, 28, '#E8DCCB').setWordWrapWidth(580));

  card.button(
    new Button(scene, cx, cy + 30, 'Hangar', () => {
      if (coop.active) coop.leave();
      card.close();
      onHangar();
    }, { width: 340, height: 90, size: 34, style: 'go', depth: DEPTH + 1 }),
  );
  card.button(
    new Button(scene, cx, cy + 165, 'Grown-up: +15 min', () => {
      askGrownUp(scene, () => {
        addGrownUpTime();
        card.close();
        onMoreTime();
      });
    }, { width: 340, height: 64, size: 22, style: 'quiet', depth: DEPTH + 1 }),
  );
}
