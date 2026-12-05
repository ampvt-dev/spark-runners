/**
 * PAINT LAYER: how a paint job goes onto the ship picture.
 *
 * Tinting the whole hull would make everything muddy (the canopy, the
 * patches, the outline...). Instead, every hull picture gets a PAINT MASK:
 * a grey-and-white copy of just its enamel (src/systems/paintMask.ts).
 * The ship model lays the mask over the hull and tints it the paint color,
 * so only the enamel changes color.
 *
 * Where a mask comes from:
 *  1. The designer's paint guide for that hull picture, once it arrives
 *     (e.g. hull-scrapper-1-paint.png): an exact copy of the hull with the
 *     paint areas colored magenta. The game reads the magenta.
 *  2. Until then, the hull picture itself: the game finds its enamel color
 *     (amber in the designer's art, the placeholder's color in code-drawn ships).
 * Either way, each mask is made once, the first time a ship needs it.
 */
import Phaser from 'phaser';
import { getAsset } from '../data/assets';
import { PALETTE } from '../data/palette';
import { GUIDE_MAGENTA, makePaintMask } from '../systems/paintMask';
import { hasRealArt, tex } from './art';

/** The designer's paint guide for a hull picture: 'hull-scrapper-1' → 'hull-scrapper-1-paint'. */
export const paintGuideKey = (hullKey: string) => `${hullKey}-paint`;

/**
 * Makes (once) and returns the texture key of the paint mask for a hull picture.
 * Returns null if this iPad draws without WebGL: tinting needs WebGL, and an
 * untinted mask would just look white. The ship then keeps its amber.
 */
export function paintMask(scene: Phaser.Scene, hullKey: string): string | null {
  if (scene.sys.game.renderer.type !== Phaser.WEBGL) return null;
  const maskKey = `paint-mask:${hullKey}`;
  if (scene.textures.exists(maskKey)) return maskKey;

  // Read from the paint guide if the designer sent one, or else from the hull itself
  const guide = paintGuideKey(hullKey);
  const fromGuide = hasRealArt(guide) && scene.textures.exists(guide);
  const source = scene.textures.get(fromGuide ? guide : tex(scene, hullKey)).getSourceImage();
  if (!(source instanceof HTMLImageElement || source instanceof HTMLCanvasElement)) return null;
  const enamel = fromGuide ? GUIDE_MAGENTA : enamelColor(hullKey);

  // Copy the picture's dots onto a canvas, turn them into the mask, and keep it as a texture
  const canvas = scene.textures.createCanvas(maskKey, source.width, source.height);
  if (!canvas) return null;
  const ctx = canvas.getContext();
  ctx.drawImage(source, 0, 0);
  const dots = ctx.getImageData(0, 0, source.width, source.height);
  makePaintMask(dots.data, enamel);
  ctx.putImageData(dots, 0, 0);
  canvas.refresh();
  return maskKey;
}

/** The color a hull picture is painted in: amber in the designer's art, the placeholder color before that. */
export function enamelColor(hullKey: string): number {
  if (hasRealArt(hullKey)) return PALETTE.heroEnamel;
  const asset = getAsset(hullKey);
  return asset.kind === 'image' ? asset.placeholder.color : PALETTE.heroEnamel;
}
