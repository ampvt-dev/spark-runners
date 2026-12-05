/**
 * SECRETS: hidden ways into secret levels.
 *
 * A level lists its secrets (see SecretTrigger in src/data/types.ts). Each
 * secret is a list of clues (tags) to get in one go at the level: scrap a
 * tagged robot, grab a spark key, or fly through a cracked wall.
 * Finding a secret opens its secret level on the Missions map, for good.
 */
import type { Level, SecretTrigger, World } from '../data/types';
import { hiddenWorldOpen, worldOf } from './unlocks';

/** The secrets these clues complete, not counting ones already found. */
export function newlyFoundSecrets(triggers: SecretTrigger[] = [], tagsScrapped: string[], alreadyFound: string[]): SecretTrigger[] {
  return triggers.filter((t) => !alreadyFound.includes(t.id) && t.tags.every((tag) => tagsScrapped.includes(tag)));
}

/** True for levels that aren't on the trail: the ones you have to find. */
export function isSecretLevel(levelId: string, worlds: World[]): boolean {
  return worlds.some((w) => w.secretLevels?.includes(levelId));
}

/** The level whose secret opens `secretLevelId`, and the secret itself. */
export function secretSource(secretLevelId: string, levels: Level[]): { level: Level; secret: SecretTrigger } | null {
  for (const level of levels) {
    const secret = level.secrets?.find((s) => s.destination === secretLevelId);
    if (secret) return { level, secret };
  }
  return null;
}

/**
 * Every clue a level can hand out: the tags on its robots' waves, plus the
 * tags of its secrets' spark keys and fly-through spots.
 */
export function levelClues(level: Level): string[] {
  const robots = level.waves.map((w) => w.tag).filter((tag): tag is string => !!tag);
  const spots = (level.secrets ?? []).flatMap((s) => (s.spots ?? []).map((spot) => spot.tag));
  return [...robots, ...spots];
}

/**
 * The little message when you grab a spark key or fly through a wall.
 * `tagged` is every clue you have on this go, the new one included.
 */
export function clueText(level: Level, tag: string, tagged: string[]): string {
  const secret = level.secrets?.find((s) => s.tags.includes(tag));
  if (secret?.kind === 'sparkKeys') {
    const got = secret.tags.filter((t) => tagged.includes(t)).length;
    return `Spark key ${got} of ${secret.tags.length}!`;
  }
  if (secret?.kind === 'flyThrough') return 'It crumbled! A secret way!';
  return 'A clue!';
}

/**
 * Every secret's id, in the order save codes number them: grouped by the
 * world each secret LEADS TO, world after world (level order inside a world).
 * That way a new world's secrets go at the END, even when they hide in an
 * older world's levels (the Junk Dimension's secrets hide in Rustfall).
 */
export function secretSaveOrder(levels: Level[], worlds: World[]): string[] {
  const all = levels.flatMap((level) => level.secrets ?? []);
  return worlds.flatMap((world) => all.filter((s) => worldOf(s.destination, worlds) === world)).map((s) => s.id);
}

/** The results screen's line when a secret leads into a hidden world that's still closed. */
export const SECRET_FAR_AWAY = 'A strange door opened... somewhere.';
/** The results screen's line when a secret was the one that opened a hidden world. */
export const SECRET_NEW_PLANET = 'A strange new planet appeared on the map!';

/**
 * What the droid says when a secret is found, and the lines for the results
 * screen. `found` is every secret found so far, this one included.
 *  - Usually: its secret level opened on the map.
 *  - It leads into a hidden world you can't see yet: a strange door opened... somewhere.
 *  - It was the secret that opened a hidden world: a new planet appeared!
 */
export function secretNews(secret: SecretTrigger, found: string[], worlds: World[], levelName: string): { droid: string; results: string[] } {
  const before = { secretsFound: found.filter((id) => id !== secret.id) };
  const now = { secretsFound: found };
  const newPlanet = worlds.some((w) => w.hidden && !hiddenWorldOpen(before, w) && hiddenWorldOpen(now, w));
  const home = worldOf(secret.destination, worlds);
  const farAway = !!home && !hiddenWorldOpen(now, home);

  const results = [farAway ? SECRET_FAR_AWAY : `${levelName} is open on the map!`];
  if (newPlanet) results.push(SECRET_NEW_PLANET);
  let droid = 'Secret found! A hidden level opened on the map!';
  if (farAway) droid = 'Secret found! A strange door opened... somewhere out there.';
  if (newPlanet) droid = 'Secret found! A strange new planet appeared on the galaxy map!';
  return { droid, results };
}
