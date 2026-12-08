/**
 * ENDLESS RESULTS: shown when an Endless run ends (the ship was knocked out).
 *
 * Banks the run straight away (scrap up to the cap, the pilot's best score),
 * then shows the score, how far you flew, robots and bosses.
 *
 * WORLD LEADERBOARD: if it's switched on (src/config/leaderboard.ts), it asks
 * "Send to the leaderboard?" with the pilot's made-up callsign. Only three
 * numbers go: the two words' places in the lists, and the score. Endless
 * runs are always solo, so there's never a co-pilot's score mixed in.
 *
 * The end of a run is a natural stop, so play time speaks up here too
 * (like the normal results screen).
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { leaderboardEnabled, sendScore } from '../game/leaderboardClient';
import { music } from '../game/music';
import { breakIsDue, startBreak, timeIsUpNow } from '../game/playClock';
import { activeProfile, commit } from '../game/session';
import { callsignName } from '../systems/callsigns';
import { earnedNews } from '../ui/earnedNews';
import { ENDLESS_LEVEL_ID, ENDLESS_SCRAP_CAP, bankEndlessRun, callsignOf, distanceText, type EndlessReport } from '../systems/endless';
import { OFFLINE_TEXT, isSendableScore, rankText } from '../systems/leaderboard';
import { showAllDoneCard, showStretchCard } from '../ui/playTimeCards';
import { addText, box, Button, coverScreen, panel } from '../ui/widgets';

/** How long the results show before a play-time card comes up, in milliseconds. */
const CARD_DELAY_MS = 1500;

/** What the droid says, picked by how the run went. */
const CHEERS = ['What a run!', 'Those robots will remember you!', 'Nice flying, pilot!', 'Again? Again!'];

export class EndlessResultsScene extends Phaser.Scene {
  private cardUp = false;
  private sendArea: Phaser.GameObjects.GameObject[] = []; // the "Send to the leaderboard?" bits, swapped as it goes

  constructor() {
    super('EndlessResults');
  }

  create(report: EndlessReport): void {
    setupCamera(this);
    this.cardUp = false;
    this.sendArea = [];
    music.play(this, 'victory');

    // Bank first, so closing the app now can't lose the scrap or the best score
    const profile = activeProfile();
    const banked = bankEndlessRun(profile, report);
    commit();

    const cx = GAME_W / 2;
    coverScreen(this, 0x211a2b);
    panel(this, cx, 500, 660, 900);
    addText(this, cx, 110, 'Run over!', 60, '#FF9F8F');
    addText(this, cx, 170, `"${Phaser.Utils.Array.GetRandom(CHEERS)}"`, 26, '#E8DCCB');

    addText(this, cx, 232, 'Score', 26, '#B9AECB');
    const score = addText(this, cx, 290, report.score.toLocaleString('en-US'), 72, '#FFD277');
    if (banked.newBest) {
      const best = addText(this, cx, 356, 'NEW BEST!', 34, '#9BE27A');
      this.tweens.add({ targets: [best, score], scale: 1.08, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    } else {
      addText(this, cx, 356, `Best: ${profile.endless.best.toLocaleString('en-US')}`, 26, '#B9AECB');
    }

    const scrapText = `+${banked.scrap.toLocaleString('en-US')}`;
    const scrapLine = banked.capped ? `${scrapText} (bin full)` : scrapText;
    const rows: [string, string][] = [
      ['Distance', distanceText(report.metres)],
      ['Robots scrapped', `${report.robots}`],
      ['Bosses beaten', `${report.bosses}`],
      ['Scrap', scrapLine],
    ];
    rows.forEach(([label, value], i) => {
      const y = 424 + i * 50;
      addText(this, 130, y, label, 28).setOrigin(0, 0.5);
      addText(this, GAME_W - 130, y, value, 28, '#FFFFFF').setOrigin(1, 0.5);
    });
    if (banked.capped) addText(this, cx, 616, `(You keep up to ${ENDLESS_SCRAP_CAP.toLocaleString('en-US')} scrap from one run.)`, 18, '#9D90B0');

    if (leaderboardEnabled() && isSendableScore(report.score)) this.askToSend(report.score);
    if (banked.earned.length > 0) earnedNews(this, cx, 812, banked.earned);

    // Where next?
    const y = 880;
    const toGalaxy = () => this.scene.start('Galaxy');
    new Button(this, cx - 150, y, 'Galaxy', toGalaxy, { width: 270, height: 88, size: 32 });
    new Button(this, cx + 150, y, 'Fly again', () => (timeIsUpNow() ? this.allDone() : this.scene.start('Level', { levelId: ENDLESS_LEVEL_ID })), {
      width: 270,
      height: 88,
      size: 32,
      style: 'go',
    });

    // Play time: the end of a run is a good place to stop, or to stretch
    this.time.delayedCall(CARD_DELAY_MS, () => {
      if (timeIsUpNow()) this.allDone();
      else if (breakIsDue()) this.stretch();
    });
  }

  // --- The leaderboard -------------------------------------------------------------------

  /** "Send to the leaderboard?" with the pilot's callsign, and Send / No thanks. */
  private askToSend(score: number): void {
    const cx = GAME_W / 2;
    const c = callsignOf(activeProfile().endless);
    commit();
    this.clearSendArea();
    this.sendArea.push(box(this, cx, 718, 600, 150));
    this.sendArea.push(addText(this, cx, 672, 'Send to the leaderboard?', 26));
    this.sendArea.push(addText(this, cx, 712, `as ${callsignName(c)}`, 28, '#8FF3FF'));
    const send = new Button(this, cx - 120, 760, 'Send', () => this.send(score), { width: 200, height: 56, size: 26, style: 'go' });
    const no = new Button(this, cx + 120, 760, 'No thanks', () => this.clearSendArea(), { width: 200, height: 56, size: 24, style: 'quiet' });
    this.sendArea.push(send.container, no.container);
  }

  private async send(score: number): Promise<void> {
    const cx = GAME_W / 2;
    this.clearSendArea();
    const status = addText(this, cx, 718, 'Sending...', 26, '#E8DCCB').setWordWrapWidth(600);
    this.sendArea.push(status);
    const result = await sendScore(callsignOf(activeProfile().endless), score);
    if (!status.active) return; // the screen was left while sending
    this.clearSendArea();
    if (result === 'offline') {
      this.sendArea.push(addText(this, cx, 744, OFFLINE_TEXT, 20, '#FF9F8F').setWordWrapWidth(600).setOrigin(0.5, 1)); // (grows upward, clear of the button)
      const retry = new Button(this, cx, 778, 'Try again', () => this.send(score), { width: 200, height: 52, size: 22 });
      this.sendArea.push(retry.container);
      return;
    }
    this.sendArea.push(addText(this, cx, 692, rankText(result), 26, '#9BE27A').setWordWrapWidth(600));
    // (Back from the leaderboard goes to the Endless screen: this one has already banked the run)
    const look = new Button(this, cx, 762, 'See the top 20', () => this.scene.start('Leaderboard', { back: 'Endless' }), { width: 260, height: 52, size: 22, style: 'quiet' });
    this.sendArea.push(look.container);
  }

  private clearSendArea(): void {
    for (const thing of this.sendArea) thing.destroy();
    this.sendArea = [];
  }

  // --- Play time -------------------------------------------------------------------------

  private allDone(): void {
    if (this.cardUp) return;
    this.cardUp = true;
    showAllDoneCard(this, () => this.scene.start('Hangar'), () => (this.cardUp = false));
  }

  private stretch(): void {
    if (this.cardUp) return;
    this.cardUp = true;
    startBreak();
    showStretchCard(this, () => (this.cardUp = false));
  }
}
