/**
 * ASSET KIT: what an entry in the asset list looks like, plus small helpers
 * so each picture or sound fits on a line or two.
 *
 * Shared by the main list (src/data/assets.ts) and by each world's own list
 * (like src/data/worlds/frostline/assets.ts). How the list works is explained
 * at the top of src/data/assets.ts.
 */
import { PALETTE } from './palette';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type View =
  | 'top-down-up' // seen from above, nose pointing UP the screen (the player's side)
  | 'top-down-down' // seen from above, facing DOWN the screen (Null's robots)
  | 'top-down-round' // seen from above, looks right at any angle (the code spins it)
  | 'top-down' // seen from above, direction doesn't matter (pickups, props, ground)
  | 'three-quarter' // 3/4 view (portraits, shop icons, planets)
  | 'flat' // flat graphic (UI)
  | 'illustration'; // a full-screen picture

/** Who makes it: the designer, the game (made from another picture), or code (art optional). */
export type Maker = 'designer' | 'auto' | 'code';
export type Priority = 1 | 2 | 3 | 4 | 5;
export type PlaceholderShape = 'ship' | 'robot' | 'circle' | 'diamond' | 'rect' | 'ring' | 'dash';

export interface ImageAsset {
  kind: 'image';
  key: string;
  file: string;
  size: [number, number];
  /** Size on screen in game units, or how it is shown. */
  display: [number, number] | 'full-screen' | 'stretch';
  view: View;
  transparent: boolean;
  desc: string;
  group: string;
  priority: Priority;
  maker: Maker;
  /** Bosses and mini-bosses get a thicker ink line (3 px on screen instead of 2). */
  big?: boolean;
  /** For stretchable UI: how many pixels of border stay un-stretched. */
  nineSlice?: number;
  placeholder: { shape: PlaceholderShape; color: number };
}

export interface SoundAsset {
  kind: 'sound';
  key: string;
  file: string;
  seconds: string;
  loop: boolean;
  desc: string;
  group: string;
  priority: Priority;
}

/** Art we know we'll need later, but whose exact names aren't decided yet. */

export type Asset = ImageAsset | SoundAsset;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** An image before `section()` stamps its priority and group on. */
export type Base = Omit<ImageAsset, 'group' | 'priority'>;

/** Robot size classes: [delivered px, on-screen units, big ink?] */
export const ROBOT = {
  small: { size: 256, display: 64, big: false },
  medium: { size: 512, display: 96, big: false },
  large: { size: 512, display: 128, big: false },
  mini: { size: 512, display: 224, big: true },
  boss: { size: 1024, display: 448, big: true },
} as const;

export function img(
  key: string,
  folder: string,
  size: number | [number, number],
  display: ImageAsset['display'],
  view: View,
  desc: string,
  placeholder: ImageAsset['placeholder'],
  extra: Partial<Base> = {},
): Base {
  const sz: [number, number] = typeof size === 'number' ? [size, size] : size;
  return {
    kind: 'image',
    key,
    file: `assets/${folder}/${key}.png`,
    size: sz,
    display,
    view,
    transparent: true,
    desc,
    maker: 'designer',
    placeholder,
    ...extra,
  };
}

/** A robot, boss or mini-boss. Bosses go in the bosses/ folder and get thicker ink. */
export function robot(
  key: string,
  cls: keyof typeof ROBOT,
  desc: string,
  view: View = 'top-down-down',
  color: number = PALETTE.nullGunmetal,
): Base {
  const r = ROBOT[cls];
  const folder = cls === 'boss' || cls === 'mini' ? 'bosses' : 'enemies';
  return img(key, folder, r.size, [r.display, r.display], view, desc, { shape: 'robot', color }, {
    big: r.big,
  });
}

/**
 * A BOSS PART (an armor plate, an arm cannon...) or a piece a boss throws
 * (a jaw on a chain, a mine). Small pictures that sit ON the boss, so they
 * share its thick ink. `display` is how many units wide it is on screen.
 */
export function bossPart(key: string, display: number, desc: string, color: number = PALETTE.nullGunmetal): Base {
  const size = display <= 64 ? 256 : 512;
  return img(key, 'bosses', size, [display, display], 'top-down-down', desc, { shape: 'robot', color }, { big: true });
}

/**
 * A boss part's STUB: what's left on the boss after the part is shot off (or
 * while it's out on a chain). Same canvas, center and size as the part, so it
 * hides the part drawn on the boss. Code draws a plain socket until it arrives
 * (src/game/objects/PartStub.ts).
 */
/** Goes on every portrait row: the story scene shows them at 300, in a round frame (src/scenes/StoryScene.ts). */
export const STORY_FRAME = "Shown 300 wide in the story's round frame: keep the character inside the circle.";

export function bossStub(part: string, display: number, desc: string): Base {
  return bossPart(`${part}-stub`, display,
    `${desc} Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks.`);
}

/** Scenery scattered along the edges of a level, seen from above. */
export const prop = (world: string, id: string, desc: string, color: number) =>
  img(`prop-${world}-${id}`, 'props', 512, [192, 192], 'top-down', desc, { shape: 'rect', color });

/** A level's ground (the far layer): solid, and it must tile top to bottom. */
export const farLayer = (key: string, desc: string, color: number) =>
  img(key, 'backgrounds', [1024, 1536], [768, 1152], 'top-down', desc, { shape: 'rect', color }, {
    transparent: false,
  });

/** A see-through middle layer (ridges, walls) hugging both edges. It also tiles top to bottom. */
export const edgeLayer = (key: string, desc: string, color: number) =>
  img(key, 'backgrounds', [1024, 1536], [768, 1152], 'top-down', desc, { shape: 'rect', color });

export const sfx = (id: string, seconds: string, desc: string): Omit<SoundAsset, 'group' | 'priority'> => ({
  kind: 'sound',
  key: `sfx-${id}`,
  file: `assets/audio/sfx-${id}.mp3`,
  seconds,
  loop: false,
  desc,
});

/** A song's real music file. Until it arrives, the game plays the song's notes (src/data/music.ts). */
export const music = (id: string, desc: string): Omit<SoundAsset, 'group' | 'priority'> => ({
  kind: 'sound',
  key: `music-${id}`,
  file: `assets/audio/music-${id}.mp3`,
  seconds: '60–120, loops',
  loop: true,
  desc,
});

/** Stamps a priority and group name onto a list of assets. */
export function section<T extends object>(priority: Priority, group: string, items: T[]) {
  return items.map((item) => ({ ...item, priority, group }) as T & { priority: Priority; group: string });
}
