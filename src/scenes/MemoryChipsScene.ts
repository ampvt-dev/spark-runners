/**
 * MEMORY CHIPS: watch the chips you've found.
 *
 * Every chip has a card. Found ones show their title and a Watch button;
 * missing ones show "???" and, once you can play the level it's hidden in,
 * a hint saying which level to search.
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { MEMORY_CHIPS, type MemoryChip } from '../data/memoryChips';
import { getLevel } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { loadBigArt, tex } from '../game/art';
import { activeProfile } from '../game/session';
import { music } from '../game/music';
import { isLevelOpen } from '../systems/unlocks';
import { addText, box, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { replayStory } from './StoryScene';

const PER_PAGE = 10; // 2 columns of 5
const CARD_W = 340;
const CARD_H = 130;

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
    const owned = activeProfile().campaign.memoryChips;
    const found = MEMORY_CHIPS.filter((c) => owned.includes(c.id)).length;
    const cx = GAME_W / 2;
    addText(this, cx, 70, 'Memory Chips', 54, '#FF8FD8');
    addText(this, cx, 124, `${found} of ${MEMORY_CHIPS.length} found. Old logs from Null's memory.`, 22, '#E8DCCB');

    const pages = Math.max(1, Math.ceil(MEMORY_CHIPS.length / PER_PAGE));
    const onPage = MEMORY_CHIPS.slice(this.page * PER_PAGE, (this.page + 1) * PER_PAGE);
    onPage.forEach((chip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      this.card(cx + (col === 0 ? -1 : 1) * (CARD_W / 2 + 10), 230 + row * (CARD_H + 14), chip, owned.includes(chip.id));
    });

    if (pages > 1) {
      addText(this, cx, 900, `Page ${this.page + 1} of ${pages}`, 22, '#B9AECB');
      new Button(this, cx - 200, 900, '<', () => this.turn(-1), { width: 90, height: 64, size: 30 }).setEnabled(this.page > 0);
      new Button(this, cx + 200, 900, '>', () => this.turn(1), { width: 90, height: 64, size: 30 }).setEnabled(this.page < pages - 1);
    }
    new Button(this, cx, 970, 'Back to the galaxy', () => this.scene.start('Galaxy'), { width: 340, height: 70, size: 26, style: 'quiet' });
  }

  /** One chip: its number, its title (or ???) and a Watch button or a hint. */
  private card(x: number, y: number, chip: MemoryChip, have: boolean): void {
    const n = MEMORY_CHIPS.indexOf(chip) + 1;
    box(this, x, y, CARD_W, CARD_H);
    this.add.image(x - CARD_W / 2 + 44, y, tex(this, 'icon-memory-chip')).setDisplaySize(56, 56).setAlpha(have ? 1 : 0.3);
    addText(this, x + 30, y - 34, `Chip ${n}`, 18, '#B9AECB');
    if (have) {
      addText(this, x + 30, y - 4, chip.scene.title, 22, '#FFD277').setWordWrapWidth(CARD_W - 110);
      new Button(this, x + 30, y + 38, 'Watch', () => replayStory(this, [chip.id], 'Chips'), { width: 150, height: 44, size: 20, style: 'go' });
    } else {
      addText(this, x + 30, y - 4, '???', 30, '#7D7290');
      const open = isLevelOpen(activeProfile().campaign, WORLDS, chip.levelId);
      addText(this, x + 30, y + 38, open ? `Hidden in ${getLevel(chip.levelId).name}` : 'Keep exploring!', 18, '#9D90B0').setWordWrapWidth(CARD_W - 110);
    }
  }

  private turn(by: number): void {
    this.page += by;
    this.draw();
  }
}
