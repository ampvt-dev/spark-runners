/**
 * RESULTS: shown after you clear a level.
 *
 * Adds up the scrap (with bonuses), saves it to your pilot, and counts it
 * up with satisfying clinks.
 *
 * In Supernova the level is saved in the pilot's Supernova progress. Beating
 * Emperor Null there opens the Far Rift, and beating Static Prime is the true
 * ending: either way a gold Supernova scene comes next (src/scenes/SupernovaScene.ts).
 *
 * A Star level (src/systems/stars.ts) pays a bigger clear bonus, plus a
 * one-time bonus the first time you clear that star. A gold line says so.
 *
 * Dodging pays (src/systems/closeCalls.ts): scrap for each close call, and
 * "Untouchable!" for a level where nothing hit you at all. A run that earns
 * a paint or sticker (src/systems/milestones.ts) gets a gold line too.
 *
 * The end of a level is a natural stop, so this is where play time speaks up
 * (src/game/playClock.ts), a moment after the scrap starts counting:
 *  - time used up for today: "That's all for today!" with a Hangar button
 *    instead of another level (a grown-up can add 15 minutes);
 *  - otherwise, played a while: "Time for a stretch!"
 */
import Phaser from 'phaser';
import { GAME_W, isSmallScreen, setupCamera } from '../config/display';
import { ITEMS } from '../data/items';
import { getLevel } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { addArt, hasRealArt } from '../game/art';
import { playSound } from '../game/audio';
import { activeProfile, commit } from '../game/session';
import { breakIsDue, startBreak, timeIsUpNow } from '../game/playClock';
import { payout, starExtraScrap } from '../systems/economy';
import { clearStars, starLine } from '../systems/stars';
import { countRun } from '../systems/milestones';
import { earnedNews } from '../ui/earnedNews';
import { PALETTE } from '../data/palette';
import { isLevelOpen, isWorldFinale, nextLevel, unlockedBy, updateCampaignBeaten, worldOf } from '../systems/unlocks';
import { NEWS_SCENES, isPlaying, progressOf, supernovaClear, worldsFor } from '../systems/supernova';
import { showAllDoneCard, showStretchCard } from '../ui/playTimeCards';
import { addText, Button, coverScreen, fitImage, panel } from '../ui/widgets';
import { coopHome } from './CoopScene';
import type { RunReport } from './LevelScene';
import { playStories } from './StoryScene';

/** How long the results show before a play-time card comes up, in milliseconds. */
const CARD_DELAY_MS = 1500;

export class ResultsScene extends Phaser.Scene {
  private cardUp = false; // a play-time card is showing

  constructor() {
    super('Results');
  }

  create(report: RunReport): void {
    setupCamera(this);
    this.cardUp = false;
    const level = getLevel(report.levelId);
    const profile = activeProfile();
    const progress = progressOf(profile); // the campaign's, or Supernova's
    const stars = report.partner ? 0 : (report.stars ?? 0); // (Star levels are for flying alone)
    const newStar = clearStars(progress, level.id, stars); // the first time at this star? A one-time bonus
    const hits = report.hits ?? 1; // (an old checkpoint without a count can't be "Untouchable!")
    const pay = payout({ collected: report.collected, cleared: true, armorLost: report.armorLost, hits, closeCalls: report.closeCalls ?? 0, stars, newStar });

    // Save first, so closing the app now can't lose the scrap
    const before = profile.scrap;
    profile.scrap += pay.total;
    const firstClear = !progress.levelsDone.includes(level.id);
    if (firstClear) progress.levelsDone.push(level.id);
    const beatCampaign = !isPlaying(profile) && updateCampaignBeaten(profile); // true only the very first time Emperor Null is beaten
    delete progress.checkpoint;
    const news = isPlaying(profile) ? supernovaClear(profile, level.id) : null; // the Far Rift, or the true ending!
    // Lifetime counts, and any paint or sticker they've just earned (src/systems/milestones.ts)
    const earned = countRun(profile, {
      robots: report.scrapped,
      scrap: pay.total,
      closeCalls: report.closeCalls ?? 0,
      flawless: !report.armorLost,
      bosses: level.boss ? 1 : 0,
      secs: report.secs,
    });
    commit();

    const cx = GAME_W / 2;
    coverScreen(this, 0x211a2b);
    panel(this, cx, 500, 640, 880);
    addText(this, cx, 128, 'Level clear!', 64, '#FFD277');
    const title = addText(this, cx, 190, report.partner ? `${level.name}, with ${report.partner}` : level.name, 30, '#E8DCCB');
    if (title.width > 600) title.setScale(600 / title.width); // a long crew shrinks to fit the panel

    // The droid's line (with its portrait once the art exists)
    if (hasRealArt('portrait-droid-happy')) {
      const face = addArt(this, cx - 230, 268, 'portrait-droid-happy');
      face.setScale(face.scale * 0.4);
    }
    // Found a secret on this go? That beats the droid's usual line.
    if (report.found.length > 0) {
      // One line per thing that happened, like "Pearl Grotto is open on the map!" (see secretNews)
      const lines = ['Secret found!', ...report.found];
      const secret = addText(this, cx, 268, lines.join('\n'), lines.length > 2 ? 24 : 28, '#FFD277').setWordWrapWidth(600);
      this.tweens.add({ targets: secret, scale: 1.08, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    } else {
      addText(this, cx, 268, `"${level.clearLine}"`, 26).setWordWrapWidth(520);
    }

    // No-hit: not hit at all is "Untouchable!" (more scrap); no armor lost is the usual no-hit bonus
    const noHit: [string, string, boolean] =
      pay.untouchableBonus > 0
        ? ['Untouchable!', `+${pay.noHitBonus + pay.untouchableBonus}`, true]
        : ['No-hit bonus', pay.noHitBonus ? `+${pay.noHitBonus}` : 'Got hit', pay.noHitBonus > 0];
    const closeCalls = report.closeCalls ?? 0;
    const rows: [string, string, boolean][] = [
      ['Robots scrapped', `${report.scrapped} / ${report.seen}`, true],
      ['Scrap collected', `${pay.collected}`, true],
      ['Level clear bonus', `+${pay.clearBonus}`, true],
      [`Close calls: ${closeCalls}`, `+${pay.closeCallBonus}`, closeCalls > 0],
      noHit,
    ];
    const rowGap = stars > 0 ? 40 : 46; // a little closer, to make room for the star line
    rows.forEach(([label, value, good], i) => {
      const y = 340 + i * rowGap;
      addText(this, 140, y, label, 28, label === 'Untouchable!' ? '#FFD277' : '#FFFFFF').setOrigin(0, 0.5);
      addText(this, GAME_W - 140, y, value, 28, good ? '#FFFFFF' : '#9D90B0').setOrigin(1, 0.5);
    });

    if (stars > 0) this.starLine(stars, starExtraScrap(pay, stars), newStar);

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

    // Clearing a level for the first time adds parts to the shop
    const newParts = firstClear ? unlockedBy(level.id, ITEMS) : [];
    if (newParts.length > 0) {
      addText(this, cx, 664, 'New in the shop!', 28, '#9BE27A');
      newParts.forEach((item, i) => {
        const x = cx + (i - (newParts.length - 1) / 2) * 150;
        fitImage(addArt(this, x, 726, item.icon), 64);
        const name = addText(this, x, 772, item.name, 18, '#E8DCCB');
        if (isSmallScreen()) name.setWordWrapWidth(145).setOrigin(0.5, 0.3); // bigger text on a phone: two lines, so names don't bump
      });
    }

    // Where next? (Shopping first, if there's something new to buy.)
    // The level's "after" story plays first, the first time only.
    const after = level.story?.after;
    const toHangar = () => playStories(this, [after], 'Hangar');
    const toLevel = (id: string, stars = 0) => {
      if (timeIsUpNow()) this.allDone(toHangar); // no new level once today's time is up
      else playStories(this, [after, getLevel(id).story?.before], 'Level', { levelId: id, stars });
    };
    const worlds = worldsFor(profile, WORLDS);
    const onTrail = nextLevel(level.id, worlds);
    const next = onTrail && isLevelOpen(progress, worlds, onTrail) ? onTrail : null; // (the Far Rift doesn't open by the trail)
    const y = 868;
    // The end of a world's trail (secret levels aren't on the trail, so they don't count).
    // "Next level" then flies on to the next world.
    // Lines under the shop news: a world finished, a paint or sticker earned.
    // With new parts showing there's room for one, and an earned paint wins.
    const finale = isWorldFinale(level.id, WORLDS) ? `You cleared all of ${worldOf(level.id, WORLDS)?.name}!` : null;
    if (newParts.length > 0) {
      if (earned.length > 0) earnedNews(this, cx, 810, earned);
      else if (finale) addText(this, cx, 806, finale, 26, '#FFD277');
    } else {
      if (finale) addText(this, cx, 700, finale, 26, '#FFD277');
      if (earned.length > 0) earnedNews(this, cx, finale ? 756 : 700, earned);
    }
    if (beatCampaign) {
      // The campaign is beaten! The ending story plays, then the credits roll, then home.
      const home = report.partner ? coopHome() : 'Hangar';
      new Button(this, cx, y, 'The End...', () => playStories(this, [after], 'Credits', { next: home }), { width: 340, height: 88, size: 32, style: 'go' });
    } else if (news) {
      // Big Supernova news: its story, then the gold Supernova scene
      new Button(this, cx, y, 'Continue', () => playStories(this, [after, ...NEWS_SCENES[news]], 'Supernova', { show: news }), { width: 380, height: 88, size: 34, style: 'gold' });
    } else if (report.partner) {
      // Co-op: the host picks the next mission on the map; the guest waits in the lobby
      const home = coopHome();
      const label = home === 'Coop' ? 'Co-op lobby' : 'Next mission';
      new Button(this, cx - 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32 });
      new Button(this, cx + 150, y, label, () => playStories(this, [after], home), { width: 270, height: 88, size: 30, style: 'go' });
    } else if (next) {
      new Button(this, cx - 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32, style: newParts.length ? 'go' : 'normal' });
      new Button(this, cx + 150, y, 'Next level', () => toLevel(next), { width: 270, height: 88, size: 32, style: newParts.length ? 'normal' : 'go' });
    } else {
      // The very end of the trail, or a secret level
      new Button(this, cx - 150, y, 'Play again', () => toLevel(level.id, stars), { width: 270, height: 88, size: 30 });
      new Button(this, cx + 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32, style: 'go' });
    }

    // Play time: the end of a level is a good place to stop, or to stretch
    this.time.delayedCall(CARD_DELAY_MS, () => {
      if (timeIsUpNow()) this.allDone(toHangar);
      else if (breakIsDue()) this.stretch();
    });
  }

  /** "Star 2 cleared! +150 extra scrap", with that many gold stars in front. */
  private starLine(stars: number, extra: number, firstTime: boolean): void {
    const y = 552;
    const line = addText(this, GAME_W / 2 + stars * 14, y, starLine(stars, extra, firstTime), 24, '#FFD277');
    const left = line.x - line.width / 2;
    for (let i = 0; i < stars; i++) {
      this.add.star(left - 22 - i * 28, y, 5, 6, 13, PALETTE.supernovaGold).setStrokeStyle(3, PALETTE.outline);
    }
    if (firstTime) this.tweens.add({ targets: line, scale: 1.06, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /** "That's all for today!" (In co-op its Hangar button also leaves the co-op game.) */
  private allDone(toHangar: () => void): void {
    if (this.cardUp) return;
    this.cardUp = true;
    showAllDoneCard(this, toHangar, () => (this.cardUp = false));
  }

  /** "Time for a stretch!" */
  private stretch(): void {
    if (this.cardUp) return;
    this.cardUp = true;
    startBreak();
    showStretchCard(this, () => (this.cardUp = false));
  }
}
