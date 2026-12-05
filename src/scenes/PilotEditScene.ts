/**
 * NEW PILOT (or EDIT PILOT): pick a picture, spell your name, choose
 * Cadet or Ace.
 *
 * The name keyboard is drawn by the game (big keys, no iPad keyboard popping up).
 *
 * On a tall phone the title and buttons move to the top and bottom edges,
 * the rest spreads out, and the keys get taller (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, isSmallScreen, setupCamera } from '../config/display';
import type { DifficultyId } from '../data/difficulty';
import { AVATARS, CALLSIGNS, NAME_MAX, avatarPortrait } from '../data/names';
import { PALETTE } from '../data/palette';
import { addArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { commit, createProfile, getSave, setActiveSlot } from '../game/session';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { addText, box, Button, fitImage } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { playStories } from './StoryScene';

export interface PilotEditData {
  slot: 0 | 1;
  mode: 'new' | 'edit';
}

const ROWS = ['ABCDEFG', 'HIJKLMN', 'OPQRSTU', 'VWXYZ'];

export class PilotEditScene extends Phaser.Scene {
  private edit!: PilotEditData;
  private name = '';
  private avatar = AVATARS[0];
  private nameText!: Phaser.GameObjects.Text;
  private nextButton!: Button;
  private rings: Phaser.GameObjects.Arc[] = [];
  private page: Phaser.GameObjects.GameObject[] = [];
  private m!: MenuLayout; // where things go on this screen (see setupCamera)

  constructor() {
    super('PilotEdit');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: PilotEditData): void {
    this.m = setupCamera(this);
    drawMenuBackground(this);
    this.edit = data;
    const existing = getSave().profiles[data.slot];
    this.name = data.mode === 'edit' && existing ? existing.name : '';
    this.avatar = data.mode === 'edit' && existing ? existing.avatar : Phaser.Utils.Array.GetRandom(AVATARS);
    this.rings = [];
    this.namePage();
  }

  private clearPage(): void {
    for (const obj of this.page) obj.destroy();
    this.page = [];
    this.rings = [];
  }

  private keep<T extends Phaser.GameObjects.GameObject>(obj: T): T {
    this.page.push(obj);
    return obj;
  }

  // --- Page 1: picture and name ------------------------------------------------------

  private namePage(): void {
    this.clearPage();
    const cx = GAME_W / 2;
    const m = this.m;
    this.keep(addText(this, cx, pinTop(m, 70), this.edit.mode === 'new' ? 'New pilot' : 'Edit pilot', 52, '#FFD277'));
    this.keep(new Button(this, 90, pinTop(m, 60), '< Back', () => this.scene.start('Pilots'), { width: 140, height: 60, size: 22, style: 'quiet' }).container);

    // Six pictures to choose from
    this.keep(addText(this, cx, spread(m, 150), 'Pick your picture', 26, '#E8DCCB'));
    AVATARS.forEach((avatar, i) => {
      const x = cx + (i - 2.5) * 116;
      const y = spread(m, 245);
      const ring = this.keep(this.add.circle(x, y, 54, 0x000000, 0).setStrokeStyle(6, PALETTE.supernovaGold));
      ring.setVisible(avatar === this.avatar);
      this.rings.push(ring);
      const face = this.keep(fitImage(addArt(this, x, y, avatarPortrait(avatar)), 96));
      face.setInteractive({ useHandCursor: true }).on('pointerup', () => {
        this.avatar = avatar;
        this.rings.forEach((r, j) => r.setVisible(j === i));
        playSound(this, 'sfx-ui-tap');
      });
    });

    // The name, as it's typed
    this.keep(addText(this, cx, spread(m, 345), 'Spell your name', 26, '#E8DCCB'));
    this.keep(box(this, cx, spread(m, 410), 460, 84, PALETTE.canopy, 0x10302f));
    this.nameText = this.keep(addText(this, cx, spread(m, 410), '', 46));
    this.refreshName();

    // The keyboard: big keys, easy to tap
    const keyW = 86;
    const keyH = isSmallScreen() ? 90 : 76; // taller keys on a phone, for fingers
    ROWS.forEach((row, r) => {
      [...row].forEach((letter, c) => {
        const x = cx + (c - 3) * (keyW + 6);
        const y = spread(m, 515) + r * (keyH + 8);
        this.keep(new Button(this, x, y, letter, () => this.type(letter), { width: keyW, height: keyH, size: 32 }).container);
      });
    });
    const lastY = spread(m, 515) + 3 * (keyH + 8);
    this.keep(new Button(this, cx + 2.5 * (keyW + 6), lastY, 'Erase', () => this.erase(), { width: keyW * 2 + 6, height: keyH, size: 26, style: 'danger' }).container);

    this.keep(new Button(this, cx - 170, pinBottom(m, 900), 'Random name', () => this.randomName(), { width: 300, height: 84, size: 28 }).container);
    this.nextButton = new Button(this, cx + 170, pinBottom(m, 900), this.edit.mode === 'new' ? 'Next' : 'Save', () => this.finishName(), {
      width: 300,
      height: 84,
      size: 32,
      style: 'go',
    });
    this.keep(this.nextButton.container);
    this.nextButton.setEnabled(this.name.length > 0);
  }

  private type(letter: string): void {
    if (this.name.length >= NAME_MAX) return;
    // First letter big, the rest small: "BOLT" becomes "Bolt"
    this.name += this.name.length === 0 ? letter : letter.toLowerCase();
    this.refreshName();
  }

  private erase(): void {
    this.name = this.name.slice(0, -1);
    this.refreshName();
  }

  private randomName(): void {
    const choices = CALLSIGNS.filter((n) => n !== this.name);
    this.name = Phaser.Utils.Array.GetRandom(choices);
    this.refreshName();
  }

  private refreshName(): void {
    this.nameText.setText(this.name || ' ').setColor(this.name ? '#FFFFFF' : '#7D7290');
    if (!this.name) this.nameText.setText('...');
    this.nextButton?.setEnabled(this.name.length > 0);
  }

  private finishName(): void {
    if (this.edit.mode === 'edit') {
      const p = getSave().profiles[this.edit.slot];
      if (p) {
        p.name = this.name;
        p.avatar = this.avatar;
        commit();
      }
      this.scene.start('Pilots');
      return;
    }
    this.difficultyPage();
  }

  // --- Page 2: Cadet or Ace (new pilots only) ------------------------------------------

  private difficultyPage(): void {
    this.clearPage();
    const cx = GAME_W / 2;
    const m = this.m;
    this.keep(addText(this, cx, pinTop(m, 90), `How tough, ${this.name}?`, 46, '#FFD277'));
    this.keep(new Button(this, 90, pinTop(m, 60), '< Back', () => this.namePage(), { width: 140, height: 60, size: 22, style: 'quiet' }).container);

    const choice = (y: number, id: DifficultyId, title: string, color: string, lines: string[]) => {
      const card = this.keep(this.add.container(cx, y, [box(this, 0, 0, 620, 280)]));
      card.add(addText(this, 0, -90, title, 52, color));
      lines.forEach((line, i) => card.add(addText(this, 0, -20 + i * 40, line, 26, '#E8DCCB')));
      card.setSize(620, 280).setInteractive(new Phaser.Geom.Rectangle(0, 0, 620, 280), Phaser.Geom.Rectangle.Contains);
      card.on('pointerdown', () => card.setScale(0.97));
      card.on('pointerout', () => card.setScale(1));
      card.on('pointerup', () => {
        playSound(this, 'sfx-ui-buy');
        createProfile(this.edit.slot, this.name, this.avatar, id);
        setActiveSlot(this.edit.slot);
        playStories(this, ['prologue'], 'Hangar'); // a new pilot starts with the story
      });
    };
    choice(spread(m, 330), 'cadet', 'Cadet', '#9BE27A', ['Slower robot bullets.', 'Cheaper parts. Keep all your scrap.', 'Great for learning!']);
    choice(spread(m, 680), 'ace', 'Ace', '#FF9FBD', ['The real deal.', 'Robots are tougher. Parts cost more.', 'For brave pilots only!']);
    this.keep(addText(this, cx, pinBottom(m, 920), 'You can only pick this once.', 22, '#B9AECB'));
  }
}
