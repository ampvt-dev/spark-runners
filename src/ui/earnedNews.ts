/**
 * EARNED NEWS: the results screen's gold line when a run earned a new paint
 * or sticker (src/systems/milestones.ts), with a little picture of it and a
 * happy fanfare. Two or more at once share one line.
 */
import Phaser from 'phaser';
import type { Cosmetic } from '../data/types';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { paintBlob } from '../scenes/PaintShop';
import { earnedLine } from '../systems/milestones';
import { addText, fitImage } from './widgets';

/** Waits this long (ms) before the fanfare, so it doesn't drown the scrap clinks. */
const FANFARE_DELAY_MS = 900;

/** Shows the news centered on (x, y). */
export function earnedNews(scene: Phaser.Scene, x: number, y: number, items: Cosmetic[]): void {
  if (items.length === 0) return;
  const first = items[0];
  const words = items.length === 1 ? earnedLine(first) : `${items.length} new paints and stickers earned!`;
  const text = addText(scene, x + 26, y, words, 24, '#FFD277');
  if (text.width > 560) text.setScale(560 / text.width);
  const left = text.x - text.displayWidth / 2 - 30;
  const picture =
    first.kind === 'paint' ? paintBlob(scene, left, y, first.color, 15) : fitImage(addArt(scene, left, y, first.art), 44);
  scene.tweens.add({ targets: [text, picture], scale: '*=1.06', duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  scene.time.delayedCall(FANFARE_DELAY_MS, () => playSound(scene, 'sfx-unlock'));
}
