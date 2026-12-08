/**
 * SHIP DOWN: shown over the level when your armor runs out.
 * There's no game over: you try again from the last checkpoint,
 * or go back to the Hangar to fix up your ship.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { music } from '../game/music';
import { activeProfile, commit } from '../game/session';
import { addText, coverScreen, panel, textButton } from '../ui/widgets';
import { countRun } from '../systems/milestones';
import type { RunCarry } from './LevelScene';

export interface DownedData {
  levelId: string;
  checkpoint: number; // seconds; 0 = the start of the level
  carry: RunCarry; // scrap already reduced for Ace pilots
  lost: number; // scrap that was lost going down
  stars?: number; // a Star level: trying again keeps its stars
}

const JOKES = ["Scrap happens. Let's rebuild!", 'Ouch. My circuits felt that.', 'New plan: dodge MORE.', 'That robot got lucky!'];

export class DownedScene extends Phaser.Scene {
  constructor() {
    super('Downed');
  }

  create(data: DownedData): void {
    setupCamera(this);
    const cx = GAME_W / 2;
    const cy = GAME_H / 2;

    coverScreen(this, 0x000000, 0.6).setInteractive(); // (all of a phone's screen too)
    panel(this, cx, cy, 560, 580);
    addText(this, cx, cy - 210, 'Ship down!', 60, '#E46A53');
    addText(this, cx, cy - 140, Phaser.Utils.Array.GetRandom(JOKES), 26, '#E8DCCB');

    const scrapLine =
      data.lost > 0 ? `You kept ${data.carry.collected} scrap (lost ${data.lost})` : `You kept all ${data.carry.collected} scrap`;
    addText(this, cx, cy - 80, scrapLine, 24, '#FFD277');

    const where = data.checkpoint > 0 ? 'Back to checkpoint' : 'Try again';
    textButton(this, cx, cy + 30, where, () => {
      music.duck(false);
      this.scene.stop();
      this.scene.start('Level', { levelId: data.levelId, startAt: data.checkpoint, carry: data.carry, stars: data.stars });
    }, 480);
    textButton(this, cx, cy + 160, 'Hangar', () => {
      // Bank what you kept, so you can spend it on a tougher ship.
      // The checkpoint stays saved: Missions offers "Continue!" from it.
      const profile = activeProfile();
      profile.scrap += data.carry.collected;
      countRun(profile, { robots: data.carry.scrapped, scrap: data.carry.collected, closeCalls: data.carry.closeCalls ?? 0 }); // (new paints show in the Paint Shop)
      commit();
      this.scene.stop('Level');
      this.scene.start('Hangar');
    }, 480);
  }
}
