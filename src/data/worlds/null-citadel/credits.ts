/**
 * THE CREDITS: what rolls up the screen after Emperor Null reboots as NUL-1
 * and the campaign is beaten. (The screen itself is src/scenes/CreditsScene.ts.)
 *
 * The list is built from the game's own data, so it stays right when worlds
 * and bosses change: every world on the trail up to the final level, and every
 * boss you beat on the way, "rebuilt as good as new".
 *
 * {pilot}, {droid} and {mentor} are swapped for their names by the screen.
 * No Phaser here, so the tests can check it.
 */
import type { Boss, Level, World } from '../../types';

/** How a credits line looks: a big title, a heading, a name, a small note, or the sparkly hint. */
export type CreditStyle = 'title' | 'head' | 'name' | 'note' | 'sparkle';

export interface CreditLine {
  text: string;
  style: CreditStyle;
}

const head = (text: string): CreditLine => ({ text, style: 'head' });
const name = (text: string): CreditLine => ({ text, style: 'name' });
const note = (text: string): CreditLine => ({ text, style: 'note' });

/** The hint at the very end: Supernova mode (made by another part of the game) is waiting. */
export const SPARKLY_HINT = 'Psst! Something sparkly is waiting in the galaxy...';

/**
 * The whole credits roll, top to bottom.
 *   worlds:     the worlds in trail order (WORLDS)
 *   levels:     every level (LEVELS), to find the bosses
 *   bosses:     every boss (BOSSES), for their names
 *   finalLevel: the last level of the campaign (FINAL_LEVEL)
 */
export function creditsRoll(worlds: World[], levels: Level[], bosses: Boss[], finalLevel: string): CreditLine[] {
  // The trail up to (and including) the final level
  const trail = worlds.flatMap((w) => w.levels);
  const end = trail.indexOf(finalLevel);
  const played = end >= 0 ? trail.slice(0, end + 1) : trail;

  // The worlds you flew through, in order
  const worldNames = worlds.filter((w) => w.levels.some((id) => played.includes(id))).map((w) => w.name);

  // Every boss on the way, in the order you met them (Emperor Null is thanked by name above)
  const bossNames: string[] = [];
  for (const id of played) {
    const bossId = levels.find((l) => l.id === id)?.boss;
    const boss = bosses.find((b) => b.id === bossId);
    if (boss && boss.name !== 'Emperor Null' && !bossNames.includes(boss.name)) bossNames.push(boss.name);
  }

  return [
    { text: 'The End', style: 'title' },
    note('Thanks for playing, {pilot}!'),
    head('Starring'),
    name('{pilot}, ace pilot'),
    name('{droid}, the bravest droid'),
    name('{mentor}, who built NUL-1'),
    name('NUL-1 (formerly Emperor Null)'),
    head('Worlds tidied (but not too tidy)'),
    ...worldNames.map(name),
    head('Robots rebuilt as good as new'),
    ...bossNames.map(name),
    note('No robots were harmed. Just rearranged.'),
    head('Special thanks'),
    name('Every cube tree, now un-cubed'),
    name('The Secret Shop, for the receipt'),
    name('Naps, for being great'),
    head('And starring YOU'),
    note('You flew all the way. Thank you!'),
    { text: SPARKLY_HINT, style: 'sparkle' },
  ];
}
