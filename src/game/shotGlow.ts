/**
 * SHOT GLOW: makes your shots easy to see over busy ground.
 *
 * Every player shot (Nose Cannon, Tail Gun, Wingbot, rocket and missile
 * pictures, all named 'shot-player-...' or 'shot-rocket') gets a copy of its
 * picture with:
 *   - a soft cyan glow around it (it pops out on dark ground, like Neon Bazaar),
 *   - then a thin dark outline (it pops out on bright ground, like Frostline's snow),
 *   - then the shot itself on top.
 *
 * Each copy is drawn ONCE, the first time that shot is fired, and kept. After
 * that, firing just looks it up, so it never slows the game down.
 * Robot shots already have their own dark ring, so they're left alone.
 */
import Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { artScale, tex } from './art';

/** How thick the dark outline is, in game units. */
const OUTLINE = 1.5;
/** How far the soft glow spreads past the outline, in game units. */
const GLOW = 4;
/** How bright the glow is (0–1). */
const GLOW_ALPHA = 0.55;

/** A glowing copy of a shot picture: its texture key, and the scale to draw it at. */
export interface GlowShot {
  key: string;
  scale: number;
}

const made = new Map<string, GlowShot>();

/** True for the player's shot pictures (robot shots stay as they are). */
export function wantsGlow(key: string): boolean {
  return key.startsWith('shot-player-') || key === 'shot-rocket';
}

/** The glowing copy of shot picture `key` (drawn the first time it's asked for). */
export function glowShot(scene: Phaser.Scene, key: string): GlowShot {
  const known = made.get(key);
  if (known && scene.textures.exists(known.key)) return known;
  const shot = drawGlowCopy(scene, key);
  made.set(key, shot);
  return shot;
}

/** Draws the copy on a canvas: glow, then outline, then the shot. */
function drawGlowCopy(scene: Phaser.Scene, key: string): GlowShot {
  const scale = artScale(scene, key); // the copy has the same pixels per unit as the original
  const source = scene.textures.get(tex(scene, key)).getSourceImage() as HTMLImageElement | HTMLCanvasElement;
  const line = Math.max(1, Math.round(OUTLINE / scale));
  const blur = Math.max(2, Math.round(GLOW / scale));
  const pad = line + blur * 2;
  const w = source.width + pad * 2;
  const h = source.height + pad * 2;

  // The shot's shape, filled in one dark color (used for both the glow and the outline)
  const shape = document.createElement('canvas');
  shape.width = source.width;
  shape.height = source.height;
  const sc = shape.getContext('2d')!;
  sc.drawImage(source, 0, 0);
  sc.globalCompositeOperation = 'source-in';
  sc.fillStyle = toCss(PALETTE.outline, 1);
  sc.fillRect(0, 0, shape.width, shape.height);

  const glowKey = `${key}~glow`;
  if (scene.textures.exists(glowKey)) scene.textures.remove(glowKey);
  const canvas = scene.textures.createCanvas(glowKey, w, h)!;
  const ctx = canvas.getContext();

  // 1. The soft glow: the shape's shadow, blurred and cyan (drawn far off-canvas so only the shadow lands)
  ctx.save();
  ctx.shadowColor = toCss(PALETTE.playerShot, GLOW_ALPHA);
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = w * 4;
  ctx.drawImage(shape, pad - w * 4, pad);
  ctx.drawImage(shape, pad - w * 4, pad);
  ctx.restore();

  // 2. The thin dark outline: the shape stamped all the way round
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.drawImage(shape, pad + Math.cos(a) * line, pad + Math.sin(a) * line);
  }

  // 3. The shot itself, on top
  ctx.drawImage(source, pad, pad);
  canvas.refresh();
  return { key: glowKey, scale };
}

/** 0xRRGGBB and an alpha, as a CSS color. */
function toCss(color: number, alpha: number): string {
  return `rgba(${(color >> 16) & 255}, ${(color >> 8) & 255}, ${color & 255}, ${alpha})`;
}
