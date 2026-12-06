/**
 * THE ENDLESS GATE: a swirly warp ring on the galaxy map. Tap it to open
 * Endless mode (src/scenes/EndlessScene.ts).
 *
 * It only shows once the pilot has the true ending (Static Prime beaten),
 * and never while flying with a co-pilot (Endless runs are solo).
 *
 * It finds an empty patch of sky between the planets (the rule is in
 * src/systems/endlessGate.ts). With Supernova off, the top right corner is
 * empty (that's where the Far Rift goes in Supernova), so the gate sits there.
 * With Supernova on, it sits at the top in the middle instead.
 * The ring is on the left and its words are beside it, so it fits in a
 * short gap between planets.
 * Then it adds its space to the map's list of labels, so the flight path's
 * dots and the Ready badges keep out of its way.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { playSound } from '../game/audio';
import { coop } from '../game/coop/coopSession';
import { activeProfile } from '../game/session';
import { endlessOpen } from '../systems/endless';
import { freeGateSpot, type Box, type Disc, type Spot } from '../systems/endlessGate';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { addText } from './widgets';

/** How big the ring is (a planet is 64). */
const RING = 40;

/** The ring's swirl colors: cyan, pink and gold. */
const SWIRL = [0x8ff3ff, 0xff8fd8, 0xffd277];

/**
 * Draws the gate if this pilot has Endless. `labels` is the galaxy map's list
 * of written-on spaces, and `planets` are where the planets are.
 */
export function drawEndlessGate(scene: Phaser.Scene, m: MenuLayout, labels: Phaser.Geom.Rectangle[], planets: Spot[]): void {
  const p = activeProfile();
  if (!endlessOpen(p) || coop.active) return;

  // The words beside the ring, made first so we know how much room they need
  const name = addText(scene, 0, 0, 'Endless', 30, '#FFFFFF').setOrigin(0, 0.5);
  const sub = addText(scene, 0, 0, p.endless.runs === 0 ? 'New! Fly forever' : `Best: ${p.endless.best.toLocaleString('en-US')}`, 18, '#B9AECB').setOrigin(0, 0.5);
  const ringW = (RING + 8) * 2;
  const w = ringW + 12 + Math.max(name.width, sub.width) + 8;
  const h = ringW;
  const boxAt = (s: Spot): Box => ({ x: s.x - w / 2, y: s.y - h / 2, w, h }); // a spot is the gate's middle

  // Where it goes: the Far Rift's corner (empty with Supernova off), the top middle, or the bottom right
  const tries: Spot[] = [
    { x: Math.round(GAME_W * 0.8) - 10, y: spread(m, 215) },
    { x: Math.round(GAME_W * 0.48), y: spread(m, 215) },
    { x: GAME_W - w / 2 - 8, y: pinBottom(m, 900) },
  ];
  const area: Box = { x: 4, y: pinTop(m, 150), w: GAME_W - 8, h: pinBottom(m, 935) - pinTop(m, 150) }; // under the title, above the message line
  const taken: Box[] = labels.map((r) => ({ x: r.x, y: r.y, w: r.width, h: r.height }));
  const discs: Disc[] = planets.map((s) => ({ x: s.x, y: s.y, r: 64 + 8 }));
  const box = boxAt(freeGateSpot(tries, boxAt, area, taken, discs));

  // The ring: a dark hole with three swirls spinning round in it
  const rx = box.x + ringW / 2;
  const ry = box.y + h / 2;
  scene.add.circle(rx, ry, RING + 8, SWIRL[0], 0.14);
  scene.add.circle(rx, ry, RING + 3, 0x2a1f3a);
  scene.add.circle(rx, ry, RING, 0x150f22).setStrokeStyle(4, SWIRL[2]);
  const swirl = scene.add.graphics({ x: rx, y: ry });
  SWIRL.forEach((color, i) => {
    const r = RING - 9 - i * 8;
    swirl.lineStyle(5, color, 0.9);
    for (let arm = 0; arm < 2; arm++) {
      const start = i * 0.9 + arm * Math.PI;
      swirl.beginPath().arc(0, 0, r, start, start + 2, false).strokePath();
    }
  });
  scene.tweens.add({ targets: swirl, angle: 360, duration: 4000, repeat: -1 });
  const spark = scene.add.star(rx, ry, 4, 3, 9, 0xffffff);
  scene.tweens.add({ targets: spark, scale: 1.5, alpha: 0.6, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

  const textX = box.x + ringW + 12;
  name.setPosition(textX, ry - sub.height / 2 - 2);
  sub.setPosition(textX, ry + name.height / 2 + 2);
  labels.push(new Phaser.Geom.Rectangle(box.x, box.y, box.w, box.h));

  // Tap anywhere on the gate or its words
  const zone = scene.add.zone(box.x + box.w / 2, box.y + box.h / 2, box.w, box.h).setInteractive({ useHandCursor: true });
  zone.on('pointerup', () => {
    playSound(scene, 'sfx-ui-tap');
    scene.scene.start('Endless');
  });
}
