/**
 * Vite build settings.
 *
 * - BASE_PATH is set by the GitHub Pages workflow (e.g. "/spark-runners/").
 *   Locally the game runs at "/".
 * - The PWA plugin makes the game installable on the iPad home screen and
 *   playable offline.
 * - assetListPlugin tells the game which art files exist, so missing ones
 *   become placeholders instead of errors.
 * - Builds use .lean-public/ (made by scripts/lean-art.ts): the same files as
 *   public/, with oversized pictures shrunk so older iPads don't run out of memory.
 */
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';
import { assetListPlugin } from './scripts/vite-asset-list';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
// Local time, so you can tell at a glance whether the iPad has the newest build
const builtAt = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

export default defineConfig(({ command }) => ({
  base: process.env.BASE_PATH ?? '/',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version), // from package.json: 1.0.0 is the first shipped release
    __BUILT_AT__: JSON.stringify(builtAt),
  },
  server: { port: 5173 },
  publicDir: command === 'build' ? '.lean-public' : 'public',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000, // Phaser alone is ~1.2 MB
  },
  plugins: [
    assetListPlugin(),
    VitePWA({
      registerType: 'prompt', // never reload mid-game; the title screen offers the update
      injectRegister: false, // we register it ourselves in src/pwa.ts
      includeAssets: ['pwa/*.png'],
      manifest: {
        name: 'Spark Runners',
        short_name: 'Spark Runners',
        description: 'Build a starfighter from scrap and take on Emperor Null.',
        display: 'fullscreen',
        orientation: 'portrait',
        background_color: '#211A2B',
        theme_color: '#211A2B',
        icons: [
          { src: 'pwa/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,jpg,webp,mp3,m4a,webmanifest}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      },
    }),
  ],
}));
