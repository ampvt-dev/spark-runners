/**
 * PLAY TIME (grown-ups): break reminders and daily limits.
 * Opened from the grown-ups area (ParentsScene).
 *
 *  - Stretch reminder: after this much play, the droid suggests a stretch at
 *    the next natural stop (a level's end, or the pause menu). Off, 20, 30,
 *    45 or 60 minutes. One button steps through the choices.
 *  - For each pilot: minutes played today, their daily limit (Off, 30, 45,
 *    60, 90 or 120 minutes), and "+15 min today".
 *
 * When a pilot's time is up they always finish the level they're in first.
 * It's a gentle house rule, not a lock: for a hard limit, use Screen Time
 * in the iPad's Settings. The rules are in src/systems/playTime.ts.
 *
 * On a tall phone the title and Done move to the screen's edges and the
 * boxes spread out (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, setupCamera } from '../config/display';
import { loadBigArt } from '../game/art';
import { commit, getSave } from '../game/session';
import {
  BREAK_CHOICES,
  LIMIT_CHOICES,
  addExtraTime,
  dayKey,
  minsLabel,
  minsToday,
  nextChoice,
  secsLeft,
} from '../systems/playTime';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { addText, box, Button, coverScreen } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

export class PlayTimeScene extends Phaser.Scene {
  private message = ''; // a line at the top, e.g. "Mo gets 15 more minutes today."

  constructor() {
    super('PlayTime');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(): void {
    setupCamera(this);
    this.message = '';
    this.draw();
  }

  /** Draws the whole screen again (simplest way to show a new choice). */
  private draw(): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.55);
    addText(this, cx, pinTop(m, 70), 'Play time', 52, '#FFD277');
    const intro = 'Gentle reminders. A level is never stopped halfway.';
    addText(this, cx, pinTop(m, 122), this.message || intro, 22, this.message ? '#9BE27A' : '#B9AECB').setWordWrapWidth(680);

    this.breakBox(spread(m, 250));
    const save = getSave();
    ([0, 1] as const).forEach((slot) => this.pilotBox(slot, save.profiles[slot], spread(m, 470 + slot * 230)));

    addText(this, cx, spread(m, 860), "For a hard lock, use Screen Time in the iPad's Settings.", 22, '#9BE7FF').setWordWrapWidth(680);
    new Button(this, cx, pinBottom(m, 950), 'Done', () => this.scene.start('Parents'), { width: 280, height: 76, size: 30 });
  }

  /** The stretch reminder: one button that steps through Off, 20, 30, 45, 60. */
  private breakBox(y: number): void {
    const cx = GAME_W / 2;
    const settings = getSave().settings;
    box(this, cx, y, 700, 150);
    addText(this, cx - 320, y - 28, 'Stretch reminder', 28).setOrigin(0, 0.5);
    addText(this, cx - 320, y + 22, 'After this much play, at the next stop.', 18, '#B9AECB').setOrigin(0, 0.5).setWordWrapWidth(380).setAlign('left');
    const label = settings.breakEveryMins > 0 ? `Every ${settings.breakEveryMins} min` : 'Off';
    new Button(this, cx + 205, y, label, () => {
      settings.breakEveryMins = nextChoice(BREAK_CHOICES, settings.breakEveryMins);
      commit();
      this.message = '';
      this.draw();
    }, { width: 250, height: 76, size: 26, style: settings.breakEveryMins > 0 ? 'go' : 'quiet' });
  }

  /** One pilot: minutes played today, their daily limit, and "+15 min today". */
  private pilotBox(slot: 0 | 1, p: Profile | null, y: number): void {
    const cx = GAME_W / 2;
    box(this, cx, y, 700, 200);
    if (!p) {
      addText(this, cx, y, `Pilot ${slot + 1}: empty`, 28, '#7D7290');
      return;
    }
    const today = dayKey(new Date());
    const pt = p.playTime;
    addText(this, cx, y - 62, `Pilot ${slot + 1}: ${p.name}`, 28, '#FFD277');
    addText(this, cx, y - 20, this.todayLine(p, today), 22, '#E8DCCB').setWordWrapWidth(660);

    new Button(this, cx - 170, y + 50, `Daily limit: ${minsLabel(pt.limitMins)}`, () => {
      pt.limitMins = nextChoice(LIMIT_CHOICES, pt.limitMins);
      commit();
      this.message = '';
      this.draw();
    }, { width: 310, height: 72, size: 24, style: pt.limitMins > 0 ? 'go' : 'quiet' });

    // +15 minutes only means something when there's a limit
    new Button(this, cx + 170, y + 50, '+15 min today', () => {
      addExtraTime(pt, today);
      commit();
      this.message = `${p.name} gets 15 more minutes today.`;
      this.draw();
    }, { width: 310, height: 72, size: 24 }).setEnabled(pt.limitMins > 0);
  }

  /** "Played today: 25 min · 35 min left" */
  private todayLine(p: Profile, today: string): string {
    const played = `Played today: ${minsToday(p.playTime, today)} min`;
    const left = secsLeft(p.playTime, today);
    if (left === null) return played; // no limit
    if (left === 0) return `${played} · Time's up for today`;
    return `${played} · ${Math.ceil(left / 60)} min left`;
  }
}
