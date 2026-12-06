/**
 * PARENT AREA: for grown-ups. Open it by holding the logo on the title
 * screen for 3 seconds (little fingers rarely hold that long) and answering
 * a grown-up question.
 *
 * For each pilot:
 *  - their SAVE CODE, to write down or copy (see src/systems/saveCode.ts),
 *  - Restore: bring a pilot back from a code (on this iPad or a new one),
 *  - switch between Cadet and Ace,
 *  - delete the pilot (tap twice, to be sure).
 *
 * Under the pilots: Online scores on/off, for the Endless world leaderboard
 * (src/ui/OnlineScoresSwitch.ts; it only shows once the leaderboard is approved).
 *
 * At the bottom: Graphics (src/scenes/SettingsScene.ts), Play time (break
 * reminders and daily limits: src/scenes/PlayTimeScene.ts) and Done.
 *
 * On a tall phone the title and buttons move to the screen's edges and the
 * cards spread out (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { LEVELS } from '../data/levels';
import { WORLDS } from '../data/worlds';
import { commit, getSave } from '../game/session';
import type { Profile } from '../systems/save';
import { codeLines, makeSaveCode } from '../systems/saveCode';
import { loadBigArt } from '../game/art';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { drawOnlineScoresSwitch } from '../ui/OnlineScoresSwitch';
import { addText, box, Button, coverScreen } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

/**
 * A pilot card's height, and where each line sits in it: taller on a phone, where the words are bigger.
 * codeY3 is where a long three-line code sits. On the iPad card there's no room for the
 * "Save code" label above three lines, so it's left out there (showLabel3).
 * codeY4: the very longest codes take four lines, and never have the label.
 */
const CARD_LOOKS = {
  ipad: { h: 270, nameY: -100, statsY: -62, labelY: -36, codeY: 10, codeY3: 2, codeY4: 2, showLabel3: false, buttonsY: 85 },
  phone: { h: 340, nameY: -128, statsY: -88, labelY: -56, codeY: -6, codeY3: 16, codeY4: 8, showLabel3: true, buttonsY: 112 },
};

export interface ParentsData {
  message?: string; // a line to show at the top, e.g. "Bolt is back!"
}

export class ParentsScene extends Phaser.Scene {
  private message = '';
  private confirmDelete: 0 | 1 | null = null; // the pilot whose Delete was tapped once
  private copied: 0 | 1 | null = null;

  constructor() {
    super('Parents');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: ParentsData = {}): void {
    setupCamera(this);
    this.message = data.message ?? '';
    this.confirmDelete = null;
    this.copied = null;
    this.draw();
  }

  private draw(): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.55);
    addText(this, cx, pinTop(m, 70), 'Grown-ups', 52, '#FFD277');
    // (on a phone the bigger words wrap onto two lines, so they sit a little lower, clear of the title)
    addText(this, cx, pinTop(m, isSmallScreen() ? 134 : 120), this.message || 'Write down each save code, in case this iPad loses the game.', 22, this.message ? '#9BE27A' : '#B9AECB')
      .setWordWrapWidth(680);

    const save = getSave();
    ([0, 1] as const).forEach((slot) => this.pilotCard(slot, save.profiles[slot], spread(m, 300 + slot * 300)));
    drawOnlineScoresSwitch(this, spread(m, 805), () => this.draw()); // the world leaderboard on/off (once it's approved)

    const by = pinBottom(m, 940);
    new Button(this, cx - 245, by, 'Graphics', () => this.scene.start('Settings'), { width: 225, height: 76, size: 26, style: 'quiet' });
    new Button(this, cx, by, 'Play time', () => this.scene.start('PlayTime'), { width: 225, height: 76, size: 26 });
    new Button(this, cx + 245, by, 'Done', () => this.scene.start('Title'), { width: 225, height: 76, size: 30 });
  }

  private pilotCard(slot: 0 | 1, p: Profile | null, y: number): void {
    const cx = GAME_W / 2;
    const look = isSmallScreen() ? CARD_LOOKS.phone : CARD_LOOKS.ipad;
    box(this, cx, y, 700, look.h);
    const restore = () => this.scene.start('SaveCode', { slot });

    if (!p) {
      addText(this, cx, y - 80, `Pilot ${slot + 1}: empty`, 30, '#7D7290');
      addText(this, cx, y - 25, 'Bring a pilot back from a save code:', 22, '#E8DCCB');
      new Button(this, cx, y + 55, 'Restore from code', restore, { width: 340, height: 72, size: 26, style: 'go' });
      return;
    }

    const trail = WORLDS.flatMap((w) => w.levels);
    const cleared = p.campaign.levelsDone.filter((id) => trail.includes(id)).length;
    const secrets = LEVELS.flatMap((l) => l.secrets ?? []).length;
    addText(this, cx, y + look.nameY, `Pilot ${slot + 1}: ${p.name} (${p.difficulty === 'ace' ? 'Ace' : 'Cadet'})`, 30, '#FFD277');
    addText(this, cx, y + look.statsY, `${p.scrap.toLocaleString('en-US')} scrap · ${cleared} of ${trail.length} levels · ${p.campaign.secretsFound.length} of ${secrets} secrets`, 20, '#B9AECB');
    const code = makeSaveCode(p);
    const lines = codeLines(code);
    const threeLines = lines.split('\n').length > 2; // a late-game code with a big garage: smaller letters, so it fits
    const fourLines = lines.split('\n').length > 3; // the very longest (Star levels everywhere too): smaller still
    if (!threeLines || (look.showLabel3 && !fourLines)) addText(this, cx, y + look.labelY, 'Save code', 18, '#7D7290');
    const codeY = fourLines ? look.codeY4 : threeLines ? look.codeY3 : look.codeY;
    addText(this, cx, y + codeY, lines, fourLines ? 18 : threeLines ? 22 : 26, '#FFFFFF')
      .setAlign('center')
      .setLineSpacing(fourLines ? 0 : threeLines ? 2 : 4);

    const by = y + look.buttonsY;
    new Button(this, cx - 255, by, this.copied === slot ? 'Copied!' : 'Copy code', () => this.copy(slot, code), { width: 160, height: 64, size: 20 });
    new Button(this, cx - 85, by, 'Restore', restore, { width: 160, height: 64, size: 20 });
    new Button(this, cx + 85, by, p.difficulty === 'ace' ? 'Make Cadet' : 'Make Ace', () => this.switchDifficulty(p), {
      width: 160,
      height: 64,
      size: 20,
    });
    const sure = this.confirmDelete === slot;
    new Button(this, cx + 255, by, sure ? 'Sure? Tap!' : 'Delete', () => this.delete(slot), { width: 160, height: 64, size: 20, style: 'danger' });
  }

  private copy(slot: 0 | 1, code: string): void {
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        this.copied = slot;
        this.draw();
      })
      .catch(() => {
        this.message = "Couldn't copy here. Please write the code down.";
        this.draw();
      });
  }

  /** Cadet is gentler (cheaper parts, keep all scrap when downed). Prices change from now on. */
  private switchDifficulty(p: Profile): void {
    p.difficulty = p.difficulty === 'ace' ? 'cadet' : 'ace';
    commit();
    this.message = `${p.name} is now ${p.difficulty === 'ace' ? 'an Ace' : 'a Cadet'}.`;
    this.draw();
  }

  /** First tap asks "Sure?", the second deletes. */
  private delete(slot: 0 | 1): void {
    if (this.confirmDelete !== slot) {
      this.confirmDelete = slot;
      this.draw();
      return;
    }
    const save = getSave();
    const name = save.profiles[slot]?.name ?? 'The pilot';
    save.profiles[slot] = null;
    commit();
    this.confirmDelete = null;
    this.message = `${name} was deleted.`;
    this.draw();
  }
}
