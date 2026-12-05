/**
 * STORY: a talking scene, like a page of a comic book.
 *
 * Friends stand on the left, baddies on the right. Whoever is talking
 * lights up; the words type themselves out in the box at the bottom.
 * Tap to finish the line, tap again for the next one. "Skip" jumps to the end.
 *
 * To play scenes from another screen, use playStories() at the bottom of this file.
 *
 * On a tall phone the title goes to the top edge, the words box to the bottom
 * edge, and the portraits sit in the middle (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, currentMenuLayout, setupCamera } from '../config/display';
import { DROID_NAME, MENTOR_NAME } from '../data/names';
import { PALETTE } from '../data/palette';
import { getStory } from '../data/registry';
import type { Speaker, StoryLine, StoryScene as Scene } from '../data/types';
import { WORLDS } from '../data/worlds';
import { addArt, hasRealArt, loadBigArt, tex } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile, commit } from '../game/session';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { fillNames, portraitKey, shouldPlay, sideOf } from '../systems/story';
import { addText, box, Button, coverScreen, fitImage } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

export interface StoryData {
  queue: string[]; // scene ids still to play, in order
  next: string; // the screen to go to afterwards
  nextData?: object;
}

/** The ground picture of the world a story scene happens on (none for the Hangar). */
function backdropOf(story: Scene): string | undefined {
  return WORLDS.find((w) => w.id === story.place)?.backdrop;
}

const NAME_COLORS: Record<Speaker, string> = {
  pilot: '#9BE27A',
  droid: '#8FF3FF',
  mentor: '#FFD277',
  null: '#FF9FBD',
  scrapjaw: '#FF9F8F',
  nul1: '#C9B6FF', // soft violet: Emperor Null after his reboot
  static: '#C7B6FF',
};
const LETTERS_PER_SEC = 45;
const PORTRAIT = 300;

/** One side of the stage: a portrait in a round frame, with a name plate. */
interface Stand {
  container: Phaser.GameObjects.Container;
  face: Phaser.GameObjects.Image;
  name: Phaser.GameObjects.Text;
  who: Speaker | null;
}

export class StoryScene extends Phaser.Scene {
  private data_!: StoryData;
  private story!: Scene;
  private profile!: Profile;
  private index = 0;
  private stands!: Record<'left' | 'right', Stand>;
  private nameTag!: Phaser.GameObjects.Text;
  private words!: Phaser.GameObjects.Text;
  private more!: Phaser.GameObjects.Triangle;
  private fullText = '';
  private shown = 0;
  private typing?: Phaser.Time.TimerEvent;
  private finished = false;
  private picture?: Phaser.GameObjects.Image; // a big story picture, when a line asks for one
  private dim?: Phaser.GameObjects.Rectangle; // darkens the background so the words stand out

  constructor() {
    super('Story');
  }

  /** Loads the background and any story pictures before the scene is drawn. */
  preload(): void {
    const story = getStory((this.sys.settings.data as StoryData).queue[0]);
    const pictures = story.lines.flatMap((line) => (line.picture ? [line.picture] : []));
    loadBigArt(this, [...menuBackgroundArt(story.place === 'hangar', backdropOf(story)), ...pictures]);
  }

  create(data: StoryData): void {
    const m = setupCamera(this);
    this.data_ = data;
    this.story = getStory(data.queue[0]);
    this.profile = activeProfile();
    this.index = 0;
    this.finished = false;

    // The Hangar, or the ground of the world the scene happens on
    drawMenuBackground(this, this.story.place === 'hangar', backdropOf(this.story));
    // A story picture (like the prologue's) goes over the background, under everything else
    this.picture = this.add.image(GAME_W / 2, GAME_H / 2, '__DEFAULT').setVisible(false);
    this.dim = coverScreen(this, 0x0c0912, 0.45);
    music.duck(false);
    if (this.story.music) music.play(this, this.story.music);

    // Chapter and scene title
    addText(this, GAME_W / 2, pinTop(m, 64), this.story.chapter, 24, '#B9AECB');
    addText(this, GAME_W / 2, pinTop(m, 112), this.story.title, 48, '#FFD277');
    new Button(this, GAME_W - 80, pinTop(m, 52), 'Skip >', () => this.finish(), { width: 130, height: 56, size: 22, style: 'quiet' });

    // The two sides of the stage
    const standY = spread(m, 440);
    this.stands = { left: this.makeStand(200, standY), right: this.makeStand(GAME_W - 200, standY) };

    // The words box
    const dy = pinBottom(m, 800) - 800; // the words box sits at the bottom of the screen (0 on an iPad)
    box(this, GAME_W / 2, dy + 800, 712, 250);
    this.nameTag = addText(this, 60, dy + 708, '', 28).setOrigin(0, 0.5);
    this.words = addText(this, 60, dy + 740, '', 32).setOrigin(0, 0).setAlign('left').setWordWrapWidth(640).setLineSpacing(6);
    this.more = this.add.triangle(GAME_W - 70, dy + 900, 0, 0, 28, 0, 14, 18, PALETTE.supernovaGold).setVisible(false);
    this.tweens.add({ targets: this.more, y: dy + 908, duration: 400, yoyo: true, repeat: -1 });
    addText(this, GAME_W / 2, dy + 975, 'Tap to keep going', 20, '#7D7290');

    this.input.on('pointerup', (_p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length === 0) this.advance(); // ignore taps on the Skip button
    });
    this.input.keyboard?.on('keydown-SPACE', () => this.advance());
    this.input.keyboard?.on('keydown-ENTER', () => this.advance());

    this.showLine(this.story.lines[0]);
  }

  private makeStand(x: number, y: number): Stand {
    const ring = this.add.circle(0, 0, PORTRAIT / 2 + 8, PALETTE.outline);
    const back = this.add.circle(0, 0, PORTRAIT / 2, PALETTE.canopy);
    const face = fitImage(addArt(this, 0, 0, 'portrait-droid-neutral'), PORTRAIT);
    const plate = box(this, 0, PORTRAIT / 2 + 34, 230, 52);
    const name = addText(this, 0, PORTRAIT / 2 + 33, '', 24);
    const container = this.add.container(x, y, [ring, back, face, plate, name]).setVisible(false);
    return { container, face, name, who: null };
  }

  /** Puts the speaker on their side of the stage, lights them up, and starts typing. */
  private showLine(line: StoryLine): void {
    if (line.picture) this.showPicture(line.picture);
    const mood = line.mood ?? 'neutral';
    const side = sideOf(line.who);
    const stand = this.stands[side];
    const other = this.stands[side === 'left' ? 'right' : 'left'];
    const name = this.speakerName(line.who);

    const changed = stand.who !== line.who;
    stand.who = line.who;
    stand.face.setTexture(tex(this, portraitKey(line.who, mood, this.profile.avatar)));
    fitImage(stand.face, PORTRAIT);
    stand.name.setText(name).setColor(NAME_COLORS[line.who]);
    stand.container.setVisible(true);
    this.tweens.killTweensOf(stand.container);
    stand.container.setAlpha(1);
    if (changed) {
      stand.container.setScale(0.6);
      this.tweens.add({ targets: stand.container, scale: 1, duration: 260, ease: 'Back.easeOut' });
    } else {
      this.tweens.add({ targets: stand.container, scale: { from: 1.05, to: 1 }, duration: 160 });
    }
    // Emperor Null glitches when he's annoyed
    if (line.who === 'null' && mood === 'worried') {
      const x = stand.container.x;
      this.tweens.add({ targets: stand.container, x: x + 8, duration: 50, yoyo: true, repeat: 5, onComplete: () => stand.container.setX(x) });
    }
    // The one not talking steps back into the shadows
    if (other.who) {
      this.tweens.killTweensOf(other.container);
      this.tweens.add({ targets: other.container, scale: 0.88, alpha: 0.55, duration: 200 });
    }

    this.nameTag.setText(name).setColor(NAME_COLORS[line.who]);
    this.fullText = fillNames(line.text, { pilot: this.profile.name, droid: DROID_NAME, mentor: MENTOR_NAME });
    this.shown = 0;
    this.words.setText('');
    this.more.setVisible(false);
    playSound(this, line.who === 'droid' ? 'sfx-droid-blip-1' : 'sfx-ui-tap');
    this.typing?.remove();
    this.typing = this.time.addEvent({
      delay: 1000 / LETTERS_PER_SEC,
      repeat: this.fullText.length - 1,
      callback: () => {
        this.shown++;
        this.words.setText(this.fullText.slice(0, this.shown));
        if (this.shown >= this.fullText.length) this.doneTyping();
      },
    });
  }

  /** Fades in a big story picture behind the talking (only if the designer's art is here). */
  private showPicture(key: string): void {
    if (!hasRealArt(key) || !this.picture) return;
    const first = !this.picture.visible;
    const pic = this.picture.setTexture(tex(this, key)).setVisible(true);
    const m = currentMenuLayout();
    pic.setScale(Math.max(GAME_W / pic.width, (m.bottom - m.top) / pic.height)); // fill the screen (a phone's too)
    this.dim?.setAlpha(0.2); // lighter, so you can see the picture
    if (first) this.tweens.add({ targets: pic, alpha: { from: 0, to: 1 }, duration: 400 });
    else this.tweens.add({ targets: pic, alpha: { from: 0.4, to: 1 }, duration: 300 });
  }

  private doneTyping(): void {
    this.typing?.remove();
    this.typing = undefined;
    this.words.setText(this.fullText);
    this.more.setVisible(true);
  }

  /** A tap: finish typing the line, or go to the next one. */
  private advance(): void {
    if (this.finished) return;
    if (this.typing) {
      this.doneTyping();
      return;
    }
    this.index++;
    if (this.index < this.story.lines.length) this.showLine(this.story.lines[this.index]);
    else this.finish();
  }

  /** The scene is over (or skipped): remember it, show the ending card if there is one, then move on. */
  private finish(): void {
    if (this.finished) return;
    this.finished = true;
    this.typing?.remove();
    if (!this.profile.storySeen.includes(this.story.id)) {
      this.profile.storySeen.push(this.story.id);
      commit();
    }
    if (!this.story.ending) {
      this.goOn();
      return;
    }
    // A big "End of Chapter" card
    const cx = GAME_W / 2;
    const cover = coverScreen(this, 0x0c0912, 0).setDepth(500).setInteractive();
    const card = addText(this, cx, GAME_H / 2, this.story.ending, 52, '#FFD277').setDepth(501).setAlpha(0).setLineSpacing(16);
    playSound(this, 'sfx-level-clear');
    this.tweens.add({ targets: cover, fillAlpha: 0.92, duration: 500 });
    this.tweens.add({ targets: card, alpha: 1, delay: 300, duration: 600 });
    this.time.delayedCall(1500, () => cover.once('pointerup', () => this.goOn()));
  }

  private goOn(): void {
    const [, ...rest] = this.data_.queue;
    if (rest.length > 0) this.scene.restart({ ...this.data_, queue: rest });
    else this.scene.start(this.data_.next, this.data_.nextData);
  }

  private speakerName(who: Speaker): string {
    switch (who) {
      case 'pilot':
        return this.profile.name;
      case 'droid':
        return DROID_NAME;
      case 'mentor':
        return MENTOR_NAME;
      case 'null':
        return 'Emperor Null';
      case 'scrapjaw':
        return 'Scrapjaw';
      case 'nul1':
        return 'NUL-1';
      case 'static':
        return 'Static Prime';
    }
  }
}

/**
 * Plays any of these story scenes the pilot hasn't seen yet, then goes to `next`.
 * If they've seen them all, it goes straight to `next`.
 *   playStories(this, [level.story?.before], 'Level', { levelId })
 */
export function playStories(from: Phaser.Scene, ids: (string | undefined)[], next: string, nextData?: object): void {
  const seen = activeProfile().storySeen;
  const queue = ids.filter((id): id is string => shouldPlay(seen, id));
  if (queue.length > 0) from.scene.start('Story', { queue, next, nextData } satisfies StoryData);
  else from.scene.start(next, nextData);
}

/** Watches scenes again (from the Missions screen), even if they were seen before. */
export function replayStory(from: Phaser.Scene, ids: string[], back: string): void {
  from.scene.start('Story', { queue: ids, next: back } satisfies StoryData);
}
