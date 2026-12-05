/**
 * MEMORY CHIPS: watch the chips you've found.
 *
 * Every chip has a card. Found ones show their title and a Watch button;
 * missing ones show "???" and, once you can play the level it's hidden in,
 * a hint saying which level to search.
 *
 * On a tall phone the cards get taller (their text is bigger), the title
 * goes to the top edge and the buttons to the bottom (src/systems/screenLayout.ts).
 *
 * Chips found in the campaign AND in Supernova all show here (the Far Rift's
 * chips can only be found in Supernova).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { MEMORY_CHIPS, type MemoryChip } from '../data/memoryChips';
import { getLevel } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { loadBigArt, tex } from '../game/art';
import { activeProfile } from '../game/session';
import { music } from '../game/music';
import { isLevelOpen } from '../systems/unlocks';
import { chipsFound } from '../systems/supernova';
import { pinBottom, pinTop } from '../systems/screenLayout';
import { addText, box, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { replayStory } from './StoryScene';

const PER_PAGE = 10; // 2 columns of 5
const CARD_W = 340;
/** Card height, and where things sit inside it: taller on a phone, where the text is bigger. */
const LOOKS = {
  ipad: { h: 130, labelY: -34, titleY: -4, bottomY: 38 },
  phone: { h: 176, labelY: -60, titleY: -16, bottomY: 48 },
};

export class MemoryChipsScene extends Phaser.Scene {
  private page = 0;

  constructor() {
    super('Chips');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt(true));
  }

  create(data: { page?: number } = {}): void {
    setupCamera(this);
    music.play(this, 'hangar');
    this.page = data.page ?? 0;
    this.draw();
  }

  private draw(): void {
    this.children.removeAll(true);
    drawMenuBackground(this, true);
    const owned = chipsFound(activeProfile()); // from both modes
    const found = MEMORY_CHIPS.filter((c) => owned.includes(c.id)).length;
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    const look = isSmallScreen() ? LOOKS.phone : LOOKS.ipad;
    addText(this, cx, pinTop(m, 70), 'Memory Chips', 54, '#FF8FD8');
    addText(this, cx, pinTop(m, 124), `${found} of ${MEMORY_CHIPS.length} found. Old logs from Null's memory.`, 22, '#E8DCCB');

    const pages = Math.max(1, Math.ceil(MEMORY_CHIPS.length / PER_PAGE));
    const onPage = MEMORY_CHIPS.slice(this.page * PER_PAGE, (this.page + 1) * PER_PAGE);
    onPage.forEach((chip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const top = pinTop(m, 230) + (look.h - LOOKS.ipad.h) / 2; // just under the title
      this.card(cx + (col === 0 ? -1 : 1) * (CARD_W / 2 + 10), top + row * (look.h + 14), chip, owned.includes(chip.id));
    });

    if (pages > 1) {
      const pageY = pinBottom(m, 900);
      addText(this, cx, pageY, `Page ${this.page + 1} of ${pages}`, 22, '#B9AECB');
      new Button(this, cx - 200, pageY, '<', () => this.turn(-1), { width: 90, height: 64, size: 30 }).setEnabled(this.page > 0);
      new Button(this, cx + 200, pageY, '>', () => this.turn(1), { width: 90, height: 64, size: 30 }).setEnabled(this.page < pages - 1);
    }
    new Button(this, cx, pinBottom(m, 970), 'Back to the galaxy', () => this.scene.start('Galaxy'), { width: 340, height: 70, size: 26, style: 'quiet' });
  }

  /** One chip: its number, its title (or ???) and a Watch button or a hint. */
  private card(x: number, y: number, chip: MemoryChip, have: boolean): void {
    const n = MEMORY_CHIPS.indexOf(chip) + 1;
    const look = isSmallScreen() ? LOOKS.phone : LOOKS.ipad;
    box(this, x, y, CARD_W, look.h);
    this.add.image(x - CARD_W / 2 + 44, y, tex(this, 'icon-memory-chip')).setDisplaySize(56, 56).setAlpha(have ? 1 : 0.3);
    addText(this, x + 30, y + look.labelY, `Chip ${n}`, 18, '#B9AECB');
    if (have) {
      addText(this, x + 30, y + look.titleY, chip.scene.title, 22, '#FFD277').setWordWrapWidth(CARD_W - 110);
      new Button(this, x + 30, y + look.bottomY, 'Watch', () => replayStory(this, [chip.id], 'Chips'), { width: 150, height: 44, size: 20, style: 'go' });
    } else {
      addText(this, x + 30, y + look.titleY, '???', 30, '#7D7290');
      const p = activeProfile();
      const open = isLevelOpen(p.campaign, WORLDS, chip.levelId) || (p.supernova.unlocked && isLevelOpen(p.supernova, WORLDS, chip.levelId));
      addText(this, x + 30, y + look.bottomY, open ? `Hidden in ${getLevel(chip.levelId).name}` : 'Keep exploring!', 18, '#9D90B0').setWordWrapWidth(CARD_W - 110);
    }
  }

  private turn(by: number): void {
    this.page += by;
    this.draw();
  }
}
