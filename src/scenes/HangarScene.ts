/**
 * THE HANGAR: your ship on the workbench, its seven slots, and the shop.
 *
 *  - Tap a slot to open its shop. Every part you buy stays in your garage,
 *    so each card says one of three things:
 *      Owned:   it's yours. Tap Equip to bolt it on, free, as often as you like.
 *      Buy 500: the price, for parts you haven't bought yet.
 *      Locked:  clear a level (or beat a boss) to unlock it.
 *    Guns also have power levels to buy, and each gun keeps its own.
 *    If a slot has more parts than fit, the shop has pages (the < and > buttons).
 *  - Tap Paint (beside the Hull) for the Paint Shop: paint jobs and stickers
 *    (src/scenes/PaintShop.ts).
 *  - The energy meter shows if your Power Core can keep up with your guns
 *    and shield (green = plenty, yellow = just enough, red = guns slow down).
 *  - Ship Power (right of the ship) adds the whole ship up into one number
 *    (src/systems/power.ts). The galaxy map compares it with each planet.
 *  - "Fly!" goes to the mission list.
 *
 * The shop rules (prices, owning, swapping, power levels) live in src/systems/hangar.ts.
 *
 * On a tall phone the top and bottom bars move to the screen's edges, the
 * rest spreads out, and the shop's cards get taller to fit bigger text
 * (pinTop, pinBottom and spread come from src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, isSmallScreen, setupCamera } from '../config/display';
import { DIFFICULTY } from '../data/difficulty';
import { itemsFor } from '../data/items';
import { avatarPortrait } from '../data/names';
import { PALETTE } from '../data/palette';
import { getHull, getItem, getLevel, getNoseCannon, getPowerCore, getShieldCore, getTailGun, getWingbot } from '../data/registry';
import type { Item, PoweredWeapon, WeaponStats } from '../data/types';
import { HULLS } from '../data/hulls';
import { NOSE_CANNONS } from '../data/noseCannons';
import { TAIL_GUNS } from '../data/tailGuns';
import { POWER_CORES, SHIELD_CORES } from '../data/cores';
import { WINGBOTS } from '../data/wingbots';
import { addArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile, commit, shipLookOf, shipValueOf } from '../game/session';
import { ShipModel } from '../game/ShipModel';
import { nextLookAt, shipLook } from '../systems/shipLook';
import { shopPrice } from '../systems/economy';
import { readMeter, type MeterColor, type MeterReading } from '../systems/energy';
import {
  buyItem,
  buyPowerLevel,
  equipItem,
  gunLevel,
  itemSlotFor,
  MAX_POWER,
  nextPowerCost,
  ownsPart,
  REQUIRED,
  SLOTS,
  unequipItem,
  type HangarSlot,
  type ShopResult,
  type WeaponSlot,
} from '../systems/hangar';
import { isUnlocked } from '../systems/unlocks';
import { gunDamage, shipPowerOf, tailDamage, wingDamage } from '../systems/power';
import { isSupernovaPart, shownInShop } from '../systems/supernova';
import { wornDecal, wornPaint } from '../systems/cosmetics';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { DroidTips, TIPS } from '../ui/DroidTips';
import { addText, box, Button, coverScreen, fitImage } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { PaintShop, paintBlob } from './PaintShop';

const SLOT_NAMES: Record<HangarSlot, string> = {
  hull: 'Hull',
  nose: 'Nose Cannon',
  tail: 'Tail Gun',
  shield: 'Shield Core',
  power: 'Power Core',
  wingL: 'Left Wingbot',
  wingR: 'Right Wingbot',
};
const SLOT_ICONS: Record<HangarSlot, string> = {
  hull: 'slot-hull',
  nose: 'slot-nose',
  tail: 'slot-tail',
  shield: 'slot-shield',
  power: 'slot-power',
  wingL: 'slot-wing-left',
  wingR: 'slot-wing-right',
};
/** The lowest a shop card may reach (above the Done button). */
const CARDS_BOTTOM = 905;
/**
 * Shop cards: how tall they are, how far apart, and where things sit inside
 * (y from the card's middle). Phones get taller cards, because their text is bigger.
 */
const CARD_LOOKS = {
  ipad: { h: 140, step: 150, nameY: -46, blurbY: -8, blurbFromTop: false, statY: 40, statStep: 180, pipsAt: 72, buttonY: 0, noteY: 50, wingNoteX: 316 },
  phone: { h: 190, step: 202, nameY: -66, blurbY: -48, blurbFromTop: true, statY: 66, statStep: 200, pipsAt: 112, buttonY: -20, noteY: 46, wingNoteX: 336 },
};
/** Hangar slot tiles: taller on a phone, for the same reason. */
const TILE_H = { ipad: 86, phone: 110 };
const METER_COLORS: Record<MeterColor, number> = { green: 0x6fd36a, yellow: PALETTE.supernovaGold, red: PALETTE.heroPatch };
const METER_WORDS: Record<MeterColor, string> = {
  green: 'Plenty of energy',
  yellow: 'OK! Shield refills slower while you shoot',
  red: 'Too hungry! The Power Core will stall',
};
const SHIELD_BLUE = 0x8fd8ff; // the shield's part of the meter (same blue as the cockpit gauge)
/** What the droid says when the ship gets a new look (looks 2, 3 and 4). */
const LOOK_QUIPS = [
  'New look! Fewer patches, more pew pew.',
  'Whoa, glowing lines! We look high-tech now!',
  'Top look! Robots will ask for autographs.',
];
const QUIPS = [
  'Shiny! Well... rusty-shiny.',
  'Ooh, that one smells like new bolts.',
  'Great pick! I would have picked it too.',
  'Bolted on tight. Probably.',
  'Our ship looks tougher already!',
];
/** What the droid sometimes says when you swap to a part from the garage. */
const SWAP_QUIPS = ['Swapped! Swaps are always free.', 'Click, clunk, done. Back to the garage, old part!', 'Good as new. Well, good as old.'];
/** Card edges: gold = on the ship, green = owned (in the garage), amber = for sale, grey = locked. */
const CARD_EDGES = { onShip: PALETTE.supernovaGold, owned: 0x9be27a, forSale: PALETTE.heroEnamel, locked: 0x4a4058 };

export class HangarScene extends Phaser.Scene {
  private profile!: Profile;
  private priceMult = 1;
  private main: Phaser.GameObjects.GameObject[] = []; // everything redrawn after a purchase
  private shop: Phaser.GameObjects.GameObject[] = []; // the shop panel, when it's open
  private shopSlot: HangarSlot | null = null;
  private shopPage = 0; // which page of the shop's cards is showing
  private shopNew = new Set<string>(); // parts that were NEW when the shop opened
  private tips!: DroidTips;
  private scrapText!: Phaser.GameObjects.Text;
  private lastMeter: MeterColor = 'green';
  private lastLook = 1;
  private lastPower = 0; // Ship Power when the main view was last drawn, to show "+12" after an upgrade
  private confirm: { button: Button; label: string; timer?: Phaser.Time.TimerEvent } | null = null;
  private ship: ShipModel | null = null;
  private paintShop: PaintShop | null = null; // the Paint Shop panel, when it's open
  private bob = 0;
  private m!: MenuLayout; // where things go on this screen (see setupCamera)
  private card = CARD_LOOKS.ipad;
  private shipY = 240; // the ship on its workbench (lower or higher on a phone)

  constructor() {
    super('Hangar');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt(true));
  }

  create(): void {
    const m = (this.m = setupCamera(this));
    this.card = isSmallScreen() ? CARD_LOOKS.phone : CARD_LOOKS.ipad;
    this.shipY = spread(m, 240);
    this.profile = activeProfile();
    this.priceMult = DIFFICULTY[this.profile.difficulty].priceMult;
    this.main = [];
    this.shop = [];
    this.shopSlot = null;
    this.confirm = null;
    this.paintShop = null;
    drawMenuBackground(this, true, undefined, this.shipY - 240); // the workbench follows the ship
    music.duck(false);
    music.play(this, 'hangar');

    // --- Top bar: back, pilot, scrap
    const barY = pinTop(m, 52);
    new Button(this, 90, barY, '< Pilots', () => this.scene.start('Pilots'), { width: 150, height: 60, size: 22, style: 'quiet' });
    fitImage(addArt(this, 210, barY, avatarPortrait(this.profile.avatar)), 64);
    addText(this, 252, barY, this.profile.name, 30).setOrigin(0, 0.5);
    addArt(this, GAME_W - 210, barY, 'hud-scrap');
    this.scrapText = addText(this, GAME_W - 30, barY, '', 34, '#FFD277').setOrigin(1, 0.5);

    new Button(this, GAME_W / 2, pinBottom(m, 952), 'Fly!', () => this.scene.start('Missions'), { width: 420, height: 100, size: 46, style: 'go' });

    // Over the top of the workbench, clear of the slots, and in front of the shop panel (depth 300) so
    // the droid can talk while you shop
    this.tips = new DroidTips(this, spread(m, 150), 400);
    this.lastMeter = this.energyUse().color;
    this.lastLook = shipLookOf(this.profile);
    this.lastPower = shipPowerOf(this.profile.loadout).total;
    this.drawMain();
    this.tips.once(this.profile, 'hangar');
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.ship?.destroy();
      this.ship = null;
      this.paintShop?.destroy();
      this.paintShop = null;
    });
  }

  update(_time: number, delta: number): void {
    // The ship bobs gently on the workbench
    const dt = delta / 1000;
    this.bob += dt;
    if (this.ship) {
      this.ship.setPosition(GAME_W / 2, this.shipY - 6 + Math.sin(this.bob * 2.2) * 7);
      this.ship.update(dt);
    }
    this.paintShop?.update(dt);
  }

  // --- The main view ----------------------------------------------------------------

  private drawMain(): void {
    for (const obj of this.main) obj.destroy();
    this.main = [];
    const keep = <T extends Phaser.GameObjects.GameObject>(obj: T): T => {
      this.main.push(obj);
      return obj;
    };
    const p = this.profile;
    this.scrapText.setText(p.scrap.toLocaleString('en-US'));

    // The ship on its workbench, with its guns, flame and glow (src/game/ShipModel.ts)
    const cx = GAME_W / 2;
    const shipY = this.shipY;
    keep(this.add.ellipse(cx, shipY + 112, 330, 70, 0x000000, 0.3));
    this.ship?.destroy();
    this.ship = new ShipModel(
      this,
      cx,
      shipY,
      {
        hull: getHull(p.loadout.hull),
        look: shipLookOf(p),
        nose: getNoseCannon(p.loadout.nose),
        noseLevel: p.loadout.noseLevel,
        tail: p.loadout.tail ? getTailGun(p.loadout.tail) : null,
        power: getPowerCore(p.loadout.power),
        paint: wornPaint(p.loadout),
        decal: wornDecal(p.loadout),
      },
      { depth: 5, scale: 2, shadow: false },
    );
    this.lookMeter(keep);
    this.powerPanel(keep);
    (['wingL', 'wingR'] as const).forEach((slot, i) => {
      const id = p.loadout[slot];
      if (!id) return;
      const bot = keep(fitImage(addArt(this, cx + (i === 0 ? -150 : 150), shipY + 30, getWingbot(id).sprite), 90));
      this.tweens.add({ targets: bot, y: shipY + 16, duration: 1100 + i * 200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    });

    // Energy meter: the guns' part, then the shield's part on the end
    const meter = this.energyUse();
    const meterW = 420;
    const left = cx - meterW / 2;
    const width = (share: number) => meterW * Math.min(1, share / 1.5); // the bar's right end is 150%
    const my = spread(this.m, 420) - 420; // how far the meter moved on a phone (0 on an iPad)
    keep(addText(this, cx, my + 395, 'Energy use', 22, '#E8DCCB'));
    const g = keep(this.add.graphics());
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(left - 4, my + 414, meterW + 8, 30, 12);
    g.fillStyle(0x3a2f4a, 1).fillRoundedRect(left, my + 418, meterW, 22, 9);
    const gunsW = Math.max(16, width(meter.guns));
    const totalW = Math.max(gunsW, width(meter.total));
    if (totalW > gunsW) g.fillStyle(SHIELD_BLUE, 1).fillRoundedRect(left, my + 418, totalW, 22, 9);
    g.fillStyle(METER_COLORS[meter.color], 1).fillRoundedRect(left, my + 418, gunsW, 22, 9);
    // A tick where 100% is
    g.fillStyle(0xffffff, 1).fillRect(left + meterW / 1.5 - 1, my + 410, 3, 38);
    const words = `${Math.round(meter.total * 100)}%  ${METER_WORDS[meter.color]}`;
    keep(addText(this, cx, my + 466, words, 20, meter.color === 'red' ? '#FF9F8F' : '#E8DCCB'));

    // The seven slots, in two columns
    SLOTS.forEach((slot, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = slot === 'hull' ? cx : cx + (col === 0 ? -178 : 178);
      const y = spread(this.m, 540 + row * 96);
      this.slotTile(slot, x, y, keep);
    });
    this.paintTile(keep);
  }

  /** The Paint Shop tile, to the right of the Hull: paint jobs and stickers. */
  private paintTile(keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    // Same row as the Hull (y 828), lined up with the right-hand column's right edge
    const w = 164;
    const phone = isSmallScreen();
    const h = phone ? TILE_H.phone : TILE_H.ipad;
    const tile = keep(this.add.container(652, spread(this.m, 828), [box(this, 0, 0, w, h, PALETTE.heroEnamel)]));
    // On a phone the words are bigger, so the blob gets smaller and everything moves left to fit
    const blobX = phone ? -w / 2 + 28 : -w / 2 + 36;
    const wordsX = phone ? -w / 2 + 50 : -w / 2 + 66;
    tile.add(paintBlob(this, blobX, 0, wornPaint(this.profile.loadout).color, phone ? 15 : 20));
    tile.add(addText(this, wordsX, -14, 'Paint', 26).setOrigin(0, 0.5));
    tile.add(addText(this, wordsX, 16, 'Stickers', 18, '#B9AECB').setOrigin(0, 0.5));
    tile.setSize(w, h).setInteractive(new Phaser.Geom.Rectangle(0, 0, w, h), Phaser.Geom.Rectangle.Contains);
    tile.on('pointerdown', () => tile.setScale(0.96));
    tile.on('pointerout', () => tile.setScale(1));
    tile.on('pointerup', () => {
      tile.setScale(1);
      playSound(this, 'sfx-ui-tap');
      this.openPaintShop();
    });
  }

  private openPaintShop(): void {
    this.paintShop = new PaintShop(this, this.profile, this.priceMult, () => {
      this.paintShop?.destroy();
      this.paintShop = null;
      this.drawMain(); // the ship on the workbench shows its new paint
    });
  }

  private slotTile(slot: HangarSlot, x: number, y: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const p = this.profile;
    const w = 344;
    const h = isSmallScreen() ? TILE_H.phone : TILE_H.ipad;
    const top = 23 - h / 2; // the slot's name sits near the top (y -20 on an iPad)
    const id = p.loadout[slot];
    const tile = keep(this.add.container(x, y, [box(this, 0, 0, w, h, id ? PALETTE.heroEnamel : 0x5a4e72)]));
    tile.add(fitImage(addArt(this, -w / 2 + 44, 0, SLOT_ICONS[slot]), 58));
    tile.add(addText(this, -w / 2 + 84, top, SLOT_NAMES[slot], 18, '#B9AECB').setOrigin(0, 0.5));
    // A gun's power level: top right on an iPad. On a phone the bigger words
    // don't fit beside "Nose Cannon", so it gets its own line under the part's name.
    const hasPower = (slot === 'nose' || slot === 'tail') && !!id;
    const powerBelow = hasPower && isSmallScreen();
    const nameY = powerBelow ? top + 34 : top + 32 + (h - 86) / 2;
    tile.add(addText(this, -w / 2 + 84, nameY, id ? getItem(id).name : 'Empty', 26, id ? '#FFFFFF' : '#7D7290').setOrigin(0, 0.5));
    if (hasPower) {
      const power = `Power ${p.loadout[slot === 'nose' ? 'noseLevel' : 'tailLevel']}`;
      if (powerBelow) tile.add(addText(this, -w / 2 + 84, nameY + 34, power, 18, '#8FF3FF').setOrigin(0, 0.5));
      else tile.add(addText(this, w / 2 - 18, top, power, 18, '#8FF3FF').setOrigin(1, 0.5));
    }
    if (this.hasNew(slot)) {
      const badgeBg = this.add.graphics().fillStyle(PALETTE.outline, 1).fillRoundedRect(-33, -15, 66, 30, 10);
      badgeBg.fillStyle(PALETTE.supernovaGold, 1).fillRoundedRect(-30, -12, 60, 24, 8);
      const badge = this.add.container(w / 2 - 44, h / 2 - 23, [badgeBg, addText(this, 0, 0, 'NEW', 18)]);
      tile.add(badge);
      this.tweens.add({ targets: badge, scale: 1.15, duration: 500, yoyo: true, repeat: -1 });
    }
    tile.setSize(w, h).setInteractive(new Phaser.Geom.Rectangle(0, 0, w, h), Phaser.Geom.Rectangle.Contains);
    tile.on('pointerdown', () => tile.setScale(0.96));
    tile.on('pointerout', () => tile.setScale(1));
    tile.on('pointerup', () => {
      tile.setScale(1);
      playSound(this, 'sfx-ui-tap');
      this.openShop(slot);
    });
  }

  /** "Ship look ★★☆☆": how cool the ship looks, and how much more it needs for the next look. */
  private lookMeter(keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const p = this.profile;
    const value = shipValueOf(p);
    const look = shipLook(value);
    const next = nextLookAt(value);
    const y = pinTop(this.m, 112);
    const label = keep(addText(this, 40, y, 'Ship look', 20, '#E8DCCB').setOrigin(0, 0.5));
    // On a phone the words are bigger, so the stars start just after the label and the hint wraps
    const phone = isSmallScreen();
    const starsX = phone ? 40 + label.width + 26 : 150;
    for (let i = 0; i < 4; i++) {
      keep(this.add.star(starsX + i * 30, y, 5, 6, 13, i < look ? PALETTE.supernovaGold : 0x3a2f4a).setStrokeStyle(3, PALETTE.outline));
    }
    const words = next === null ? 'Top look! Maximum cool.' : `${Math.ceil(((next - value) * this.priceMult) / 5) * 5} more scrap of parts for a cooler look`;
    const wordsX = starsX + 120;
    const hint = keep(addText(this, wordsX, y, words, 18, next === null ? '#FFD277' : '#B9AECB').setOrigin(0, 0.5));
    if (phone) hint.setWordWrapWidth(GAME_W - wordsX - 16);
  }

  /**
   * "Ship Power 117": the whole ship added up into one number (src/systems/power.ts),
   * in a small panel on the workbench, right of the ship. When an upgrade
   * raises it, a green "+12" floats up from it.
   */
  private powerPanel(keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const power = shipPowerOf(this.profile.loadout).total;
    // Right of the right wingbot, and low enough to stay clear of the "Ship look" line.
    // On a phone the words are bigger, so the panel is a little wider.
    const w = isSmallScreen() ? 172 : 150;
    const x = GAME_W - 14 - w / 2;
    const y = this.shipY - 30;
    keep(box(this, x, y, w, 88, PALETTE.supernovaGold));
    keep(addText(this, x, y - 22, 'Ship Power', 18, '#E8DCCB'));
    keep(addText(this, x, y + 14, power.toLocaleString('en-US'), 38, '#FFD277'));
    const gain = power - this.lastPower;
    this.lastPower = power;
    if (gain <= 0) return;
    // Just under the panel, rising a little as it fades
    const up = keep(addText(this, x, y + 76, `+${gain}`, 28, '#9BE27A'));
    this.tweens.add({ targets: up, y: y + 60, alpha: 0, delay: 600, duration: 1400, ease: 'Quad.easeOut' });
  }

  /** True if this slot's shop has a part the pilot hasn't looked at yet. */
  private hasNew(slot: HangarSlot): boolean {
    return this.shopItems(slot).some(
      (item) => item.price > 0 && this.isOpen(item) && !this.profile.shopSeen.includes(item.id),
    );
  }

  /** The parts in a slot's shop. Supernova parts stay a surprise until Supernova is unlocked. */
  private shopItems(slot: HangarSlot): Item[] {
    return itemsFor(itemSlotFor(slot)).filter((item) => shownInShop(item, this.profile));
  }

  /** True if a part is unlocked (by a level, or by Supernova and its true ending). */
  private isOpen(item: Item): boolean {
    return isUnlocked(item.unlock, this.profile.campaign, this.profile.supernova);
  }

  /** What a locked card says. */
  private lockedText(item: Item): string {
    if (item.unlock.kind === 'level') return `Locked. Clear ${getLevel(item.unlock.level).name} to unlock!`;
    if (item.unlock.kind === 'trueEnding') return 'Locked. A reward for beating Static Prime!';
    return 'Locked. Beat the campaign to unlock Supernova!';
  }

  /**
   * How hard the guns and shield work the Power Core (1 = 100%).
   * `tryLevel` asks "what if this gun were at that power level?" (for the warning on the Power up button).
   */
  private energyUse(tryLevel?: { slot: WeaponSlot; level: number }): MeterReading {
    const l = { ...this.profile.loadout };
    if (tryLevel) l[tryLevel.slot === 'nose' ? 'noseLevel' : 'tailLevel'] = tryLevel.level;
    const tail = l.tail ? getTailGun(l.tail) : null;
    const tailStats = tail
      ? [tail.modes[0], tail.modes[1]]
          .map((m) => m.levels[l.tailLevel - 1])
          .reduce((a, b) => (a.fireRate * a.energyPerShot >= b.fireRate * b.energyPerShot ? a : b))
      : null;
    return readMeter({
      nose: getNoseCannon(l.nose).levels[l.noseLevel - 1],
      tail: tailStats,
      shield: getShieldCore(l.shield),
      power: getPowerCore(l.power),
    });
  }

  // --- The shop panel -------------------------------------------------------------------

  private openShop(slot: HangarSlot): void {
    this.shopSlot = slot;
    const items = this.shopItems(slot);
    // Remember what's NEW (for a tag on its card), then mark it all as seen: no more NEW badge on the slot
    this.shopNew = new Set(
      items.filter((item) => item.price > 0 && this.isOpen(item) && !this.profile.shopSeen.includes(item.id)).map((item) => item.id),
    );
    for (const item of items) {
      if (this.isOpen(item) && !this.profile.shopSeen.includes(item.id)) this.profile.shopSeen.push(item.id);
    }
    commit();
    // Open on the page with something NEW, or else the page with the part you have now
    const perPage = this.cardsPerPage(slot);
    const firstNew = items.findIndex((item) => this.shopNew.has(item.id));
    const equipped = items.findIndex((item) => item.id === this.profile.loadout[slot]);
    const show = firstNew >= 0 ? firstNew : Math.max(0, equipped);
    this.shopPage = Math.floor(show / perPage);
    this.drawShop();
    this.tips.once(this.profile, 'garage'); // the first time any shop opens (pilots from before the garage hear it too)
  }

  /** Where the first card goes: lower when the power level panel is showing. */
  private cardsTop(slot: HangarSlot): number {
    const power = (slot === 'nose' || slot === 'tail') && this.profile.loadout[slot] !== null;
    const taller = (this.card.h - CARD_LOOKS.ipad.h) / 2; // a phone's taller cards start a bit lower (0 on an iPad)
    return pinTop(this.m, power ? 365 : 215) + taller;
  }

  /** How many cards fit on one page of this slot's shop. */
  private cardsPerPage(slot: HangarSlot): number {
    const lowest = pinBottom(this.m, CARDS_BOTTOM) - this.card.h / 2;
    return Math.floor((lowest - this.cardsTop(slot)) / this.card.step) + 1;
  }

  private closeShop(): void {
    for (const obj of this.shop) obj.destroy();
    this.shop = [];
    this.shopSlot = null;
    this.confirm = null;
    this.drawMain();
  }

  private drawShop(): void {
    for (const obj of this.shop) obj.destroy();
    this.shop = [];
    this.confirm = null;
    const slot = this.shopSlot!;
    const keep = <T extends Phaser.GameObjects.GameObject>(obj: T): T => {
      this.shop.push(obj);
      return obj;
    };
    const p = this.profile;
    const cx = GAME_W / 2;

    // Cover the Hangar behind, and swallow taps
    keep(coverScreen(this, 0x1a1424, 1).setInteractive().setDepth(300));
    const depth = 301;
    const barY = pinTop(this.m, 60);
    keep(fitImage(addArt(this, 60, barY, SLOT_ICONS[slot]), 64).setDepth(depth));
    keep(addText(this, 104, barY, SLOT_NAMES[slot], 42, '#FFD277').setOrigin(0, 0.5).setDepth(depth));
    keep(addArt(this, GAME_W - 210, barY, 'hud-scrap').setDepth(depth));
    keep(addText(this, GAME_W - 30, barY, p.scrap.toLocaleString('en-US'), 32, '#FFD277').setOrigin(1, 0.5).setDepth(depth));

    // Power levels, for the Nose Cannon and Tail Gun
    if ((slot === 'nose' || slot === 'tail') && p.loadout[slot]) {
      const weapon = slot === 'nose' ? getNoseCannon(p.loadout.nose) : getTailGun(p.loadout.tail!);
      this.powerSection(slot, weapon, pinTop(this.m, 205), depth, keep);
    }

    // One card per part, a page at a time
    const items = this.shopItems(slot);
    const perPage = this.cardsPerPage(slot);
    const pages = Math.ceil(items.length / perPage);
    this.shopPage = Math.min(this.shopPage, pages - 1);
    let y = this.cardsTop(slot);
    for (const item of items.slice(this.shopPage * perPage, (this.shopPage + 1) * perPage)) {
      this.itemCard(slot, item, y, depth, keep);
      y += this.card.step;
    }

    keep(new Button(this, cx, pinBottom(this.m, 960), 'Done', () => this.closeShop(), { width: 300, height: 84, size: 34, depth }).container);
    if (pages > 1) this.pageButtons(pages, depth, keep);
  }

  /** "Page 1 of 2" under the title, and < > buttons beside Done. */
  private pageButtons(pages: number, depth: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    keep(addText(this, 104, pinTop(this.m, 102), `Page ${this.shopPage + 1} of ${pages}`, 20, '#B9AECB').setOrigin(0, 0.5).setDepth(depth));
    const turn = (step: number) => {
      this.shopPage = Phaser.Math.Clamp(this.shopPage + step, 0, pages - 1);
      playSound(this, 'sfx-ui-tap');
      this.drawShop();
    };
    const opts = { width: 150, height: 84, size: 40, depth };
    const y = pinBottom(this.m, 960);
    keep(new Button(this, 110, y, '<', () => turn(-1), opts).setEnabled(this.shopPage > 0).container);
    keep(new Button(this, GAME_W - 110, y, '>', () => turn(1), opts).setEnabled(this.shopPage < pages - 1).container);
  }

  private powerSection(
    slot: WeaponSlot,
    weapon: PoweredWeapon,
    y: number,
    depth: number,
    keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T,
  ): number {
    const p = this.profile;
    const cx = GAME_W / 2;
    const level = p.loadout[slot === 'nose' ? 'noseLevel' : 'tailLevel'];
    keep(box(this, cx, y, 700, 140, PALETTE.canopy, 0x10302f).setDepth(depth));
    const cost = nextPowerCost(p, slot, weapon, this.priceMult);
    // Warn BEFORE buying a power level the Power Core can't run (it would stall in a level)
    const tooHungry = cost !== null && this.energyUse({ slot, level: level + 1 }).color === 'red';
    const title = `${weapon.name}: power ${level} / ${MAX_POWER}`;
    if (tooHungry) {
      // Title on the left, the warning on the right, both on the top line of the panel
      keep(addText(this, cx - 330, y - 46, title, 24, '#8FF3FF').setOrigin(0, 0.5).setDepth(depth));
      keep(addText(this, cx + 330, y - 46, 'Next power: too hungry!', 20, '#FF9F8F').setOrigin(1, 0.5).setDepth(depth));
    } else {
      keep(addText(this, cx, y - 46, title, 26, '#8FF3FF').setDepth(depth));
    }
    const g = keep(this.add.graphics().setDepth(depth));
    for (let i = 0; i < MAX_POWER; i++) {
      g.fillStyle(i < level ? PALETTE.playerShot : 0x24484c, 1).fillRoundedRect(cx - 11 * 15 + i * 30, y - 22, 24, 20, 4);
    }
    // Power levels belong to the gun, so say so: swapping guns never loses them
    // (short, so it fits on two lines even with the bigger phone letters)
    const note = addText(this, cx - 330, y + 36, 'Each gun keeps its own power.', 19, '#B9AECB');
    keep(note.setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(310).setDepth(depth));
    const buyBtn = new Button(this, cx + 170, y + 36, cost === null ? 'Max power!' : `Power up ${cost}`, () => this.act(buyPowerLevel(p, slot, weapon, this.priceMult)), {
      width: 320,
      height: 58,
      size: 22,
      style: 'go',
      depth,
    });
    buyBtn.setEnabled(cost !== null && p.scrap >= cost);
    keep(buyBtn.container);
    return y + 70;
  }

  private itemCard(slot: HangarSlot, item: Item, y: number, depth: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const p = this.profile;
    const cx = GAME_W / 2;
    const w = 700;
    const look = this.card;
    const h = look.h;
    const onShip = p.loadout[slot] === item.id;
    const owned = ownsPart(p, item);
    const unlocked = this.isOpen(item);
    const edge = !unlocked ? CARD_EDGES.locked : onShip ? CARD_EDGES.onShip : owned ? CARD_EDGES.owned : CARD_EDGES.forSale;

    keep(box(this, cx, y, w, h, edge).setDepth(depth));
    const icon = keep(fitImage(addArt(this, cx - w / 2 + 70, y, item.icon), 104).setDepth(depth));
    if (!unlocked) icon.setTint(0x333333);
    const name = keep(addText(this, cx - w / 2 + 136, y + look.nameY, item.name, 28, unlocked ? '#FFFFFF' : '#7D7290').setOrigin(0, 0.5).setDepth(depth));
    // Supernova's parts wear a gold tag
    if (isSupernovaPart(item)) keep(addText(this, name.x + name.width + 12, y + look.nameY, 'SUPERNOVA', 16, '#FFD277').setOrigin(0, 0.5).setDepth(depth));

    if (!unlocked) {
      keep(addText(this, cx - w / 2 + 136, y + 4, this.lockedText(item), 20, '#B9AECB').setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(330).setDepth(depth));
    } else {
      const blurb = addText(this, cx - w / 2 + 136, y + look.blurbY, item.blurb, 19, '#E8DCCB').setAlign('left').setWordWrapWidth(look.blurbFromTop ? 350 : 330);
      keep(blurb.setOrigin(0, look.blurbFromTop ? 0 : 0.5).setDepth(depth));
      this.statPips(item, cx - w / 2 + 136, y + look.statY, depth, keep);
      // Wingbots have their own little battery: say so, so nobody thinks they eat energy
      if (item.slot === 'wing') keep(addText(this, cx - w / 2 + look.wingNoteX, y + look.statY, 'Uses no energy!', 16, '#9BE27A').setOrigin(0, 0.5).setDepth(depth));
    }

    // The button on the right (a little higher on a phone, so the stats fit underneath),
    // a word above it (Equipped, Owned or NEW!) and a note under it
    const bx = cx + w / 2 - 105;
    const by = y + look.buttonY;
    const opts = { width: 190, height: 64, size: 22, depth };
    const above = (words: string, color: string) => keep(addText(this, bx, by - 50, words, 18, color).setDepth(depth));
    const below = (words: string, color: string) => keep(addText(this, bx, by + look.noteY, words, 18, color).setDepth(depth));
    const gunPower = slot === 'nose' || slot === 'tail' ? `Power ${gunLevel(p, slot, item.id)}` : null;

    if (!unlocked) {
      keep(new Button(this, bx, by, 'Locked', () => {}, { ...opts, style: 'locked' }).setEnabled(false).container);
      return;
    }
    if (onShip) {
      // On the ship. The Tail Gun and Wingbots can come off (they stay in the garage).
      if (REQUIRED.includes(slot)) keep(new Button(this, bx, by, 'Equipped', () => {}, { ...opts, style: 'quiet' }).container);
      else keep(new Button(this, bx, by, 'Take off', () => this.act(unequipItem(p, slot), 'off'), { ...opts, style: 'quiet' }).container);
      above('Equipped', '#FFD277');
      if (gunPower) below(gunPower, '#8FF3FF');
      return;
    }
    if (owned) {
      // In the garage: one tap bolts it on, for free
      keep(new Button(this, bx, by, 'Equip (free)', () => this.act(equipItem(p, slot, item), 'equip'), { ...opts, style: 'go' }).container);
      above('Owned', '#9BE27A');
      const otherWing = slot === 'wingL' ? 'wingR' : slot === 'wingR' ? 'wingL' : null;
      if (gunPower) below(gunPower, '#8FF3FF');
      else if (otherWing && p.loadout[otherWing] === item.id) below(otherWing === 'wingL' ? 'On left wing' : 'On right wing', '#B9AECB');
      return;
    }
    // For sale: two taps to buy, so a slip of the finger can't spend scrap
    if (this.shopNew.has(item.id)) above('NEW!', '#FFD277');
    const cost = shopPrice(item.price, this.priceMult);
    const canAfford = p.scrap >= cost;
    const buy: Button = new Button(this, bx, by, `Buy ${cost}`, () => this.confirmThen(buy, () => buyItem(p, slot, item, this.priceMult)), {
      ...opts,
      style: 'normal',
    });
    buy.setEnabled(canAfford);
    keep(buy.container);
    if (!canAfford) below(`Need ${cost - p.scrap} more`, '#FF9F8F');
  }

  /** Two or three little stat bars, so kids can compare parts at a glance. */
  private statPips(item: Item, x: number, y: number, depth: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const stats = statsFor(item);
    const g = keep(this.add.graphics().setDepth(depth));
    stats.forEach(([label, value, max], i) => {
      const sx = x + i * this.card.statStep;
      const words = keep(addText(this, sx, y, label, 16, '#B9AECB').setOrigin(0, 0.5).setDepth(depth));
      // On a phone the words are bigger, so long ones like "Recharge" push their pips along
      const pipsX = sx + (isSmallScreen() ? Math.max(this.card.pipsAt, words.width + 10) : this.card.pipsAt);
      const pips = Math.max(1, Math.round((value / max) * 5));
      for (let k = 0; k < 5; k++) g.fillStyle(k < pips ? PALETTE.heroEnamel : 0x3a2f4a, 1).fillRoundedRect(pipsX + k * 18, y - 7, 14, 14, 3);
    });
  }

  // --- Buying and swapping ---------------------------------------------------------------

  /** Buying takes two taps, so a slip of the finger can't spend scrap. (Swapping is free, so it takes one.) */
  private confirmThen(button: Button, action: () => ShopResult): void {
    if (this.confirm?.button === button) {
      this.confirm.timer?.remove();
      this.confirm = null;
      this.act(action(), 'buy');
      return;
    }
    if (this.confirm) this.resetConfirm();
    const label = (button.container.list[1] as Phaser.GameObjects.Text).text;
    button.setLabel('Sure? Tap!');
    this.confirm = { button, label, timer: this.time.delayedCall(2500, () => this.resetConfirm()) };
  }

  private resetConfirm(): void {
    if (!this.confirm) return;
    this.confirm.button.setLabel(this.confirm.label);
    this.confirm.timer?.remove();
    this.confirm = null;
  }

  /** After buying, swapping ('equip') or taking a part off ('off'): sounds, the droid, and a fresh shop. */
  private act(result: ShopResult, kind: 'buy' | 'equip' | 'off' = 'buy'): void {
    if (!result.ok) {
      playSound(this, 'sfx-ui-error');
      if (result.reason === 'scrap') this.tips.say('Not enough scrap yet. Time to fly!', { mood: 'worried' });
      return;
    }
    playSound(this, kind === 'off' ? 'sfx-ui-sell' : 'sfx-ui-buy');
    commit();
    const lookNow = shipLookOf(this.profile);
    if (lookNow > this.lastLook) {
      playSound(this, 'sfx-level-clear');
      this.tips.say(LOOK_QUIPS[lookNow - 2], { mood: 'happy' });
    } else if (kind === 'buy' && Math.random() < 0.5) {
      this.tips.say(Phaser.Utils.Array.GetRandom(QUIPS));
    } else if (kind === 'equip' && Math.random() < 0.3) {
      this.tips.say(Phaser.Utils.Array.GetRandom(SWAP_QUIPS));
    }
    this.lastLook = lookNow;

    // Warn when the Power Core can't keep up any more
    const now = this.energyUse().color;
    if (now === 'red' && this.lastMeter !== 'red') this.tips.say(TIPS.energyRed, { mood: 'worried' });
    this.lastMeter = now;

    this.scrapText.setText(this.profile.scrap.toLocaleString('en-US'));
    this.drawShop();
  }
}

/**
 * [label, value, biggest value in the shop] for each stat shown on a card.
 * The biggest values are worked out from the part lists, so new parts fit in.
 *
 * Power climbs a LOT from Rustfall to the Far Rift (each world's gear is about
 * half again as strong), so Power pips count the square root: otherwise every
 * early part would show just one pip. Energy shows what a gun needs at power 11,
 * where later worlds' guns need bigger Power Cores.
 */
function statsFor(item: Item): [string, number, number][] {
  const drain = (w: WeaponStats) => w.fireRate * w.energyPerShot;
  const most = (values: number[]) => Math.max(...values);
  switch (item.slot) {
    case 'hull':
      return [['Armor', item.armor, most(HULLS.map((h) => h.armor))], ['Speed', item.speed, most(HULLS.map((h) => h.speed))]];
    case 'nose':
      return [
        ['Power', Math.sqrt(gunDamage(item.levels[0])), Math.sqrt(most(NOSE_CANNONS.map((n) => gunDamage(n.levels[0]))))],
        ['Energy', drain(item.levels[10]), most(NOSE_CANNONS.map((n) => drain(n.levels[10])))],
      ];
    case 'tail':
      return [
        ['Power', Math.sqrt(tailDamage(item, 1)), Math.sqrt(most(TAIL_GUNS.map((t) => tailDamage(t, 1))))],
        ['Energy', drain(item.modes[0].levels[10]), most(TAIL_GUNS.map((t) => drain(t.modes[0].levels[10])))],
      ];
    case 'shield':
      return [['Size', item.capacity, most(SHIELD_CORES.map((c) => c.capacity))], ['Recharge', item.rechargePerSec, most(SHIELD_CORES.map((c) => c.rechargePerSec))]];
    case 'power':
      return [['Energy', item.outputPerSec, most(POWER_CORES.map((c) => c.outputPerSec))], ['Battery', item.capacity, most(POWER_CORES.map((c) => c.capacity))]];
    case 'wing':
      return [['Power', Math.sqrt(wingDamage(item.behavior)), Math.sqrt(most(WINGBOTS.map((w) => wingDamage(w.behavior))))]];
  }
}
