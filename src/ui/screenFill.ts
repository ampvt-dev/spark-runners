/**
 * SCREEN FILL: full-screen pictures on any screen shape.
 *
 * The designer's big pictures (the title, the Hangar, the galaxy map, story
 * pictures) are made for an iPad. On an iPad they're shown exactly as before.
 * On a taller phone screen the picture is shown as wide as the screen, and the
 * strip of picture at its top and bottom edges is stretched to fill the rest,
 * fading darker toward the screen's edge.
 *
 * No new pictures are made for this: the stretched strips are the same picture,
 * cropped to a thin slice, so phones use no extra memory.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, currentMenuLayout } from '../config/display';
import { addArt, tex } from '../game/art';

/** How many rows of the picture's edge get stretched. */
const EDGE_ROWS = 4;

/**
 * Adds full-screen picture `key`, centered at (384, 512 + shiftY).
 * `shiftY` moves the picture to line up with things that moved on a phone
 * (it's always 0 on an iPad). Returns the picture.
 */
export function fullScreenPicture(scene: Phaser.Scene, key: string, shiftY = 0): Phaser.GameObjects.Image {
  const m = currentMenuLayout();
  if (m.bottom - m.top <= GAME_H) return addArt(scene, GAME_W / 2, GAME_H / 2, key); // an iPad: as before

  const k = tex(scene, key);
  const source = scene.textures.get(k).getSourceImage();
  const scale = GAME_W / source.width; // as wide as the screen
  const centerY = GAME_H / 2 + shiftY;
  const picture = scene.add.image(GAME_W / 2, centerY, k).setScale(scale);
  const top = centerY - (source.height * scale) / 2;
  const bottom = centerY + (source.height * scale) / 2;
  if (top > m.top) stretchEdge(scene, k, 'top', m.top, top);
  if (bottom < m.bottom) stretchEdge(scene, k, 'bottom', bottom, m.bottom);
  return picture;
}

/** Stretches the picture's top (or bottom) rows from game y `from` to `to`, darkening toward the screen edge. */
function stretchEdge(scene: Phaser.Scene, key: string, edge: 'top' | 'bottom', from: number, to: number): void {
  const source = scene.textures.get(key).getSourceImage();
  const overlap = 2; // tucks under the picture, so there's never a hairline gap
  const y0 = edge === 'top' ? from : from - overlap;
  const height = to - from + overlap;

  // The same picture again, cropped to its edge rows and stretched tall.
  // (Cropping, not a new texture frame: adding a frame would change which part
  // of the picture every other screen shows by default.)
  const strip = scene.add.image(GAME_W / 2, edge === 'top' ? y0 : to, key);
  strip.setScale(GAME_W / source.width, height / EDGE_ROWS);
  if (edge === 'top') strip.setOrigin(0.5, 0).setCrop(0, 0, source.width, EDGE_ROWS);
  else strip.setOrigin(0.5, 1).setCrop(0, source.height - EDGE_ROWS, source.width, EDGE_ROWS);

  // Darker toward the screen's edge, clear where it meets the picture
  const shade = scene.add.graphics();
  const dark = 0x0c0912;
  if (edge === 'top') shade.fillGradientStyle(dark, dark, dark, dark, 0.7, 0.7, 0, 0);
  else shade.fillGradientStyle(dark, dark, dark, dark, 0, 0, 0.7, 0.7);
  shade.fillRect(0, y0, GAME_W, height);
}
