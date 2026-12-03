/**
 * RESULTS: shown after you clear a level.
 *
 * Adds up the scrap (with bonuses), saves it to your pilot, and counts it
 * up with satisfying clinks.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { getLevel } from '../data/registry';
import { addArt, hasRealArt } from '../game/art';
import { playSound } from '../game/audio';
import { activeProfile, commit } from '../game/session';
import { payout } from '../systems/economy';
import { addText, panel, textButton } from '../ui/widgets';
import type { RunReport } from './LevelScene';

export class ResultsScene extends Phaser.Scene {
  constructor() {
    super('Results');
  }

  create(report: RunReport): void {
    setupCamera(this);
    const level = getLevel(report.levelId);
    const pay = payout({ collected: report.collected, cleared: true, armorLost: report.armorLost });

    // Save first, so closing the app now can't lose the scrap
    const profile = activeProfile();
    const before = profile.scrap;
    profile.scrap += pay.total;
    profile.stats.robotsScrapped += report.scrapped;
    profile.stats.playSecs += Math.round(report.secs);
    if (!profile.campaign.levelsDone.includes(level.id)) profile.campaign.levelsDone.push(level.id);
    delete profile.campaign.checkpoint;
    commit();

    const cx = GAME_W / 2;
    this.add.rectangle(cx, GAME_H / 2, GAME_W, GAME_H, 0x211a2b);
    panel(this, cx, 500, 640, 880);
    addText(this, cx, 128, 'Level clear!', 64, '#FFD277');
    addText(this, cx, 190, level.name, 30, '#E8DCCB');

    // The droid's line (with its portrait once the art exists)
    if (hasRealArt('portrait-droid-happy')) {
      const face = addArt(this, cx - 230, 268, 'portrait-droid-happy');
      face.setScale(face.scale * 0.4);
    }
    addText(this, cx, 268, `"${level.clearLine}"`, 26).setWordWrapWidth(520);

    const rows: [string, string, boolean][] = [
      ['Robots scrapped', `${report.scrapped} / ${report.seen}`, true],
      ['Scrap collected', `${pay.collected}`, true],
      ['Level clear bonus', `+${pay.clearBonus}`, true],
      ['No-hit bonus', pay.noHitBonus ? `+${pay.noHitBonus}` : 'Got hit', pay.noHitBonus > 0],
    ];
    rows.forEach(([label, value, good], i) => {
      const y = 360 + i * 54;
      addText(this, 140, y, label, 28).setOrigin(0, 0.5);
      addText(this, GAME_W - 140, y, value, 28, good ? '#FFFFFF' : '#9D90B0').setOrigin(1, 0.5);
    });

    // Your scrap counts up, clink by clink
    addText(this, 140, 600, 'Your scrap', 34, '#FFD277').setOrigin(0, 0.5);
    const total = addText(this, GAME_W - 140, 600, before.toLocaleString('en-US'), 40, '#FFD277').setOrigin(1, 0.5);
    const counter = { value: before };
    this.tweens.add({
      targets: counter,
      value: profile.scrap,
      delay: 500,
      duration: Math.min(2200, 400 + pay.total * 4),
      ease: 'Quad.easeOut',
      onUpdate: () => {
        total.setText(Math.round(counter.value).toLocaleString('en-US'));
        playSound(this, 'sfx-ui-buy');
      },
    });

    textButton(this, cx, 724, 'Play again', () => this.scene.start('Level', { levelId: level.id }));
    textButton(this, cx, 846, 'Title screen', () => this.scene.start('Title'));
  }
}
