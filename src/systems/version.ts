/**
 * THE VERSION LINE at the bottom of the title screen.
 *
 * The version number lives in package.json ("version"). The build time is
 * added so a grown-up can tell at a glance whether an iPad has the newest
 * build. Change the version there for each release:
 *   1.0.0 → 1.0.1 for small fixes, 1.1.0 for new things, 2.0.0 for something huge.
 *
 * No Phaser here, so tests can check it.
 */

/** "1.0.0" → "Version 1.0", "1.2.3" → "Version 1.2.3" (a .0 fix number is left off, so it reads cleanly). */
export function versionName(version: string): string {
  const short = version.endsWith('.0') && version.split('.').length === 3 ? version.slice(0, -2) : version;
  return `Version ${short}`;
}

/** The whole line, e.g. "Spark Runners · Version 1.0 · built Dec 6, 3:12 PM · installed". */
export function versionLine(version: string, builtAt: string, extras: string[] = []): string {
  return ['Spark Runners', versionName(version), `built ${builtAt}`, ...extras].join(' · ');
}
