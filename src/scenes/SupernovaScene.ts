/**
 * SUPERNOVA SCENES: three short, sparkly, star-gold moments.
 *
 *   'unlock'     You beat the campaign! Supernova mode unlocks (and switches on).
 *                Plays the first time you open the galaxy map afterwards.
 *   'farRift'    You beat Emperor Null in Supernova: the Far Rift opens.
 *   'trueEnding' You beat Static Prime: the true ending's rewards, the
 *                Rift Runner hull (free in the Hangar) and Supernova Gold paint
 *                (already on your ship).
 *
 * The rules (what unlocks, what you get) are in src/systems/supernova.ts;
 * this screen only shows them. Tap the button to carry on.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { PAINTS } from '../data/cosmetics';
import { DROID_NAME } from '../data/names';
import { PALETTE } from '../data/palette';
import { getHull, getNoseCannon, getPowerCore } from '../data/registry';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile, commit } from '../game/session';
import { ShipModel } from '../game/ShipModel';
import { GOLD_PAINT, LEGEND_HULL, unlockSupernova } from '../systems/supernova';
import { addText, Button, coverScreen } from '../ui/widgets';

export type SupernovaShow = 'unlock' | 'farRift' | 'trueEnding';

/** What each scene says: a big title, a few short lines, and where the button goes. */
const SHOWS: Record<SupernovaShow, { title: string; lines: string[]; button: string; next: string }> = {
  unlock: {
    title: 'SUPERNOVA!',
    lines: [
      'You beat the campaign. The galaxy is shining!',
      'Now fly every world again, with gold elite robots.',
      'Bosses get one more phase. Scrap pays 2.5 times more!',
      'Keep your ship and scrap. Flip the gold switch any time.',
      `${DROID_NAME}: "I polished my bolts for this. Twice!"`,
    ],
    button: "Let's go!",
    next: 'Galaxy',
  },
  farRift: {
    title: 'THE FAR RIFT IS OPEN',
    lines: [
      'A crackling tear in space, past the Null Citadel.',
      'The crackly signal is coming from in there.',
      'Find it on the galaxy map, in Supernova.',
    ],
    button: 'To the galaxy!',
    next: 'Galaxy',
  },
  trueEnding: {
    title: 'THE TRUE ENDING',
    lines: [
      'You found the signal. Everyone is free!',
      'Supernova Gold paint: it is on your ship now.',
      'The Rift Runner hull is waiting in the Hangar. Free!',
    ],
    button: 'To the Hangar',
    next: 'Hangar',
  },
};

export class SupernovaScene extends Phaser.Scene {
  private ship: ShipModel | null = null;

  constructor() {
    super('Supernova');
  }

  create(data: { show?: SupernovaShow } = {}): void {
    setupCamera(this);
    const show = data.show ?? 'unlock';
    const profile = activeProfile();
    if (show === 'unlock') {
      unlockSupernova(profile); // opens Supernova and flips its switch on
      commit();
    }
    const words = SHOWS[show];
    const cx = GAME_W / 2;
    this.ship = null;

    coverScreen(this, show === 'farRift' ? 0x120c28 : 0x1a1206);
    music.play(this, show === 'farRift' ? 'far-rift' : 'victory');
    playSound(this, 'sfx-level-clear');
    this.sparkles(show === 'farRift' ? 0xc9b8ff : PALETTE.supernovaGold);
    this.burst(cx, 250, show === 'farRift' ? 0x8897ff : PALETTE.supernovaGold);

    // The big title pops in
    const title = addText(this, cx, 250, words.title, show === 'unlock' ? 84 : 52, '#FFD277').setScale(0.2).setAlpha(0);
    this.tweens.add({ targets: title, scale: 1, alpha: 1, duration: 700, ease: 'Back.easeOut' });

    // The true ending shows off the legendary ship in its gold paint
    let y = 380;
    if (show === 'trueEnding') {
      this.showShip(cx, 430);
      y = 600;
    }
    // Then the lines, one after another (a long line wraps, so each goes under the last)
    words.lines.forEach((line, i) => {
      const text = addText(this, cx, y, line, 26, '#FFF3D0').setWordWrapWidth(660).setOrigin(0.5, 0).setAlpha(0);
      this.tweens.add({ targets: text, alpha: 1, delay: 700 + i * 450, duration: 400 });
      y += text.height + 22;
    });

    // The button comes last, so nobody skips by accident
    const done = 700 + words.lines.length * 450 + 300;
    this.time.delayedCall(done, () => {
      new Button(this, cx, GAME_H - 130, words.button, () => this.scene.start(words.next), { width: 380, height: 88, size: 34, style: 'gold' });
    });
  }

  update(_time: number, deltaMs: number): void {
    this.ship?.update(deltaMs / 1000); // the gold paint shimmers
  }

  /** The Rift Runner wearing Supernova Gold (look 3: look 4 is mostly white armor, which hides the paint). */
  private showShip(x: number, y: number): void {
    const profile = activeProfile();
    this.add.circle(x, y, 120, PALETTE.supernovaGold, 0.15);
    this.ship = new ShipModel(
      this,
      x,
      y,
      {
        hull: getHull(LEGEND_HULL),
        look: 3,
        nose: getNoseCannon(profile.loadout.nose),
        tail: null,
        power: getPowerCore(profile.loadout.power),
        paint: PAINTS.find((p) => p.id === GOLD_PAINT),
        decal: null,
      },
      { depth: 10, scale: 1.8, shadow: false },
    );
  }

  /** Twinkly stars all over the screen. */
  private sparkles(color: number): void {
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(20, GAME_W - 20);
      const y = Phaser.Math.Between(40, GAME_H - 40);
      const star = this.add.star(x, y, 4, 2, Phaser.Math.Between(5, 11), i % 3 === 0 ? 0xffffff : color).setAlpha(0);
      this.tweens.add({ targets: star, alpha: 0.9, duration: Phaser.Math.Between(500, 1400), delay: Phaser.Math.Between(0, 1200), yoyo: true, repeat: -1 });
    }
  }

  /** A ring of gold rays bursting out from behind the title. */
  private burst(x: number, y: number, color: number): void {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const ray = this.add.star(x, y, 5, 6, 16, color);
      this.tweens.add({
        targets: ray,
        x: x + Math.cos(a) * 300,
        y: y + Math.sin(a) * 220,
        alpha: 0,
        duration: 1200,
        delay: 150,
        ease: 'Quad.easeOut',
        onComplete: () => ray.destroy(),
      });
    }
  }
}
