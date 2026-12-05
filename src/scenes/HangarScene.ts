/**
 * THE HANGAR: your ship on the workbench, its seven slots, and the shop.
 *
 *  - Tap a slot to open its shop: buy parts, sell parts, buy power levels.
 *    If a slot has more parts than fit, the shop has pages (the < and > buttons).
 *  - Tap Paint (beside the Hull) for the Paint Shop: paint jobs and stickers
 *    (src/scenes/PaintShop.ts).
 *  - The energy meter shows if your Power Core can keep up with your guns
 *    and shield (green = plenty, yellow = just enough, red = guns slow down).
 *  - "Fly!" goes to the mission list.
 *
 * The shop rules (prices, trade-ins, refunds) live in src/systems/hangar.ts.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { DIFFICULTY } from '../data/difficulty';
import { itemsFor } from '../data/items';
import { avatarPortrait } from '../data/names';
import { PALETTE } from '../data/palette';
import { getHull, getItem, getLevel, getNoseCannon, getPowerCore, getShieldCore, getTailGun, getWingbot } from '../data/registry';
import type { Item, PoweredWeapon, WeaponStats, WingBehavior } from '../data/types';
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
  itemSlotFor,
  MAX_POWER,
  nextPowerCost,
  powerSellValue,
  sellItem,
  sellPowerLevel,
  tradeInValue,
  REQUIRED,
  SLOTS,
  type HangarSlot,
  type ShopResult,
  type WeaponSlot,
} from '../systems/hangar';
import { isUnlocked } from '../systems/unlocks';
import { wornDecal, wornPaint } from '../systems/cosmetics';
import type { Profile } from '../systems/save';
import { DroidTips, TIPS } from '../ui/DroidTips';
import { addText, box, Button, fitImage } from '../ui/widgets';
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
/** Shop cards: how far apart they are, and the lowest a card may reach (above the Done button). */
const CARD_H = 140;
const CARD_STEP = 150;
const CARD_HALF = CARD_H / 2;
const CARDS_BOTTOM = 905;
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
  private confirm: { button: Button; label: string; timer?: Phaser.Time.TimerEvent } | null = null;
  private ship: ShipModel | null = null;
  private paintShop: PaintShop | null = null; // the Paint Shop panel, when it's open
  private bob = 0;

  constructor() {
    super('Hangar');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt(true));
  }

  create(): void {
    setupCamera(this);
    this.profile = activeProfile();
    this.priceMult = DIFFICULTY[this.profile.difficulty].priceMult;
    this.main = [];
    this.shop = [];
    this.shopSlot = null;
    this.confirm = null;
    this.paintShop = null;
    drawMenuBackground(this, true);
    music.duck(false);
    music.play(this, 'hangar');

    // --- Top bar: back, pilot, scrap
    new Button(this, 90, 52, '< Pilots', () => this.scene.start('Pilots'), { width: 150, height: 60, size: 22, style: 'quiet' });
    fitImage(addArt(this, 210, 52, avatarPortrait(this.profile.avatar)), 64);
    addText(this, 252, 52, this.profile.name, 30).setOrigin(0, 0.5);
    addArt(this, GAME_W - 210, 52, 'hud-scrap');
    this.scrapText = addText(this, GAME_W - 30, 52, '', 34, '#FFD277').setOrigin(1, 0.5);

    new Button(this, GAME_W / 2, 952, 'Fly!', () => this.scene.start('Missions'), { width: 420, height: 100, size: 46, style: 'go' });

    this.tips = new DroidTips(this, 150); // over the top of the workbench, clear of the slots
    this.lastMeter = this.energyUse().color;
    this.lastLook = shipLookOf(this.profile);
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
      this.ship.setPosition(GAME_W / 2, 234 + Math.sin(this.bob * 2.2) * 7);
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
    keep(this.add.ellipse(cx, 352, 330, 70, 0x000000, 0.3));
    this.ship?.destroy();
    this.ship = new ShipModel(
      this,
      cx,
      240,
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
    (['wingL', 'wingR'] as const).forEach((slot, i) => {
      const id = p.loadout[slot];
      if (!id) return;
      const bot = keep(fitImage(addArt(this, cx + (i === 0 ? -150 : 150), 270, getWingbot(id).sprite), 90));
      this.tweens.add({ targets: bot, y: 256, duration: 1100 + i * 200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    });

    // Energy meter: the guns' part, then the shield's part on the end
    const meter = this.energyUse();
    const meterW = 420;
    const left = cx - meterW / 2;
    const width = (share: number) => meterW * Math.min(1, share / 1.5); // the bar's right end is 150%
    keep(addText(this, cx, 395, 'Energy use', 22, '#E8DCCB'));
    const g = keep(this.add.graphics());
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(left - 4, 414, meterW + 8, 30, 12);
    g.fillStyle(0x3a2f4a, 1).fillRoundedRect(left, 418, meterW, 22, 9);
    const gunsW = Math.max(16, width(meter.guns));
    const totalW = Math.max(gunsW, width(meter.total));
    if (totalW > gunsW) g.fillStyle(SHIELD_BLUE, 1).fillRoundedRect(left, 418, totalW, 22, 9);
    g.fillStyle(METER_COLORS[meter.color], 1).fillRoundedRect(left, 418, gunsW, 22, 9);
    // A tick where 100% is
    g.fillStyle(0xffffff, 1).fillRect(left + meterW / 1.5 - 1, 410, 3, 38);
    const words = `${Math.round(meter.total * 100)}%  ${METER_WORDS[meter.color]}`;
    keep(addText(this, cx, 466, words, 20, meter.color === 'red' ? '#FF9F8F' : '#E8DCCB'));

    // The seven slots, in two columns
    SLOTS.forEach((slot, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = slot === 'hull' ? cx : cx + (col === 0 ? -178 : 178);
      const y = 540 + row * 96;
      this.slotTile(slot, x, y, keep);
    });
    this.paintTile(keep);
  }

  /** The Paint Shop tile, to the right of the Hull: paint jobs and stickers. */
  private paintTile(keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    // Same row as the Hull (y 828), lined up with the right-hand column's right edge
    const w = 164;
    const h = 86;
    const tile = keep(this.add.container(652, 828, [box(this, 0, 0, w, h, PALETTE.heroEnamel)]));
    tile.add(paintBlob(this, -w / 2 + 36, 0, wornPaint(this.profile.loadout).color, 20));
    tile.add(addText(this, -w / 2 + 66, -14, 'Paint', 26).setOrigin(0, 0.5));
    tile.add(addText(this, -w / 2 + 66, 16, 'Stickers', 18, '#B9AECB').setOrigin(0, 0.5));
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
    const h = 86;
    const id = p.loadout[slot];
    const tile = keep(this.add.container(x, y, [box(this, 0, 0, w, h, id ? PALETTE.heroEnamel : 0x5a4e72)]));
    tile.add(fitImage(addArt(this, -w / 2 + 44, 0, SLOT_ICONS[slot]), 58));
    tile.add(addText(this, -w / 2 + 84, -20, SLOT_NAMES[slot], 18, '#B9AECB').setOrigin(0, 0.5));
    tile.add(addText(this, -w / 2 + 84, 12, id ? getItem(id).name : 'Empty', 26, id ? '#FFFFFF' : '#7D7290').setOrigin(0, 0.5));
    if (slot === 'nose' || slot === 'tail') {
      if (id) tile.add(addText(this, w / 2 - 18, -20, `Power ${p.loadout[slot === 'nose' ? 'noseLevel' : 'tailLevel']}`, 18, '#8FF3FF').setOrigin(1, 0.5));
    }
    if (this.hasNew(slot)) {
      const badgeBg = this.add.graphics().fillStyle(PALETTE.outline, 1).fillRoundedRect(-33, -15, 66, 30, 10);
      badgeBg.fillStyle(PALETTE.supernovaGold, 1).fillRoundedRect(-30, -12, 60, 24, 8);
      const badge = this.add.container(w / 2 - 44, 20, [badgeBg, addText(this, 0, 0, 'NEW', 18)]);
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
    const y = 112;
    keep(addText(this, 40, y, 'Ship look', 20, '#E8DCCB').setOrigin(0, 0.5));
    for (let i = 0; i < 4; i++) {
      keep(this.add.star(150 + i * 30, y, 5, 6, 13, i < look ? PALETTE.supernovaGold : 0x3a2f4a).setStrokeStyle(3, PALETTE.outline));
    }
    const words = next === null ? 'Top look! Maximum cool.' : `${Math.ceil(((next - value) * this.priceMult) / 5) * 5} more scrap of parts for a cooler look`;
    keep(addText(this, 270, y, words, 18, next === null ? '#FFD277' : '#B9AECB').setOrigin(0, 0.5));
  }

  /** True if this slot's shop has a part the pilot hasn't looked at yet. */
  private hasNew(slot: HangarSlot): boolean {
    return itemsFor(itemSlotFor(slot)).some(
      (item) => item.price > 0 && isUnlocked(item.unlock, this.profile.campaign) && !this.profile.shopSeen.includes(item.id),
    );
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
    const items = itemsFor(itemSlotFor(slot));
    // Remember what's NEW (for a tag on its card), then mark it all as seen: no more NEW badge on the slot
    this.shopNew = new Set(
      items.filter((item) => item.price > 0 && isUnlocked(item.unlock, this.profile.campaign) && !this.profile.shopSeen.includes(item.id)).map((item) => item.id),
    );
    for (const item of items) {
      if (isUnlocked(item.unlock, this.profile.campaign) && !this.profile.shopSeen.includes(item.id)) this.profile.shopSeen.push(item.id);
    }
    commit();
    // Open on the page with something NEW, or else the page with the part you have now
    const perPage = this.cardsPerPage(slot);
    const firstNew = items.findIndex((item) => this.shopNew.has(item.id));
    const equipped = items.findIndex((item) => item.id === this.profile.loadout[slot]);
    const show = firstNew >= 0 ? firstNew : Math.max(0, equipped);
    this.shopPage = Math.floor(show / perPage);
    this.drawShop();
  }

  /** Where the first card goes: lower when the power level panel is showing. */
  private cardsTop(slot: HangarSlot): number {
    const power = (slot === 'nose' || slot === 'tail') && this.profile.loadout[slot] !== null;
    return power ? 365 : 215;
  }

  /** How many cards fit on one page of this slot's shop. */
  private cardsPerPage(slot: HangarSlot): number {
    return Math.floor((CARDS_BOTTOM - CARD_HALF - this.cardsTop(slot)) / CARD_STEP) + 1;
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
    keep(this.add.rectangle(cx, GAME_H / 2, GAME_W, GAME_H, 0x1a1424, 1).setInteractive().setDepth(300));
    const depth = 301;
    keep(fitImage(addArt(this, 60, 60, SLOT_ICONS[slot]), 64).setDepth(depth));
    keep(addText(this, 104, 60, SLOT_NAMES[slot], 42, '#FFD277').setOrigin(0, 0.5).setDepth(depth));
    keep(addArt(this, GAME_W - 210, 60, 'hud-scrap').setDepth(depth));
    keep(addText(this, GAME_W - 30, 60, p.scrap.toLocaleString('en-US'), 32, '#FFD277').setOrigin(1, 0.5).setDepth(depth));

    // Power levels, for the Nose Cannon and Tail Gun
    if ((slot === 'nose' || slot === 'tail') && p.loadout[slot]) {
      const weapon = slot === 'nose' ? getNoseCannon(p.loadout.nose) : getTailGun(p.loadout.tail!);
      this.powerSection(slot, weapon, 205, depth, keep);
    }

    // One card per part, a page at a time
    const items = itemsFor(itemSlotFor(slot));
    const perPage = this.cardsPerPage(slot);
    const pages = Math.ceil(items.length / perPage);
    this.shopPage = Math.min(this.shopPage, pages - 1);
    let y = this.cardsTop(slot);
    for (const item of items.slice(this.shopPage * perPage, (this.shopPage + 1) * perPage)) {
      this.itemCard(slot, item, y, depth, keep);
      y += CARD_STEP;
    }

    keep(new Button(this, cx, 960, 'Done', () => this.closeShop(), { width: 300, height: 84, size: 34, depth }).container);
    if (pages > 1) this.pageButtons(pages, depth, keep);
  }

  /** "Page 1 of 2" under the title, and < > buttons beside Done. */
  private pageButtons(pages: number, depth: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    keep(addText(this, 104, 102, `Page ${this.shopPage + 1} of ${pages}`, 20, '#B9AECB').setOrigin(0, 0.5).setDepth(depth));
    const turn = (step: number) => {
      this.shopPage = Phaser.Math.Clamp(this.shopPage + step, 0, pages - 1);
      playSound(this, 'sfx-ui-tap');
      this.drawShop();
    };
    const opts = { width: 150, height: 84, size: 40, depth };
    keep(new Button(this, 110, 960, '<', () => turn(-1), opts).setEnabled(this.shopPage > 0).container);
    keep(new Button(this, GAME_W - 110, 960, '>', () => turn(1), opts).setEnabled(this.shopPage < pages - 1).container);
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
    const sell = powerSellValue(p, slot);
    const sellBtn = new Button(this, cx - 170, y + 36, sell === null ? 'Power down' : `Power down +${sell}`, () => this.confirmThen(sellBtn, () => sellPowerLevel(p, slot), 'sell'), {
      width: 320,
      height: 58,
      size: 22,
      style: 'danger',
      depth,
    });
    sellBtn.setEnabled(sell !== null);
    keep(sellBtn.container);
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
    const h = CARD_H;
    const owned = p.loadout[slot] === item.id;
    const unlocked = isUnlocked(item.unlock, p.campaign);

    keep(box(this, cx, y, w, h, owned ? PALETTE.supernovaGold : unlocked ? PALETTE.heroEnamel : 0x4a4058).setDepth(depth));
    const icon = keep(fitImage(addArt(this, cx - w / 2 + 70, y, item.icon), 104).setDepth(depth));
    if (!unlocked) icon.setTint(0x333333);
    keep(addText(this, cx - w / 2 + 136, y - 46, item.name, 28, unlocked ? '#FFFFFF' : '#7D7290').setOrigin(0, 0.5).setDepth(depth));

    if (!unlocked) {
      const level = item.unlock.kind === 'level' ? getLevel(item.unlock.level).name : '';
      keep(addText(this, cx - w / 2 + 136, y + 4, `Locked. Clear ${level} to unlock!`, 20, '#B9AECB').setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(330).setDepth(depth));
    } else {
      keep(addText(this, cx - w / 2 + 136, y - 8, item.blurb, 19, '#E8DCCB').setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(330).setDepth(depth));
      this.statPips(item, cx - w / 2 + 136, y + 40, depth, keep);
      // Wingbots have their own little battery: say so, so nobody thinks they eat energy
      if (item.slot === 'wing') keep(addText(this, cx - w / 2 + 316, y + 40, 'Uses no energy!', 16, '#9BE27A').setOrigin(0, 0.5).setDepth(depth));
    }

    // The button on the right
    const bx = cx + w / 2 - 105;
    const opts = { width: 190, height: 64, size: 22, depth };
    if (!unlocked) {
      keep(new Button(this, bx, y, 'Locked', () => {}, { ...opts, style: 'locked' }).setEnabled(false).container);
      return;
    }
    if (owned) {
      if (REQUIRED.includes(slot)) {
        keep(new Button(this, bx, y, 'Equipped', () => {}, { ...opts, style: 'quiet' }).container);
      } else {
        const back = tradeInValue(p, slot);
        const sell: Button = new Button(this, bx, y, `Sell +${back}`, () => this.confirmThen(sell, () => sellItem(p, slot), 'sell'), { ...opts, style: 'danger' });
        keep(sell.container);
        keep(addText(this, bx, y - 50, 'Equipped', 18, '#FFD277').setDepth(depth));
      }
      return;
    }
    if (this.shopNew.has(item.id)) keep(addText(this, bx, y - 52, 'NEW!', 20, '#FFD277').setDepth(depth));
    const cost = shopPrice(item.price, this.priceMult);
    const tradeIn = p.loadout[slot] ? tradeInValue(p, slot) : 0;
    const canAfford = p.scrap + tradeIn >= cost;
    const buy: Button = new Button(this, bx, y, cost === 0 ? 'Swap (free)' : `Buy ${cost}`, () => this.confirmThen(buy, () => buyItem(p, slot, item, this.priceMult), 'buy'), {
      ...opts,
      style: 'go',
    });
    buy.setEnabled(canAfford);
    keep(buy.container);
    if (tradeIn > 0) keep(addText(this, bx, y + 50, `Trade-in +${tradeIn}`, 18, '#9BE27A').setDepth(depth));
    else if (!canAfford) keep(addText(this, bx, y + 50, `Need ${cost - p.scrap} more`, 18, '#FF9F8F').setDepth(depth));
  }

  /** Two or three little stat bars, so kids can compare parts at a glance. */
  private statPips(item: Item, x: number, y: number, depth: number, keep: <T extends Phaser.GameObjects.GameObject>(o: T) => T): void {
    const stats = statsFor(item);
    const g = keep(this.add.graphics().setDepth(depth));
    stats.forEach(([label, value, max], i) => {
      const sx = x + i * 180;
      keep(addText(this, sx, y, label, 16, '#B9AECB').setOrigin(0, 0.5).setDepth(depth));
      const pips = Math.max(1, Math.round((value / max) * 5));
      for (let k = 0; k < 5; k++) g.fillStyle(k < pips ? PALETTE.heroEnamel : 0x3a2f4a, 1).fillRoundedRect(sx + 72 + k * 18, y - 7, 14, 14, 3);
    });
  }

  // --- Buying and selling ---------------------------------------------------------------

  /** Buying and selling take two taps, so a slip of the finger can't spend scrap. */
  private confirmThen(button: Button, action: () => ShopResult, kind: 'buy' | 'sell'): void {
    if (this.confirm?.button === button) {
      this.confirm.timer?.remove();
      this.confirm = null;
      this.act(action(), kind);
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

  private act(result: ShopResult, kind: 'buy' | 'sell' = 'buy'): void {
    if (!result.ok) {
      playSound(this, 'sfx-ui-error');
      if (result.reason === 'scrap') this.tips.say('Not enough scrap yet. Time to fly!', { mood: 'worried' });
      return;
    }
    playSound(this, kind === 'buy' ? 'sfx-ui-buy' : 'sfx-ui-sell');
    commit();
    const lookNow = shipLookOf(this.profile);
    if (lookNow > this.lastLook) {
      playSound(this, 'sfx-level-clear');
      this.tips.say(LOOK_QUIPS[lookNow - 2], { mood: 'happy' });
    } else if (kind === 'buy' && Math.random() < 0.5) {
      this.tips.say(Phaser.Utils.Array.GetRandom(QUIPS));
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

/** [label, value, biggest value in the shop] for each stat shown on a card. */
function statsFor(item: Item): [string, number, number][] {
  const drain = (w: WeaponStats) => w.fireRate * w.energyPerShot;
  switch (item.slot) {
    case 'hull':
      return [['Armor', item.armor, 16], ['Speed', item.speed, 1150]];
    case 'nose':
      return [['Power', dps(item.levels[0]), 22], ['Energy', drain(item.levels[0]), 20]];
    case 'tail':
      return [['Power', dps(item.modes[0].levels[0]), 10], ['Energy', drain(item.modes[0].levels[0]), 10]];
    case 'shield':
      return [['Size', item.capacity, 12], ['Recharge', item.rechargePerSec, 3]];
    case 'power':
      return [['Energy', item.outputPerSec, 56], ['Battery', item.capacity, 100]];
    case 'wing':
      return [['Power', wingPower(item.behavior), 10]];
  }
}

/** Roughly how much damage a gun does in a second, if everything hits. For the shop's Power pips. */
function dps(w: WeaponStats): number {
  if (w.saw) return w.fireRate * w.damage; // a saw: bites per second × damage per bite
  const blast = w.missile?.blastDamage ?? 0; // a missile's boom adds a bit more
  return w.fireRate * w.shots.length * (w.damage + blast) * (w.pierce ?? 1) ** 0.5;
}

/** The same for a Wingbot. */
function wingPower(b: WingBehavior): number {
  switch (b.kind) {
    case 'drone':
      return b.fireRate * b.damage;
    case 'launcher':
      return b.damage / b.fireEvery;
    case 'saw':
      return b.biteRate * b.damage;
    case 'boom':
      return (b.damage + b.missile.blastDamage) / b.fireEvery;
    case 'vee':
      return b.fireRate * b.damage * 2; // two shots in each V
  }
}
