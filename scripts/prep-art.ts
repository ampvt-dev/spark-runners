/**
 * ART PREP: run `npm run prep-art`.
 *
 * 1. Drop the designer's files into the art-inbox/ folder, named as in ASSETS.md
 *    (e.g. art-inbox/enemy-rustfall-drone.png). Any size is fine.
 * 2. Run `npm run prep-art`.
 *
 * For each file it:
 *  - finds the matching asset in src/data/assets.ts,
 *  - checks that a transparent sprite really is transparent,
 *  - fixes the padding (about 10%) WITHOUT moving the picture's center
 *    (the hero's pod must stay where the designer put it),
 *  - resizes to the exact size, and saves it into public/assets/.
 * Finished originals move to art-inbox/processed/.
 */
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, renameSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { ASSETS, type ImageAsset } from '../src/data/assets';

const ROOT = join(import.meta.dirname, '..');
const INBOX = join(ROOT, 'art-inbox');
const DONE = join(INBOX, 'processed');
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

const images = new Map<string, ImageAsset>();
for (const a of ASSETS) if (a.kind === 'image') images.set(a.key, a);

/** Sprites (not UI) on a square canvas get the "keep center, fix padding" treatment. */
const isSquareSprite = (a: ImageAsset) => a.size[0] === a.size[1] && a.view !== 'flat' && Array.isArray(a.display);

async function prepare(file: string): Promise<string> {
  const key = basename(file, extname(file)).toLowerCase();
  const asset = images.get(key);
  if (!asset) return `❓ ${file}: no asset called "${key}" in ASSETS.md (check the spelling)`;

  const src = join(INBOX, file);
  const dest = join(ROOT, 'public', asset.file);
  mkdirSync(dirname(dest), { recursive: true });
  const [w, h] = asset.size;

  if (!asset.transparent) {
    await sharp(src).resize(w, h, { fit: 'cover' }).png().toFile(dest);
    return `✅ ${file} → ${asset.file} (${w}×${h})`;
  }

  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const alpha = (x: number, y: number) => data[(y * info.width + x) * 4 + 3];

  // A transparent sprite whose corners are all solid probably has a fake
  // (drawn-on) checkerboard or a white background.
  const corners = [alpha(0, 0), alpha(info.width - 1, 0), alpha(0, info.height - 1), alpha(info.width - 1, info.height - 1)];
  if (corners.every((a) => a > 250)) {
    return `❌ ${file}: the background isn't transparent (fake checkerboard or solid color). Ask the designer for real transparency.`;
  }

  if (!isSquareSprite(asset)) {
    await sharp(src).resize(w, h, { fit: 'contain', background: CLEAR }).png().toFile(dest);
    return `✅ ${file} → ${asset.file} (${w}×${h}, fitted)`;
  }

  // Find the visible part of the picture
  let minX = info.width, minY = info.height, maxX = -1, maxY = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (alpha(x, y) > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return `❌ ${file}: the picture is completely empty.`;

  // The smallest square around the canvas CENTER that holds everything visible
  const cx = info.width / 2;
  const cy = info.height / 2;
  const half = Math.ceil(Math.max(cx - minX, maxX + 1 - cx, cy - minY, maxY + 1 - cy));
  const side = half * 2;
  const pad = half; // enough room for a square centered anywhere on the canvas
  const extended = await sharp(src)
    .ensureAlpha()
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: CLEAR })
    .png()
    .toBuffer();

  // Shrink it into the middle 80%, leaving 10% padding on every side
  const inner = Math.round(w * 0.8);
  const before = Math.floor((w - inner) / 2);
  const after = w - inner - before;
  await sharp(extended)
    .extract({ left: Math.round(cx + pad - half), top: Math.round(cy + pad - half), width: side, height: side })
    .resize(inner, inner)
    .extend({ top: before, bottom: after, left: before, right: after, background: CLEAR })
    .png()
    .toFile(dest);
  return `✅ ${file} → ${asset.file} (${w}×${h}, padding fixed)`;
}

if (!existsSync(INBOX)) mkdirSync(INBOX);
const files = readdirSync(INBOX).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
if (files.length === 0) {
  console.log('art-inbox/ is empty. Drop the designer\'s files in there first.');
} else {
  mkdirSync(DONE, { recursive: true });
  for (const file of files) {
    const result = await prepare(file);
    console.log(result);
    if (result.startsWith('✅')) renameSync(join(INBOX, file), join(DONE, file));
  }
}
