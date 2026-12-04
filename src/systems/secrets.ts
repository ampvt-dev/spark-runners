/**
 * SECRETS: hidden ways into secret levels.
 *
 * A level lists its secrets (see SecretTrigger in src/data/types.ts). For now
 * there's one kind: scrap every robot with certain tags in one go at the level.
 * Finding a secret opens its secret level on the Missions map, for good.
 */
import type { Level, SecretTrigger, World } from '../data/types';

/** The secrets these scrapped tags complete, not counting ones already found. */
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
