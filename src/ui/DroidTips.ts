/**
 * DROID TIPS: your droid pops up in a speech bubble with a short line.
 *
 *   tips.say('Drag anywhere to fly!')
 *   tips.say('Tap the glowing button!', { pointAt: { x: 690, y: 950 } })
 *   tips.once(profile, 'spark', TIPS.spark, ...)   → only the first time ever
 *
 * Lines wait in a queue, so two never overlap. The game keeps going while
 * the droid talks.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { commit } from '../game/session';
import type { Profile } from '../systems/save';
import type { BoostKind } from '../data/types';
import { addText } from './widgets';

export type Mood = 'neutral' | 'happy' | 'worried' | 'panic';

export interface TipOptions {
  mood?: Mood;
  pointAt?: { x: number; y: number }; // a bouncing arrow points here
  secs?: number; // how long it stays (default: depends on length)
}

/** Every first-time tip. Keep them 12 words or fewer, with a joke if you can. */
export const TIPS = {
  fly: 'Drag anywhere to fly. Your guns shoot by themselves!',
  spark: 'Spark meter full! Tap the glowing button. Kaboom!',
  powerUp: 'Power-up! A stronger cannon, no extra energy, all level long.',
  tailGun: 'Tap the arrow button to point your Tail Gun!',
  hangar: 'Welcome to the Hangar! Tap a part to shop. You keep everything!',
  garage: 'Parts you own swap for free. Each gun keeps its power!',
  energyRed: 'Too hungry! Get a bigger Power Core, or guns stall.',
  powerStall: 'Out of juice! Guns and shield stop till it refills.',
  checkpoint: 'Checkpoint! If we crash, we start again from here.',
  laggy: 'Laggy? Try Fast graphics in Settings, on the title screen.',
  ground: 'Things on the ground! Blast them for scrap. You fly over them.',
  // The first flight with each new kind of weapon (see PART_TIPS below)
  wrenchSaw: 'Wrench Saw! Fly close and let it chew. Nom nom.',
  boomTube: 'Boom Tube missiles start slow. Aim where robots are going!',
  wishbone: 'Wishbone shoots a V. Put a robot on an arm!',
  nailGun: 'Nail Gun only fires straight. Get right under them!',
  sawBot: 'Saw Bot bites robots it touches. Brush past them!',
  miniBoom: 'Mini Boom missiles start slow too. Lead your target!',
  wishboneJr: 'Wishbone Jr fires a tiny V. Tiny, but very pointy!',
  // Rare power-ups (src/data/boosts.ts): a glowing robot with a badge carries one
  carrier: 'See that glowing robot with a badge? Scrap it for a prize!',
  fullBlast: 'Full Blast! Every gun at full power. Go go go!',
  shimmerShell: 'Shimmer Shell! Nothing can hurt us. For five whole seconds!',
  zoomJuice: 'Zoom Juice! The ship zips wherever your finger goes!',
  // Star levels (src/systems/stars.ts): said on the Missions map once a level is beaten
  starLevels: 'Star levels! Robots get 2, 3, even 5 times stronger. More scrap!',
  // Dodging (src/systems/closeCalls.ts): the first bullet that comes near, then the first close call
  heart: 'See the glowing dot? Only that spot can get hit!',
  closeCall: 'Close call! Near misses fill Spark and pay scrap!',
} as const;

/** The droid's first-time tip for each rare power-up. */
export const BOOST_TIPS: Record<BoostKind, keyof typeof TIPS> = {
  'full-blast': 'fullBlast',
  'shimmer-shell': 'shimmerShell',
  'zoom-juice': 'zoomJuice',
};

/** Parts that get a first-time tip when you fly with them, by part id. */
export const PART_TIPS: Record<string, keyof typeof TIPS> = {
  'nose.wrench-saw': 'wrenchSaw',
  'nose.boom-tube': 'boomTube',
  'nose.wishbone': 'wishbone',
  'nose.nail-gun': 'nailGun',
  'wing.saw-bot': 'sawBot',
  'wing.mini-boom': 'miniBoom',
  'wing.wishbone-jr': 'wishboneJr',
};

export class DroidTips {
  private queue: { text: string; opts: TipOptions }[] = [];
  private showing = false;

  constructor(
    private scene: Phaser.Scene,
    private y: number, // where the bubble sits
    private depth = 160, // in front of most things; a screen with panels on top (the Hangar's shop) asks for more
  ) {}

  say(text: string, opts: TipOptions = {}): void {
    this.queue.push({ text, opts });
    if (!this.showing) this.next();
  }

  /** Says a tip only the first time this pilot ever sees it. */
  once(profile: Profile, id: keyof typeof TIPS, opts: TipOptions = {}): void {
    if (profile.tutorialsSeen.includes(id)) return;
    profile.tutorialsSeen.push(id);
    commit();
    this.say(TIPS[id], opts);
  }

  private next(): void {
    const item = this.queue.shift();
    // Stop if the screen has closed (a tip asked for during create() is fine)
    if (!item || this.scene.sys.settings.status >= Phaser.Scenes.SLEEPING) {
      this.showing = false;
      return;
    }
    this.showing = true;
    const { text, opts } = item;
    const scene = this.scene;

    const w = 640;
    const h = 92;
    const bg = scene.add.graphics();
    bg.fillStyle(PALETTE.outline, 0.92).fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    bg.lineStyle(4, PALETTE.heroEnamel, 1).strokeRoundedRect(-w / 2, -h / 2, w, h, 20);
    const face = addArt(scene, -w / 2 + 50, 0, `portrait-droid-${opts.mood ?? 'happy'}`);
    face.setScale(76 / face.width);
    const line = addText(scene, -w / 2 + 100, 0, text, 23).setOrigin(0, 0.5).setWordWrapWidth(w - 124).setAlign('left');
    const bubble = scene.add.container(GAME_W / 2, this.y, [bg, face, line]).setDepth(this.depth).setScale(0.6).setAlpha(0);

    let arrow: Phaser.GameObjects.Triangle | undefined;
    if (opts.pointAt) {
      const { x, y } = opts.pointAt;
      arrow = scene.add.triangle(x, y - 92, 0, 0, 44, 0, 22, 34, PALETTE.supernovaGold).setStrokeStyle(4, PALETTE.outline).setDepth(this.depth + 1);
      scene.tweens.add({ targets: arrow, y: y - 76, duration: 300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }

    playSound(scene, 'sfx-droid-blip-1');
    const secs = opts.secs ?? Math.min(5, 2.2 + text.split(' ').length * 0.18);
    scene.tweens.chain({
      targets: bubble,
      tweens: [
        { scale: 1, alpha: 1, duration: 220, ease: 'Back.easeOut' },
        { alpha: 0, y: this.y + 20, delay: secs * 1000, duration: 260 },
      ],
      onComplete: () => {
        bubble.destroy();
        arrow?.destroy();
        this.next();
      },
    });
  }
}
