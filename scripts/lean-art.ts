/**
 * LEAN ART: runs by itself as part of `npm run build`.
 *
 * The designer's pictures are often bigger than the game ever shows them
 * (a 1024 × 1024 portrait is shown at 320 × 320). Every dot of every picture
 * takes up iPad memory, and too much can make older iPads freeze.
 *
 * This copies public/ into .lean-public/ and shrinks each picture to twice its
 * on-screen size, which is still sharp on Retina screens. The build uses
 * .lean-public/. The originals in public/assets are never changed, so the
 * designer's full-size files are kept.
 */
import sharp from 'sharp';
import { cpSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, type ImageAsset } from '../src/data/assets';

const ROOT = join(import.meta.dirname, '..');
const FROM = join(ROOT, 'public');
const TO = join(ROOT, '.lean-public');
/**
 * The most picture memory the game should load at the start. iPhones close the
 * game if it uses too much, so the build warns when the start goes over this.
 * (Big backgrounds don't count: they load one screen at a time.)
 */
const START_BUDGET = 120e6;
/** Only shrink when a picture is at least this much bigger than needed (small savings aren't worth the blur risk). */
const WORTH_IT = 1.25;

/**
 * How big a picture needs to be: 2× its on-screen size. Ships (and their paint
 * guides) are shown 2× bigger in the Hangar, so 4× for those. Stickers are
 * shown much bigger on the Paint Shop's buttons, so they're kept full size.
 */
function neededSize(a: ImageAsset): [number, number] | null {
  if (a.display === 'stretch') return null; // 9-slice borders are measured in real dots: leave them alone
  const [w, h] = a.display === 'full-screen' ? [768, 1024] : a.display;
  const zoom = a.key.startsWith('hull-') ? 4 : a.key.startsWith('decal-') ? 8 : 2;
  return [w * zoom, h * zoom];
}

rmSync(TO, { recursive: true, force: true });
cpSync(FROM, TO, { recursive: true });

let before = 0;
let after = 0;
let atStart = 0; // what loads when the game starts (everything except the big backgrounds)
for (const a of ASSETS) {
  if (a.kind !== 'image') continue;
  const file = join(TO, a.file);
  const need = neededSize(a);
  if (!existsSync(file) || !need) continue;
  const { width = 0, height = 0 } = await sharp(file).metadata();
  before += width * height * 4;
  const scale = Math.min(need[0] / width, need[1] / height);
  const big = a.file.startsWith('assets/backgrounds/');
  if (scale * WORTH_IT > 1) {
    after += width * height * 4;
    if (!big) atStart += width * height * 4;
    continue;
  }
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const smaller = await sharp(join(FROM, a.file)).resize(w, h, { fit: 'fill' }).png({ compressionLevel: 9 }).toBuffer();
  await sharp(smaller).toFile(file);
  after += w * h * 4;
  if (!big) atStart += w * h * 4;
}
const mb = (n: number) => `${Math.round(n / 1e6)} MB`;
console.log(`Lean art: pictures use ${mb(after)} of iPad memory instead of ${mb(before)}.`);
console.log(`Lean art: ${mb(atStart)} loads at the start; big backgrounds load one screen at a time.`);
if (atStart > START_BUDGET) {
  console.warn(`WARNING: that's over the ${mb(START_BUDGET)} start budget, and iPhones may close the game. Shrink some pictures.`);
}
