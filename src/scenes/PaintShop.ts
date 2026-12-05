/**
 * THE PAINT SHOP: paint jobs and stickers for your ship.
 *
 * Opens on top of the Hangar when you tap its Paint tile. It isn't a scene of
 * its own: the Hangar makes one, and it tidies itself away when you tap Done.
 *
 *  - Two tabs: Paint (colors) and Stickers.
 *  - Tap a color or a sticker to try it on the ship at the top.
 *  - If you own it, the ship wears it straight away. If not, buy it with
 *    scrap (two taps, so a slip of the finger can't spend scrap).
 *  - Just for looks: paint and stickers never change how the ship flies.
 *
 * Screen layout (768 × 1024): title 60, ship 200, info box 425,
 * tabs 550, two rows of tiles 670 and 810, Done 960. On a tall phone the
 * title and Done move to the screen's edges and the rest spreads out
 * (see src/systems/screenLayout.ts).
 *
 * The rules (prices, owning, wearing) live in src/systems/cosmetics.ts.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout } from '../config/display';
import { DECALS, PAINTS } from '../data/cosmetics';
import { PALETTE } from '../data/palette';
import { getHull, getNoseCannon, getPowerCore, getTailGun } from '../data/registry';
import type { Cosmetic, Decal, Paint } from '../data/types';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { darken, INK } from '../game/drawKit';
import { commit, shipLookOf } from '../game/session';
import { ShipModel } from '../game/ShipModel';
import {
  buyCosmetic,
  canAffordCosmetic,
  cosmeticPrice,
  equipCosmetic,
  isWorn,
  ownsCosmetic,
  unequipDecal,
  wornDecal,
  wornPaint,
} from '../systems/cosmetics';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { addText, box, Button, coverScreen, fitImage } from '../ui/widgets';

type Tab = 'paint' | 'decal';
/** What a tile is for: a paint, a sticker, or "no sticker". */
type Choice = Cosmetic | 'no-decal';

// Depths: the cover hides the Hangar (300), the ship sits on it (305),
// and the buttons and text go on top of everything (320), so the
// engine flame tucks in behind the info box.
const COVER_DEPTH = 300;
const SHIP_DEPTH = 305;
const UI = 320;

const SHIP_Y = 200;
const INFO_Y = 425;
const INFO_W = 700;
const INFO_H = 130;
const TABS_Y = 550;
/** Tiles: 5 to a row. Two rows fit (10 tiles a tab); more would need a smaller tile. */
const PER_ROW = 5;
const ROW_Y = 670;
const ROW_STEP = 140;
const TILE_W = 124;
const TILE_H = 128;
const TILE_STEP = 136;

export class PaintShop {
  private objects: Phaser.GameObjects.GameObject[] = [];
  private ship: ShipModel | null = null;
  private tab: Tab = 'paint';
  private tryPaint: Paint; // what the ship shows (maybe not bought yet)
  private tryDecal: Decal | null;
  private picked: Choice; // what the info box is about
  private confirm: { button: Button; label: string; timer: Phaser.Time.TimerEvent } | null = null;
  private bob = 0;
  /** Where things go on this screen (the numbers above on an iPad, spread out on a phone). */
  private y = { title: 60, ship: SHIP_Y, info: INFO_Y, tabs: TABS_Y, done: 960 };

  constructor(
    private scene: Phaser.Scene,
    private profile: Profile,
    private priceMult: number,
    private onDone: () => void,
  ) {
    const m = currentMenuLayout();
    this.y = { title: pinTop(m, 60), ship: spread(m, SHIP_Y), info: spread(m, INFO_Y), tabs: spread(m, TABS_Y), done: pinBottom(m, 960) };
    // Start with what the ship is wearing now
    this.tryPaint = wornPaint(profile.loadout);
    this.tryDecal = wornDecal(profile.loadout);
    this.picked = this.tryPaint;
    this.draw();
  }

  /** The ship bobs gently and its flame flickers. Call every frame. */
  update(dt: number): void {
    this.bob += dt;
    if (!this.ship) return;
    this.ship.setPosition(GAME_W / 2, this.y.ship + Math.sin(this.bob * 2.2) * 6);
    this.ship.update(dt);
  }

  /** Removes everything the Paint Shop drew. */
  destroy(): void {
    this.confirm?.timer.remove();
    this.confirm = null;
    for (const obj of this.objects) obj.destroy();
    this.objects = [];
    this.ship?.destroy();
    this.ship = null;
  }

  private keep<T extends Phaser.GameObjects.GameObject>(obj: T): T {
    this.objects.push(obj);
    return obj;
  }

  /** Draws the whole panel again (after every tap: it's quick). */
  private draw(): void {
    this.destroy();
    const { scene, profile: p } = this;
    const cx = GAME_W / 2;

    // Cover the Hangar behind, and swallow taps
    this.keep(coverScreen(scene, 0x1a1424, 1).setInteractive().setDepth(COVER_DEPTH));
    const titleY = this.y.title;
    this.keep(paintBlob(scene, 60, titleY, this.tryPaint.color, 24).setDepth(UI));
    this.keep(addText(scene, 104, titleY, 'Paint Shop', 42, '#FFD277').setOrigin(0, 0.5).setDepth(UI));
    this.keep(addArt(scene, GAME_W - 210, titleY, 'hud-scrap').setDepth(UI));
    this.keep(addText(scene, GAME_W - 30, titleY, p.scrap.toLocaleString('en-US'), 32, '#FFD277').setOrigin(1, 0.5).setDepth(UI));

    // The ship, wearing what you're trying on
    this.keep(scene.add.ellipse(cx, this.y.ship + 112, 300, 56, 0x000000, 0.3).setDepth(COVER_DEPTH + 1));
    const l = p.loadout;
    this.ship = new ShipModel(
      scene,
      cx,
      this.y.ship,
      {
        hull: getHull(l.hull),
        look: shipLookOf(p),
        nose: getNoseCannon(l.nose),
        tail: l.tail ? getTailGun(l.tail) : null,
        power: getPowerCore(l.power),
        paint: this.tryPaint,
        decal: this.tryDecal,
      },
      { depth: SHIP_DEPTH, scale: 1.8, shadow: false },
    );
    this.update(0);

    this.infoBox();
    this.tabs();
    // A reward paint (the true ending's Supernova Gold) only shows once it's yours
    const paints = PAINTS.filter((paint) => !paint.reward || this.profile.cosmeticsOwned.includes(paint.id));
    const choices: Choice[] = this.tab === 'paint' ? paints : ['no-decal', ...DECALS];
    choices.forEach((choice, i) => {
      // Rows of 5, and a shorter last row sits in the middle
      const row = Math.floor(i / PER_ROW);
      const inRow = Math.min(PER_ROW, choices.length - row * PER_ROW);
      const col = i % PER_ROW;
      this.tile(choice, cx + (col - (inRow - 1) / 2) * TILE_STEP, spread(currentMenuLayout(), ROW_Y + row * ROW_STEP));
    });
    this.keep(new Button(scene, cx, this.y.done, 'Done', () => this.onDone(), { width: 300, height: 84, size: 34, depth: UI }).container);
  }

  /** The box under the ship: the name of what you picked, and Buy (or "Wearing it!"). */
  private infoBox(): void {
    const { scene, profile: p } = this;
    const cx = GAME_W / 2;
    const choice = this.picked;
    const item = choice === 'no-decal' ? null : choice;
    const worn = item ? isWorn(p.loadout, item) : wornDecal(p.loadout) === null;
    const INFO_Y = this.y.info; // (moved on a phone)

    this.keep(box(scene, cx, INFO_Y, INFO_W, INFO_H, worn ? PALETTE.supernovaGold : PALETTE.heroEnamel).setDepth(UI));
    const left = cx - INFO_W / 2 + 26;
    this.keep(addText(scene, left, INFO_Y - 30, item ? item.name : 'No sticker', 28).setOrigin(0, 0.5).setDepth(UI));
    const blurb = item ? item.blurb : 'Plain and clean. Peel it off!';
    this.keep(addText(scene, left, INFO_Y + 16, blurb, 19, '#E8DCCB').setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(410).setDepth(UI));

    // The button on the right
    const bx = cx + INFO_W / 2 - 105;
    const opts = { width: 190, height: 64, size: 22, depth: UI };
    if (worn) {
      this.keep(new Button(scene, bx, INFO_Y, 'Wearing it!', () => {}, { ...opts, style: 'quiet' }).container);
      return;
    }
    if (!item || ownsCosmetic(p, item)) {
      // (Tapping a tile you own wears it at once, so this is just in case.)
      this.keep(new Button(scene, bx, INFO_Y, 'Wear it', () => this.pick(choice), opts).container);
      return;
    }
    const cost = cosmeticPrice(item, this.priceMult);
    const label = `Buy ${cost}`;
    const buy: Button = new Button(scene, bx, INFO_Y, label, () => this.confirmThen(buy, label, () => this.buy(item)), { ...opts, style: 'go' });
    buy.setEnabled(canAffordCosmetic(p, item, this.priceMult));
    this.keep(buy.container);
    if (!buy.enabled) this.keep(addText(scene, bx, INFO_Y + 48, `Need ${cost - p.scrap} more`, 18, '#FF9F8F').setDepth(UI));
  }

  /** "Paint" and "Stickers": the bright one is the tab you're on. */
  private tabs(): void {
    const cx = GAME_W / 2;
    const tabs: [Tab, string, number][] = [
      ['paint', 'Paint', cx - 160],
      ['decal', 'Stickers', cx + 160],
    ];
    for (const [tab, label, x] of tabs) {
      const style = this.tab === tab ? 'normal' : 'quiet';
      this.keep(new Button(this.scene, x, this.y.tabs, label, () => this.showTab(tab), { width: 300, height: 64, size: 28, style, depth: UI }).container);
    }
  }

  /** One square to tap: a paint blob or a sticker, with its price (or "Yours", or "Wearing") underneath. */
  private tile(choice: Choice, x: number, y: number): void {
    const { scene, profile: p } = this;
    const item = choice === 'no-decal' ? null : choice;
    const worn = item ? isWorn(p.loadout, item) : wornDecal(p.loadout) === null;
    // Gold edge = wearing it, white edge = trying it on
    const edge = worn ? PALETTE.supernovaGold : choice === this.picked ? 0xffffff : 0x5a4e72;
    const tile = this.keep(scene.add.container(x, y, [box(scene, 0, 0, TILE_W, TILE_H, edge)]).setDepth(UI));

    // The picture
    if (!item) tile.add(noStickerIcon(scene, 0, -14));
    else if (item.kind === 'paint') tile.add(paintBlob(scene, 0, -14, item.color, 34));
    else tile.add(fitImage(addArt(scene, 0, -14, item.art), 88)); // 88 with padding: the sticker itself is about 73

    // Underneath it
    const labelY = 42;
    if (!item) tile.add(addText(scene, 0, labelY, 'None', 20, '#B9AECB'));
    else if (worn) tile.add(addText(scene, 0, labelY, 'Wearing', 20, '#FFD277'));
    else if (ownsCosmetic(p, item)) tile.add(addText(scene, 0, labelY, 'Yours', 20, '#9BE27A'));
    else {
      const color = canAffordCosmetic(p, item, this.priceMult) ? '#FFFFFF' : '#FF9F8F';
      tile.add(fitImage(addArt(scene, -24, labelY, 'hud-scrap'), 24));
      tile.add(addText(scene, -8, labelY, String(cosmeticPrice(item, this.priceMult)), 20, color).setOrigin(0, 0.5));
    }

    tile.setSize(TILE_W, TILE_H).setInteractive(new Phaser.Geom.Rectangle(0, 0, TILE_W, TILE_H), Phaser.Geom.Rectangle.Contains);
    tile.on('pointerdown', () => tile.setScale(0.95));
    tile.on('pointerout', () => tile.setScale(1));
    tile.on('pointerup', () => {
      tile.setScale(1);
      playSound(scene, 'sfx-ui-tap');
      this.pick(choice);
    });
  }

  // --- Tapping ---------------------------------------------------------------------------

  private showTab(tab: Tab): void {
    if (tab === this.tab) return;
    this.tab = tab;
    this.picked = tab === 'paint' ? this.tryPaint : (this.tryDecal ?? 'no-decal');
    this.resetConfirm();
    this.draw();
  }

  /** Tapping a tile: try it on, and if you own it, wear it. */
  private pick(choice: Choice): void {
    this.resetConfirm();
    this.picked = choice;
    if (choice === 'no-decal') {
      this.tryDecal = null;
      unequipDecal(this.profile); // peeling a sticker off is always free
      commit();
    } else {
      if (choice.kind === 'paint') this.tryPaint = choice;
      else this.tryDecal = choice;
      if (ownsCosmetic(this.profile, choice) && !isWorn(this.profile.loadout, choice)) {
        equipCosmetic(this.profile, choice);
        commit();
      }
    }
    this.draw();
  }

  private buy(item: Cosmetic): void {
    const result = buyCosmetic(this.profile, item, this.priceMult);
    if (!result.ok) {
      playSound(this.scene, 'sfx-ui-error');
      return;
    }
    equipCosmetic(this.profile, item); // you bought it, so you're wearing it
    commit();
    playSound(this.scene, 'sfx-ui-buy');
    this.draw();
    this.cheer(item.kind === 'paint' ? 'Fresh paint!' : 'Stuck on!');
  }

  /** A happy word that floats up from the ship and fades. */
  private cheer(text: string): void {
    const word = addText(this.scene, GAME_W / 2, this.y.ship - 40, text, 36, '#FFD277').setDepth(UI);
    this.scene.tweens.add({ targets: word, y: this.y.ship - 100, alpha: 0, delay: 500, duration: 900, onComplete: () => word.destroy() });
  }

  /** Buying takes two taps, so a slip of the finger can't spend scrap. */
  private confirmThen(button: Button, label: string, action: () => void): void {
    if (this.confirm?.button === button) {
      this.resetConfirm();
      action();
      return;
    }
    this.resetConfirm();
    button.setLabel('Sure? Tap!');
    this.confirm = { button, label, timer: this.scene.time.delayedCall(2500, () => this.resetConfirm()) };
  }

  private resetConfirm(): void {
    if (!this.confirm) return;
    this.confirm.timer.remove();
    this.confirm.button.setLabel(this.confirm.label);
    this.confirm = null;
  }
}

/** A round blob of paint, lit from the top-left like everything else. Also used on the Hangar's Paint tile. */
export function paintBlob(scene: Phaser.Scene, x: number, y: number, color: number, r: number): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics({ x, y });
  g.fillStyle(INK, 1).fillCircle(0, 0, r + 4);
  g.fillStyle(darken(color, 14), 1).fillCircle(0, 0, r); // the shadow side
  g.fillStyle(color, 1).fillCircle(-r * 0.1, -r * 0.1, r * 0.84); // the lit side
  g.fillStyle(0xffffff, 0.7).fillEllipse(-r * 0.36, -r * 0.4, r * 0.44, r * 0.26); // a shine
  return g;
}

/** An empty circle with a line through it: "no sticker". */
function noStickerIcon(scene: Phaser.Scene, x: number, y: number): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics({ x, y });
  const r = 30;
  g.lineStyle(5, 0x7d7290, 1).strokeCircle(0, 0, r);
  g.lineBetween(-r * 0.7, r * 0.7, r * 0.7, -r * 0.7);
  return g;
}
