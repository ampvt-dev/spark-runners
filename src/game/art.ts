/**
 * ART LOADER
 *
 * Loads every file from the asset manifest (src/data/assets.ts) that actually
 * exists in public/assets. Anything still missing gets a placeholder shape,
 * drawn the first time the game needs it.
 *
 * Everywhere else in the game, use:
 *   addArt(scene, x, y, 'enemy-rustfall-drone')   → an image at the right size
 *   tex(scene, 'enemy-rustfall-drone')            → the texture key, ready to use
 */
import Phaser from 'phaser';
import presentFiles from 'virtual:asset-files';
import { ASSETS, type ImageAsset } from '../data/assets';
import { GAME_W, GAME_H } from '../config/display';
import { drawPlaceholder } from './placeholders';

const present = new Set(presentFiles);
const images = new Map<string, ImageAsset>();
for (const a of ASSETS) if (a.kind === 'image') images.set(a.key, a);

function imageAsset(key: string): ImageAsset {
  const asset = images.get(key);
  if (!asset) throw new Error(`No image called "${key}" in src/data/assets.ts`);
  return asset;
}

/** True once the designer's real file for `key` is in public/assets. */
export function hasRealArt(key: string): boolean {
  const asset = images.get(key);
  return !!asset && present.has(asset.file);
}

/** Asks Phaser to load every real file. Call this from a scene's preload(). */
export function queueAssetLoads(scene: Phaser.Scene): void {
  scene.load.setPath(import.meta.env.BASE_URL);
  for (const a of ASSETS) {
    if (!a.file.startsWith('assets/') || !present.has(a.file)) continue;
    if (a.kind === 'image') scene.load.image(a.key, a.file);
    else scene.load.audio(a.key, a.file);
  }
}

/** Makes sure there's a texture for `key` (real art or a placeholder) and returns the key. */
export function tex(scene: Phaser.Scene, key: string): string {
  if (!scene.textures.exists(key)) drawPlaceholder(scene, imageAsset(key));
  return key;
}

/** How big `key` should look on screen, in game units. */
export function displaySize(key: string): [number, number] {
  const { display } = imageAsset(key);
  return Array.isArray(display) ? display : [GAME_W, GAME_H];
}

/** The scale that makes texture `key` appear at its on-screen size. */
export function artScale(scene: Phaser.Scene, key: string): number {
  const source = scene.textures.get(tex(scene, key)).getSourceImage();
  // Fit the longer side, so a square picture of a tall rocket fills the rocket's height
  const [w, h] = displaySize(key);
  return Math.max(w, h) / Math.max(source.width, source.height);
}

/** Adds an image of `key` at its proper on-screen size. */
export function addArt(scene: Phaser.Scene, x: number, y: number, key: string): Phaser.GameObjects.Image {
  return scene.add.image(x, y, tex(scene, key)).setScale(artScale(scene, key));
}
