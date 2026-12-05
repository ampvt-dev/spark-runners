/**
 * THE LOUDSPEAKER: the market's announcements, and shop-robots shouting
 * sales pitches, during a level.
 *
 *   speaker.update(levelTime)       → plays the level's announcements when their time comes
 *   speaker.pitch(robot, pitches)   → maybe shouts one of a robot's sales pitches
 *   speaker.announce(text)          → says one line right now (Emperor Null's boss shouts)
 *
 * Announcements show in a neon box near the top of the screen, one at a time.
 * Pitches pop up as small cyan words where the robot flies in.
 * When to talk is decided in src/systems/loudspeaker.ts.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import type { Announcement } from '../data/types';
import { playSound } from '../game/audio';
import { ANNOUNCE_IN, ANNOUNCE_OUT, PitchTimer, announcementHold, announcementsDue } from '../systems/loudspeaker';
import { addText } from './widgets';

const BOX_W = 620;
const BOX_H = 70;
const NEON_CYAN = 0x4ff3ff;
const NEON_VIOLET = 0xb46cff;

export class Loudspeaker {
  private time: number;
  private queue: string[] = [];
  private showing = false;
  private pitches = new PitchTimer();

  constructor(
    private scene: Phaser.Scene,
    private lines: Announcement[] = [],
    startAt: number, // a checkpoint restart skips the lines before it
    private y: number, // where the announcement box sits
  ) {
    this.time = startAt;
  }

  /** Call every frame with the level's clock. */
  update(levelTime: number): void {
    for (const line of announcementsDue(this.lines, this.time, levelTime)) this.say(line.text);
    this.time = levelTime;
  }

  /** A shop-robot just flew in: now and then it shouts one of its pitches. */
  pitch(at: { x: number; y: number }, pitches: string[] | undefined): void {
    const line = this.pitches.pick(pitches, this.time, Math.random());
    if (!line) return;
    // Keep the words on screen, even though the robot starts just above it
    const x = Phaser.Math.Clamp(at.x, 140, GAME_W - 140);
    const y = Phaser.Math.Clamp(at.y, this.y + 60, 420);
    const t = addText(this.scene, x, y, line, 22, '#8FF8FF').setDepth(150).setScale(0.5);
    this.scene.tweens.chain({
      targets: t,
      tweens: [
        { scale: 1, duration: 180, ease: 'Back.easeOut' },
        { y: y + 40, alpha: 0, delay: 900, duration: 500, onComplete: () => t.destroy() },
      ],
    });
  }

  /** Says one line right now, after any line already showing (a boss's shout as a new phase starts). */
  announce(text: string): void {
    this.say(text);
  }

  private say(text: string): void {
    this.queue.push(text);
    if (!this.showing) this.next();
  }

  private next(): void {
    const text = this.queue.shift();
    if (!text || this.scene.sys.settings.status >= Phaser.Scenes.SLEEPING) {
      this.showing = false;
      return;
    }
    this.showing = true;
    const scene = this.scene;

    // A dark box with a neon cyan edge, a little violet speaker, and the words
    const bg = scene.add.graphics();
    bg.fillStyle(PALETTE.outline, 0.9).fillRoundedRect(-BOX_W / 2, -BOX_H / 2, BOX_W, BOX_H, 16);
    bg.lineStyle(4, NEON_CYAN, 1).strokeRoundedRect(-BOX_W / 2, -BOX_H / 2, BOX_W, BOX_H, 16);
    const speaker = this.drawSpeaker(-BOX_W / 2 + 40);
    const words = addText(scene, -BOX_W / 2 + 80, 0, text, 20, '#E8F8FF').setOrigin(0, 0.5).setAlign('left');
    words.setWordWrapWidth(BOX_W - 100);
    const box = scene.add.container(GAME_W / 2, this.y, [bg, speaker, words]).setDepth(155).setAlpha(0).setScale(0.7);

    playSound(scene, 'sfx-ui-buy');
    const secs = announcementHold(text); // longer lines stay up longer
    scene.tweens.chain({
      targets: box,
      tweens: [
        { alpha: 1, scale: 1, duration: ANNOUNCE_IN * 1000, ease: 'Back.easeOut' },
        { alpha: 0, delay: secs * 1000, duration: ANNOUNCE_OUT * 1000 },
      ],
      onComplete: () => {
        box.destroy();
        this.next();
      },
    });
  }

  /** A loudspeaker cone with two sound lines coming out of it. */
  private drawSpeaker(x: number): Phaser.GameObjects.Graphics {
    const g = this.scene.add.graphics();
    g.fillStyle(NEON_VIOLET).fillRect(x - 18, -8, 10, 16);
    g.fillTriangle(x - 10, -4, x + 6, -18, x + 6, 18);
    g.fillTriangle(x - 10, -4, x + 6, 18, x - 10, 4);
    g.lineStyle(3, NEON_CYAN, 1);
    for (const r of [12, 20]) {
      g.beginPath();
      g.arc(x + 6, 0, r, -0.7, 0.7);
      g.strokePath();
    }
    return g;
  }
}
