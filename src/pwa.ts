/**
 * HOME-SCREEN APP (PWA) SUPPORT
 *
 * Registers the service worker that lets the game work offline once it is
 * installed on the iPad. When a new version is downloaded, we DON'T reload
 * in the middle of a game: the title screen offers an "Update game" button instead.
 *
 * Phones and iPads mostly hide a home-screen game instead of closing it, so we
 * also look for a new version each time the game comes back on screen, and every
 * few minutes while it's open (the rules are in src/systems/updateCheck.ts).
 */
import { registerSW } from 'virtual:pwa-register';
import { CHECK_EVERY_MS, UpdateNews, timeToCheck } from './systems/updateCheck';

let updateFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let registration: ServiceWorkerRegistration | undefined;
let lastCheck = 0;
const news = new UpdateNews();

export function initPwa(): void {
  if (import.meta.env.DEV) return; // no service worker while developing
  updateFn = registerSW({
    immediate: true,
    onNeedRefresh() {
      news.tell();
    },
    onRegisteredSW(_url, reg) {
      registration = reg;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
      });
      window.setInterval(() => checkForUpdate(), CHECK_EVERY_MS);
    },
  });
}

/**
 * Asks the website whether there's a newer version. If there is, it downloads
 * quietly and the title screen's "Update game" button appears.
 * `soon` skips the once-a-minute limit (co-op just said our game is too old).
 */
export function checkForUpdate(soon = false): void {
  const reg = registration;
  if (!reg || reg.installing || news.isReady || navigator.onLine === false) return;
  const now = Date.now();
  if (!soon && !timeToCheck(lastCheck, now)) return;
  lastCheck = now;
  reg.update().catch(() => {}); // no internet right now: we'll ask again later
}

/** Runs fn as soon as a newer version is ready (right away if it already is). Returns "stop listening". */
export const whenUpdateReady = (fn: () => void): (() => void) => news.whenReady(fn);

/** Switches to the new version (reloads the page). */
export function applyUpdate(): void {
  void updateFn?.(true);
}

/** True when running from the home screen (installed), not in a Safari tab. */
export function isInstalled(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };
  return nav.standalone === true || window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
}
