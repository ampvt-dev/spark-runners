/**
 * PAUSE: shown on top of the level when you tap pause, or automatically
 * when the iPad switches to another app.
 *
 * In co-op, pausing pauses every co-pilot too: they see "<name> paused" and
 * wait. The game goes on once nobody is pausing. "Start over" isn't offered
 * in co-op (every iPad would have to agree).
 *
 * If it's time for a stretch break (src/game/playClock.ts), the droid's
 * stretch card shows on top of the pause menu first.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { music } from '../game/music';
import { breakIsDue, startBreak } from '../game/playClock';
import { musicToggle } from '../ui/musicToggle';
import { showStretchCard } from '../ui/playTimeCards';
import { addText, coverScreen, panel, textButton } from '../ui/widgets';
import { coopHome } from './CoopScene';
import type { LevelScene } from './LevelScene';

export interface PauseData {
  coop?: boolean; // we paused a co-op mission
  others?: number; // how many co-pilots are flying with us
  partner?: string; // our co-pilot paused (their name): we just wait
}

export class PauseScene extends Phaser.Scene {
  constructor() {
    super('Pause');
  }

  create(data: PauseData = {}): void {
    setupCamera(this);
    const cx = GAME_W / 2;
    const cy = GAME_H / 2;
    const level = this.scene.get('Level') as LevelScene;

    // Dim the game behind (all of a phone's screen too), and swallow taps so they don't reach the level
    coverScreen(this, 0x000000, 0.55).setInteractive();
    panel(this, cx, cy, 500, 660);

    if (data.partner || data.coop) {
      const waiting = !!data.partner;
      addText(this, cx, cy - 260, waiting ? `${data.partner} paused` : 'Paused', waiting ? 44 : 60);
      addText(this, cx, cy - 190, waiting ? 'Waiting for your co-pilot...' : (data.others ?? 1) > 1 ? 'Your co-pilots are waiting too.' : 'Your co-pilot is waiting too.', 26, '#E8DCCB');
      if (!waiting) textButton(this, cx, cy - 80, 'Resume', () => this.resumeLevel());
      textButton(this, cx, cy + 60, 'Leave mission', () => {
        level.leaveCoopMission(); // keeps your scrap; your co-pilots fly on
        this.scene.stop('Level');
        this.scene.start(coopHome());
      });
      musicToggle(this, cx, cy + 262);
      if (!waiting) {
        this.input.keyboard?.on('keydown-P', () => this.resumeLevel());
        this.input.keyboard?.on('keydown-ESC', () => this.resumeLevel());
        this.stretchIfDue(); // (only when we paused: our co-pilot's pause could end any moment)
      }
      return;
    }

    addText(this, cx, cy - 260, 'Paused', 60);
    addText(this, cx, cy - 190, 'Catching our breath. Good idea!', 26, '#E8DCCB');

    textButton(this, cx, cy - 80, 'Resume', () => this.resumeLevel());
    textButton(this, cx, cy + 40, 'Start over', () => {
      music.duck(false);
      this.scene.start('Level', { levelId: level.levelId, stars: level.stars }); // (a Star level starts over at the same star)
    });
    textButton(this, cx, cy + 160, 'Hangar', () => {
      level.bankAndQuit(); // keep the scrap you've collected
      this.scene.stop('Level');
      this.scene.start('Hangar');
    });
    musicToggle(this, cx, cy + 262);

    this.input.keyboard?.on('keydown-P', () => this.resumeLevel());
    this.input.keyboard?.on('keydown-ESC', () => this.resumeLevel());
    this.stretchIfDue();
  }

  /** Played a while? A pause is a good time for a stretch. */
  private stretchIfDue(): void {
    if (!breakIsDue()) return;
    startBreak();
    showStretchCard(this);
  }

  private resumeLevel(): void {
    // Close first: if a co-pilot is still pausing, the level opens this screen again as "<name> paused"
    this.scene.stop();
    (this.scene.get('Level') as LevelScene).resumeFromPause();
  }
}
