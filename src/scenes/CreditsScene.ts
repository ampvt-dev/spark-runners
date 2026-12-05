/**
 * CREDITS: "The End". Plays once, after the campaign's very last story scene
 * (Emperor Null reboots as NUL-1). The names roll slowly up over a starry
 * sky, then a sparkly hint says something is still waiting in the galaxy.
 *
 * Tap (or press Space) to make the roll go faster. "Skip" jumps to the end.
 * What the roll says is in src/data/worlds/null-citadel/credits.ts.
 *
 *   this.scene.start('Credits', { next: 'Hangar' })
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, setupCamera } from '../config/display';
import { DROID_NAME, MENTOR_NAME } from '../data/names';
import { BOSSES, LEVELS, WORLDS } from '../data/worlds';
import { type CreditLine, type CreditStyle, creditsRoll } from '../data/worlds/null-citadel/credits';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile } from '../game/session';
import { pinBottom, pinTop } from '../systems/screenLayout';
import { fillNames } from '../systems/story';
import { FINAL_LEVEL } from '../systems/unlocks';
import { addText, Button, coverScreen, fitImage } from '../ui/widgets';

export interface CreditsData {
  next?: string; // the screen to go to afterwards (the Hangar if not given)
  nextData?: object;
}

/** How big, what color, and how much space above, for each kind of line. */
const LOOK: Record<CreditStyle, { size: number; color: string; gap: number }> = {
  title: { size: 72, color: '#FFD277', gap: 0 },
  head: { size: 30, color: '#C9B6FF', gap: 70 },
  name: { size: 28, color: '#FFFFFF', gap: 10 },
  note: { size: 24, color: '#B9AECB', gap: 18 },
  sparkle: { size: 28, color: '#FFE89A', gap: 120 },
};
const ROLL_SPEED = 70; // how fast the names roll up, in game units a second
const FAST = 4; // tapping makes it this many times faster

export class CreditsScene extends Phaser.Scene {
  private data_: CreditsData = {};
  private roll!: Phaser.GameObjects.Container;
  private rollEnd = 0; // the roll's y when its last line reaches the middle of the screen
  private speed = 1;
  private done = false;

  constructor() {
    super('Credits');
  }

  create(data: CreditsData = {}): void {
    const m = setupCamera(this);
    this.data_ = data;
    this.speed = 1;
    this.done = false;
    music.play(this, 'title');

    coverScreen(this, 0x0c0912);
    this.drawStars(m.top, m.bottom);

    // Every line of the roll, stacked in one container that slides up
    const profile = activeProfile();
    const names = { pilot: profile.name, droid: DROID_NAME, mentor: MENTOR_NAME };
    const lines = creditsRoll(WORLDS, LEVELS, BOSSES, FINAL_LEVEL);
    this.roll = this.add.container(GAME_W / 2, m.bottom + 60);
    let y = 0;
    for (const line of lines) {
      y += LOOK[line.style].gap;
      const text = this.addLine(line, fillNames(line.text, names), y);
      y += text.height;
    }
    // Little NUL-1 waves goodbye under the last line
    const nul = fitImage(addArt(this, 0, y + 110, 'portrait-nul1-happy'), 150);
    this.roll.add(nul);
    this.tweens.add({ targets: nul, angle: { from: -8, to: 8 }, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    // It stops when NUL-1 sits a little above the middle of the screen
    this.rollEnd = (m.top + m.bottom) / 2 - (y + 110) + 40;

    new Button(this, GAME_W - 80, pinTop(m, 52), 'Skip >', () => this.finish(), { width: 130, height: 56, size: 22, style: 'quiet' });
    this.input.on('pointerdown', () => (this.speed = FAST));
    this.input.on('pointerup', () => (this.speed = 1));
    this.input.keyboard?.on('keydown-SPACE', () => (this.speed = FAST));
    this.input.keyboard?.on('keyup-SPACE', () => (this.speed = 1));
  }

  update(_time: number, deltaMs: number): void {
    if (this.done) return;
    this.roll.y -= ROLL_SPEED * this.speed * (deltaMs / 1000);
    if (this.roll.y <= this.rollEnd) this.finish();
  }

  /** One line of the roll. The sparkly hint twinkles. */
  private addLine(line: CreditLine, text: string, y: number): Phaser.GameObjects.Text {
    const look = LOOK[line.style];
    const t = addText(this, 0, y, text, look.size, look.color).setOrigin(0.5, 0).setWordWrapWidth(GAME_W - 120);
    this.roll.add(t);
    if (line.style === 'sparkle') {
      this.tweens.add({ targets: t, alpha: { from: 1, to: 0.55 }, scale: { from: 1, to: 1.06 }, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
    return t;
  }

  /** A sky full of gently twinkling stars, drawn by code. */
  private drawStars(top: number, bottom: number): void {
    const colors = [0xffffff, 0xe8e0ff, 0xc9b6ff, 0xffe89a];
    for (let i = 0; i < 110; i++) {
      const x = Phaser.Math.Between(0, GAME_W);
      const y = Phaser.Math.Between(Math.floor(top), Math.ceil(bottom));
      const r = Phaser.Math.FloatBetween(1, 3);
      const star = this.add.circle(x, y, r, Phaser.Utils.Array.GetRandom(colors) as number, Phaser.Math.FloatBetween(0.3, 0.9));
      this.tweens.add({ targets: star, alpha: 0.15, duration: Phaser.Math.Between(900, 2600), yoyo: true, repeat: -1, delay: Phaser.Math.Between(0, 2000) });
    }
  }

  /** The roll is over (or skipped): show where it stopped, and a button home. */
  private finish(): void {
    if (this.done) return;
    this.done = true;
    this.roll.y = this.rollEnd;
    playSound(this, 'sfx-level-clear');
    const m = currentMenuLayout();
    const next = this.data_.next ?? 'Hangar';
    const label = next === 'Hangar' ? 'Back to the Hangar' : 'Keep going';
    new Button(this, GAME_W / 2, pinBottom(m, 950), label, () => this.scene.start(next, this.data_.nextData), { width: 380, height: 84, size: 30, style: 'go' });
  }
}
