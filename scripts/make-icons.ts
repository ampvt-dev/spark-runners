/**
 * Makes the home-screen app icons in public/pwa/.
 *
 * Uses the designer's public/pwa/pwa-icon.png if it exists. Until then it
 * draws a simple placeholder (the scrap ship on Rustfall clay).
 * Runs automatically before `npm run dev` and `npm run build`.
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(import.meta.dirname, '..', 'public', 'pwa');
const SOURCE = join(OUT, 'pwa-icon.png');

const PLACEHOLDER_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" fill="#794638"/>
  <circle cx="512" cy="512" r="420" fill="#8B5440"/>
  <g stroke="#211A2B" stroke-width="22" stroke-linejoin="round">
    <rect x="190" y="520" width="170" height="64" fill="#E46A53"/>
    <circle cx="190" cy="500" r="52" fill="#B3A3D3"/>
    <rect x="620" y="560" width="120" height="200" rx="30" fill="#8A8296"/>
    <polygon points="410,420 614,420 512,180" fill="#F6A436"/>
    <circle cx="512" cy="580" r="230" fill="#F6A436"/>
    <rect x="345" y="610" width="130" height="100" fill="#E46A53" stroke-width="14"/>
    <ellipse cx="548" cy="510" rx="110" ry="78" fill="#2C8C89"/>
  </g>
  <circle cx="512" cy="482" r="26" fill="#FFFFFF" opacity="0.8"/>
</svg>`;

mkdirSync(OUT, { recursive: true });
const base = existsSync(SOURCE)
  ? await sharp(SOURCE).resize(1024, 1024, { fit: 'cover' }).png().toBuffer()
  : await sharp(Buffer.from(PLACEHOLDER_SVG)).png().toBuffer();

for (const size of [180, 192, 512]) {
  await sharp(base).resize(size, size).png().toFile(join(OUT, `icon-${size}.png`));
}

// "Maskable" icon: Android may crop it to a circle, so shrink it onto a clay square
const inner = await sharp(base).resize(400, 400).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#794638' } })
  .composite([{ input: inner, left: 56, top: 56 }])
  .png()
  .toFile(join(OUT, 'icon-512-maskable.png'));

console.log(`App icons made from ${existsSync(SOURCE) ? 'pwa-icon.png' : 'the placeholder'}.`);
