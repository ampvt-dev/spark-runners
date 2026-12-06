/**
 * ENDLESS: the screen before an Endless run (opened from the galaxy map,
 * once the pilot has the true ending).
 *
 *  - Your best score (each pilot keeps their own, on this iPad).
 *  - Your CALLSIGN for the world leaderboard, like "Turbo Otter": pick each
 *    word with the arrows, or tap Re-roll. There's no typing anywhere, so a
 *    real name can never go online. (Only shown once a grown-up has approved
 *    the word pairs, and while online scores are on: see src/config/leaderboard.ts.)
 *  - How Endless works, and Start!
 *
 * On a tall phone the title and buttons move to the screen's edges and the
 * boxes spread out (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, setupCamera } from '../config/display';
import { ADJECTIVES, NOUNS } from '../data/callsigns';
import { loadBigArt } from '../game/art';
import { leaderboardEnabled } from '../game/leaderboardClient';
import { music } from '../game/music';
import { timeIsUpNow } from '../game/playClock';
import { activeProfile, commit } from '../game/session';
import { callsignName, rerollCallsign, stepWord, type Callsign } from '../systems/callsigns';
import { ENDLESS_LEVEL_ID, ENDLESS_SCRAP_CAP, callsignOf, distanceText, setCallsign } from '../systems/endless';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { showAllDoneCard } from '../ui/playTimeCards';
import { addText, box, Button, coverScreen } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

export class EndlessScene extends Phaser.Scene {
  constructor() {
    super('Endless');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(): void {
    setupCamera(this);
    music.play(this, 'hangar');
    this.draw();
  }

  /** Draws the whole screen again (the simplest way to show a new callsign). */
  private draw(): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    const p = activeProfile();
    const rec = p.endless;
    const online = leaderboardEnabled();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.5);

    addText(this, cx, pinTop(m, 70), 'Endless Run', 56, '#FFD277');
    addText(this, cx, pinTop(m, 128), 'Fly through every world. It keeps getting harder!', 22, '#E8DCCB').setWordWrapWidth(680);

    // Your best
    const bestY = spread(m, online ? 280 : 300);
    box(this, cx, bestY, 680, 190);
    addText(this, cx, bestY - 62, `${p.name}'s best`, 26, '#E8DCCB');
    if (rec.runs === 0) {
      addText(this, cx, bestY + 8, 'No runs yet!', 44, '#FFD277');
    } else {
      addText(this, cx, bestY - 4, rec.best.toLocaleString('en-US'), 56, '#FFD277');
      const runs = `${rec.runs} run${rec.runs === 1 ? '' : 's'}`;
      addText(this, cx, bestY + 56, `${distanceText(rec.bestMetres)} · ${rec.bestRobots} robots · ${runs}`, 20, '#B9AECB');
    }

    if (online) this.callsignBox(spread(m, 530));

    // How it works
    const howY = spread(m, online ? 735 : 560);
    const lines = [
      'Robots get tougher the further you fly.',
      "Beat each world's guard to warp to the next.",
      `You keep up to ${ENDLESS_SCRAP_CAP.toLocaleString('en-US')} scrap from each run.`,
    ];
    if (!online) {
      box(this, cx, howY, 680, 230);
      addText(this, cx, howY - 80, 'How it works', 30);
      lines.forEach((line, i) => addText(this, cx, howY - 25 + i * 48, line, 22, '#E8DCCB'));
    } else {
      addText(this, cx, howY, lines.join('\n'), 20, '#B9AECB').setLineSpacing(6);
    }

    // Buttons
    const by = pinBottom(m, 925);
    if (online) {
      new Button(this, cx - 250, by, '< Galaxy', () => this.scene.start('Galaxy'), { width: 210, height: 84, size: 26, style: 'quiet' });
      new Button(this, cx, by, 'Leaderboard', () => this.scene.start('Leaderboard', { back: 'Endless' }), { width: 230, height: 84, size: 26 });
      new Button(this, cx + 250, by, 'Start!', () => this.start(), { width: 210, height: 84, size: 34, style: 'go' });
    } else {
      new Button(this, cx - 170, by, '< Galaxy', () => this.scene.start('Galaxy'), { width: 280, height: 90, size: 28, style: 'quiet' });
      new Button(this, cx + 170, by, 'Start!', () => this.start(), { width: 280, height: 90, size: 36, style: 'go' });
    }
  }

  /** The callsign picker: arrows under each word, and a Re-roll button. No typing, ever. */
  private callsignBox(y: number): void {
    const cx = GAME_W / 2;
    const rec = activeProfile().endless;
    const before = { adj: rec.adj, noun: rec.noun };
    const c = callsignOf(rec); // picks one at random the very first time
    if (c.adj !== before.adj || c.noun !== before.noun) commit();

    box(this, cx, y, 680, 270);
    addText(this, cx, y - 102, 'Your leaderboard name', 24, '#E8DCCB');
    addText(this, cx, y - 52, callsignName(c), 46, '#8FF3FF');

    // Each word has its own arrows: < Turbo >   < Otter >
    const pickRow = y + 22;
    this.wordPicker(cx - 170, pickRow, ADJECTIVES[c.adj], (step) => this.choose({ adj: stepWord(c.adj, step, ADJECTIVES.length), noun: c.noun }));
    this.wordPicker(cx + 170, pickRow, NOUNS[c.noun], (step) => this.choose({ adj: c.adj, noun: stepWord(c.noun, step, NOUNS.length) }));
    new Button(this, cx, y + 95, 'Re-roll', () => this.choose(rerollCallsign(c)), { width: 220, height: 64, size: 26, style: 'go' });
  }

  /** One word with a < and > button either side. */
  private wordPicker(x: number, y: number, word: string, step: (dir: 1 | -1) => void): void {
    addText(this, x, y, word, 26);
    new Button(this, x - 118, y, '<', () => step(-1), { width: 60, height: 60, size: 30, style: 'quiet' });
    new Button(this, x + 118, y, '>', () => step(1), { width: 60, height: 60, size: 30, style: 'quiet' });
  }

  private choose(c: Callsign): void {
    setCallsign(activeProfile().endless, c);
    commit();
    this.draw();
  }

  private start(): void {
    // No new run once today's play time is up (a grown-up can add 15 minutes)
    if (timeIsUpNow()) {
      showAllDoneCard(this, () => this.scene.start('Hangar'));
      return;
    }
    this.scene.start('Level', { levelId: ENDLESS_LEVEL_ID });
  }
}
