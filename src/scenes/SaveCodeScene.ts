/**
 * RESTORE FROM A SAVE CODE (Parent area).
 *
 * Type the code on the big keyboard (or Paste it), tap Restore, check who
 * it is, and confirm. The keyboard only has the letters codes use: no I, L,
 * O or U, so nothing can be mistaken for something else.
 *
 * On a tall phone the title goes to the top edge, Back and Restore to the
 * bottom edge, and the keys get taller (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { PALETTE } from '../data/palette';
import { commit, getSave } from '../game/session';
import type { Profile } from '../systems/save';
import { cleanCode, codeLines, readSaveCode } from '../systems/saveCode';
import { loadBigArt } from '../game/art';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { addText, box, Button, coverScreen } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import type { ParentsData } from './ParentsScene';

const ROWS = ['01234567', '89ABCDEF', 'GHJKMNPQ', 'RSTVWXYZ'];
const MAX_LETTERS = 128; // codes grow a little with every world; the longest (a full garage and Star levels everywhere) is about 110

export class SaveCodeScene extends Phaser.Scene {
  private slot: 0 | 1 = 0;
  private code = '';
  private codeText!: Phaser.GameObjects.Text;
  private note!: Phaser.GameObjects.Text;
  private found: Profile | null = null; // the pilot in the code, waiting for "Yes"

  constructor() {
    super('SaveCode');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: { slot: 0 | 1 }): void {
    setupCamera(this);
    this.slot = data.slot;
    this.code = '';
    this.found = null;
    this.drawKeyboard();
  }

  private drawKeyboard(): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.55);
    addText(this, cx, pinTop(m, 70), `Restore Pilot ${this.slot + 1}`, 46, '#FFD277');
    addText(this, cx, pinTop(m, 120), 'Type the save code. Dashes are added for you.', 22, '#B9AECB');

    const codeY = spread(m, 210);
    box(this, cx, codeY, 700, 100, PALETTE.canopy, 0x10302f);
    this.codeText = addText(this, cx, codeY, '', 34).setAlign('center');
    this.note = addText(this, cx, codeY + 80, '', 24, '#FF9F8F');
    this.refresh();

    const keyW = 78;
    const keyH = isSmallScreen() ? 88 : 72; // taller keys on a phone, for fingers
    const keysTop = spread(m, 380);
    ROWS.forEach((row, r) => {
      [...row].forEach((ch, c) => {
        const x = cx + (c - 3.5) * (keyW + 8);
        const y = keysTop + r * (keyH + 10);
        new Button(this, x, y, ch, () => this.type(ch), { width: keyW, height: keyH, size: 30 });
      });
    });
    const y = keysTop + 4 * (keyH + 10);
    new Button(this, cx - 230, y, 'Paste', () => this.paste(), { width: 200, height: keyH, size: 26 });
    new Button(this, cx, y, 'Erase', () => this.erase(), { width: 200, height: keyH, size: 26, style: 'danger' });
    new Button(this, cx + 230, y, 'Clear', () => this.setCode(''), { width: 200, height: keyH, size: 26, style: 'quiet' });

    new Button(this, cx - 170, pinBottom(m, 930), 'Back', () => this.scene.start('Parents'), { width: 280, height: 80, size: 28, style: 'quiet' });
    new Button(this, cx + 170, pinBottom(m, 930), 'Restore', () => this.check(), { width: 280, height: 80, size: 30, style: 'go' });
  }

  private type(ch: string): void {
    if (this.code.length < MAX_LETTERS) this.setCode(this.code + ch);
  }

  private erase(): void {
    this.setCode(this.code.slice(0, -1));
  }

  private setCode(code: string): void {
    this.code = cleanCode(code).slice(0, MAX_LETTERS);
    this.note.setText('');
    this.refresh();
  }

  private refresh(): void {
    const shown = this.code.match(/.{1,4}/g)?.join('-') ?? '';
    // A long code is split onto two, three or four lines, the same way the Grown-ups screen shows it
    this.codeText.setText(shown ? codeLines(shown) : '....-....-....').setColor(shown ? '#FFFFFF' : '#5A4E72');
    // Smaller letters so a long code fits the box (three lines for a late-game code, four for the very longest)
    this.codeText.setFontSize(this.code.length > 96 ? 18 : this.code.length > 64 ? 22 : this.code.length > 36 ? 26 : 34);
  }

  /** Pastes a code copied from somewhere else (a message, a note). */
  private paste(): void {
    navigator.clipboard
      ?.readText()
      .then((text) => this.setCode(text))
      .catch(() => this.note.setText("Couldn't paste here. Please type it."));
  }

  private check(): void {
    const result = readSaveCode(this.code, this.slot === 0 ? 1 : 2);
    if (!result.ok) {
      const why = {
        empty: 'Type a code first.',
        typo: 'That code has a typo. Check each letter.',
        newer: 'That code is from a newer game. Update first.',
      };
      this.note.setText(why[result.reason]);
      return;
    }
    this.found = result.profile;
    this.drawConfirm();
  }

  /** "Is this the right pilot?" */
  private drawConfirm(): void {
    const p = this.found!;
    const cx = GAME_W / 2;
    const dy = spread(currentMenuLayout(), 420) - 420; // the box spreads down a little on a phone (0 on an iPad)
    this.children.removeAll(true);
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.55);
    box(this, cx, dy + 420, 680, 420);
    addText(this, cx, dy + 270, 'Found a pilot!', 44, '#9BE27A');
    addText(this, cx, dy + 350, `${p.name} (${p.difficulty === 'ace' ? 'Ace' : 'Cadet'})`, 40);
    addText(this, cx, dy + 410, `${p.scrap.toLocaleString('en-US')} scrap · ${p.campaign.levelsDone.length} levels cleared`, 24, '#B9AECB');
    const old = getSave().profiles[this.slot];
    const where = old ? `This replaces ${old.name} in Pilot ${this.slot + 1}.` : `Into Pilot ${this.slot + 1}.`;
    addText(this, cx, dy + 490, where, 26, old ? '#FF9F8F' : '#E8DCCB');
    addText(this, cx, dy + 560, 'Their play time and checkpoint start fresh.', 20, '#7D7290');

    const by = spread(currentMenuLayout(), 760);
    new Button(this, cx - 170, by, 'Cancel', () => this.drawKeyboardAgain(), { width: 280, height: 84, size: 28, style: 'quiet' });
    new Button(this, cx + 170, by, old ? 'Yes, replace' : 'Yes, restore', () => this.restore(), { width: 280, height: 84, size: 28, style: 'go' });
  }

  private drawKeyboardAgain(): void {
    const code = this.code;
    this.drawKeyboard();
    this.setCode(code);
  }

  private restore(): void {
    const p = this.found!;
    getSave().profiles[this.slot] = p;
    commit();
    this.scene.start('Parents', { message: `${p.name} is back! Welcome home, pilot.` } satisfies ParentsData);
  }
}
