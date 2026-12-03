/**
 * HOME-SCREEN APP (PWA) SUPPORT
 *
 * Registers the service worker that lets the game work offline once it is
 * installed on the iPad. When a new version is downloaded, we DON'T reload
 * in the middle of a game: the title screen offers an "Update" button instead.
 */
import { registerSW } from 'virtual:pwa-register';

let updateFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let needRefresh = false;

export function initPwa(): void {
  if (import.meta.env.DEV) return; // no service worker while developing
  updateFn = registerSW({
    immediate: true,
    onNeedRefresh() {
      needRefresh = true;
    },
  });
}

/** True when a newer version has been downloaded and is waiting. */
export const updateReady = (): boolean => needRefresh;

/** Switches to the new version (reloads the page). */
export function applyUpdate(): void {
  void updateFn?.(true);
}

/** True when running from the home screen (installed), not in a Safari tab. */
export function isInstalled(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };
  return nav.standalone === true || window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
}
