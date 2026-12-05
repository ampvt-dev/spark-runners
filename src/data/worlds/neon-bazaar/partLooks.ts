/**
 * NEON BAZAAR BOSS PARTS, drawn by code until the designer's pictures arrive:
 *   the Mega Register's cash drawer (it shoots out on a chain),
 *   the coin bags that fall and pop (the Register's sale, the Blimp's bargains),
 *   and the Ad-Bot Blimp's side screens (weak points).
 *
 * Only the game loads this (through looks.ts): drawing needs Phaser.
 */
import { type Drawer, type G, type Point, INK, darken, lighten, v } from '../../../game/drawKit';
import { PART_LIGHT, bolt, chainRing } from '../../../game/partKit';
import { NEON_AMBER, NEON_CYAN, NEON_VIOLET, NIGHT, ROOF } from './colors';

const COIN_GOLD = 0xf5c542;
const SACK = 0xc9a26a; // a canvas money sack

/** A cash drawer: a dark box with neon trim, trays of gold coins, and a ring for the chain. */
function drawCashDrawer(g: G, w: number, h: number, ink: number): void {
  chainRing(g, w * 0.5, h * 0.12, w * 0.06);
  g.fillStyle(ROOF).fillRoundedRect(w * 0.1, h * 0.2, w * 0.8, h * 0.62, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, h * 0.2, w * 0.8, h * 0.62, w * 0.06);
  // Four trays, each with a little pile of coins
  for (let i = 0; i < 4; i++) {
    const x = w * (0.16 + i * 0.18);
    g.fillStyle(NIGHT).fillRect(x, h * 0.3, w * 0.14, h * 0.36);
    g.lineStyle(ink * 0.6, NEON_CYAN).strokeRect(x, h * 0.3, w * 0.14, h * 0.36);
    for (let c = 0; c < 2; c++) {
      g.fillStyle(COIN_GOLD).fillEllipse(x + w * 0.07, h * (0.42 + c * 0.12), w * 0.11, h * 0.06);
      g.lineStyle(ink * 0.5, INK).strokeEllipse(x + w * 0.07, h * (0.42 + c * 0.12), w * 0.11, h * 0.06);
    }
  }
  // The front lip with a handle
  g.fillStyle(lighten(ROOF, 15)).fillRect(w * 0.1, h * 0.72, w * 0.8, h * 0.1);
  g.lineStyle(ink, INK).strokeRect(w * 0.1, h * 0.72, w * 0.8, h * 0.1);
  g.lineStyle(w * 0.04, NEON_AMBER).lineBetween(w * 0.38, h * 0.77, w * 0.62, h * 0.77);
}

/** A coin bag: a tied canvas sack with a gold coin sign, and a caution light on the knot. */
function drawCoinBag(g: G, w: number, h: number, ink: number): void {
  const body = [v(w * 0.38, h * 0.32), v(w * 0.62, h * 0.32), v(w * 0.8, h * 0.52), v(w * 0.76, h * 0.8), v(w * 0.5, h * 0.88), v(w * 0.24, h * 0.8), v(w * 0.2, h * 0.52)];
  g.fillStyle(SACK).fillPoints(body, true);
  g.fillStyle(darken(SACK, 15)).fillPoints([v(w * 0.24, h * 0.72), v(w * 0.76, h * 0.72), v(w * 0.5, h * 0.88)], true);
  g.lineStyle(ink, INK).strokePoints(body, true);
  // The coin sign on the front: a gold star
  const star: Point[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? w * 0.13 : w * 0.06;
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    star.push(v(w * 0.5 + Math.cos(a) * r, h * 0.6 + Math.sin(a) * r));
  }
  g.fillStyle(COIN_GOLD).fillPoints(star, true);
  g.lineStyle(ink * 0.6, INK).strokePoints(star, true);
  // The tied neck, with the caution light on top
  g.fillStyle(darken(SACK, 25)).fillRect(w * 0.4, h * 0.24, w * 0.2, h * 0.09);
  g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.4, h * 0.24, w * 0.2, h * 0.09);
  g.fillStyle(INK).fillCircle(w * 0.5, h * 0.16, w * 0.09);
  g.fillStyle(PART_LIGHT).fillCircle(w * 0.5, h * 0.16, w * 0.06);
}

/** A side screen: a dark frame, a glowing cyan ad with violet bars, a speaker grille, and a bolt in each corner. */
function drawSideScreen(g: G, w: number, h: number, ink: number): void {
  g.fillStyle(ROOF).fillRoundedRect(w * 0.1, h * 0.14, w * 0.8, h * 0.72, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, h * 0.14, w * 0.8, h * 0.72, w * 0.06);
  // The ad on the screen: bright, with three bars of "text"
  g.fillStyle(NEON_CYAN).fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.38);
  g.fillStyle(lighten(NEON_CYAN, 20), 0.8).fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.08);
  g.fillStyle(NEON_VIOLET).fillRect(w * 0.26, h * 0.34, w * 0.48, h * 0.06);
  g.fillStyle(NEON_VIOLET).fillRect(w * 0.3, h * 0.44, w * 0.4, h * 0.05);
  g.fillStyle(NEON_AMBER).fillRect(w * 0.36, h * 0.52, w * 0.28, h * 0.04);
  g.lineStyle(ink * 0.8, INK).strokeRect(w * 0.18, h * 0.22, w * 0.64, h * 0.38);
  // The speaker grille under it
  for (let i = 0; i < 4; i++) {
    const y = h * (0.67 + i * 0.045);
    g.lineStyle(w * 0.03, NIGHT).lineBetween(w * 0.3, y, w * 0.7, y);
  }
  for (const [x, y] of [
    [0.16, 0.66],
    [0.84, 0.66],
    [0.16, 0.8],
    [0.84, 0.8],
  ]) {
    bolt(g, w * x, h * y, w * 0.035);
  }
}

export const NEON_BAZAAR_PART_LOOKS: Record<string, Drawer> = {
  'bosspart-neon-bazaar-drawer': drawCashDrawer,
  'bosspart-neon-bazaar-coin-bag': drawCoinBag,
  'bosspart-neon-bazaar-screen': drawSideScreen,
};
