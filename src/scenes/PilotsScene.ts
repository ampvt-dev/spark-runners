/**
 * PILOTS: "Who's flying?" Two pilot slots, one for each kid.
 * Tap a pilot to go to their Hangar, or make a new one.
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { avatarPortrait } from '../data/names';
import { WORLDS } from '../data/worlds';
import { addArt, loadBigArt } from '../game/art';
import { music } from '../game/music';
import { getSave, setActiveSlot } from '../game/session';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { addText, box, Button, fitImage } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { playStories } from './StoryScene';
import { currentWorld } from '../systems/galaxy';

const CARD_W = 660;
const CARD_H = 250;

export class PilotsScene extends Phaser.Scene {
  constructor() {
    super('Pilots');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(): void {
    // (On a phone: the back button goes up by the notch and the cards spread out. iPads: unchanged.)
    const m = setupCamera(this);
    drawMenuBackground(this);
    music.play(this, 'title');

    addText(this, GAME_W / 2, spread(m, 150), "Who's flying?", 60, '#FFD277');
    new Button(this, 110, pinTop(m, 60), '< Title', () => this.scene.start('Title'), { width: 160, height: 64, size: 24, style: 'quiet' });

    const save = getSave();
    ([0, 1] as const).forEach((slot) => {
      const y = spread(m, 380 + slot * 320);
      const profile = save.profiles[slot];
      if (profile) this.pilotCard(slot, y, profile);
      else this.emptyCard(slot, y);
    });

    addText(this, GAME_W / 2, pinBottom(m, 960), 'Each pilot has their own ship and scrap.', 22, '#B9AECB');
  }

  private pilotCard(slot: 0 | 1, y: number, p: Profile): void {
    const cx = GAME_W / 2;
    const card = this.add.container(cx, y, [box(this, 0, 0, CARD_W, CARD_H)]);
    const face = fitImage(addArt(this, -CARD_W / 2 + 115, 0, avatarPortrait(p.avatar)), 170);
    const name = addText(this, -CARD_W / 2 + 220, -62, p.name, 48).setOrigin(0, 0.5);
    const chip = addText(this, -CARD_W / 2 + 222, -8, p.difficulty === 'ace' ? 'Ace' : 'Cadet', 24, p.difficulty === 'ace' ? '#FF9FBD' : '#9BE27A').setOrigin(0, 0.5);
    const world = currentWorld(p.campaign, WORLDS); // the world they're up to
    const done = world.levels.filter((id) => p.campaign.levelsDone.includes(id)).length;
    const info = addText(this, -CARD_W / 2 + 222, 40, `Scrap: ${p.scrap.toLocaleString('en-US')}`, 26, '#FFD277').setOrigin(0, 0.5);
    const levels = addText(this, -CARD_W / 2 + 222, 82, `${world.name}: ${done} / ${world.levels.length} levels`, 22, '#E8DCCB').setOrigin(0, 0.5);
    card.add([face, name, chip, info, levels]);

    card.setSize(CARD_W, CARD_H).setInteractive(new Phaser.Geom.Rectangle(0, 0, CARD_W, CARD_H), Phaser.Geom.Rectangle.Contains);
    card.on('pointerdown', () => card.setScale(0.97));
    card.on('pointerout', () => card.setScale(1));
    card.on('pointerup', () => {
      card.setScale(1);
      setActiveSlot(slot);
      playStories(this, ['prologue'], 'Hangar'); // the prologue, if this pilot hasn't seen it
    });

    // A small Edit button to change the name or picture
    new Button(this, cx + CARD_W / 2 - 80, y - CARD_H / 2 + 46, 'Edit', () => this.scene.start('PilotEdit', { slot, mode: 'edit' }), {
      width: 110,
      height: 56,
      size: 22,
      style: 'quiet',
      depth: 210,
    });
  }

  private emptyCard(slot: 0 | 1, y: number): void {
    new Button(this, GAME_W / 2, y, '+ New pilot', () => this.scene.start('PilotEdit', { slot, mode: 'new' }), {
      width: CARD_W,
      height: CARD_H,
      size: 44,
      style: 'normal',
    });
  }
}
