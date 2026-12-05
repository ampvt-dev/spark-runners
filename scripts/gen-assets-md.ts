/**
 * Writes ASSETS.md from src/data/assets.ts.
 *
 * Run it with:  npm run assets
 *
 * Never edit ASSETS.md by hand: change src/data/assets.ts and run this again.
 * It also checks /public to tick off the art that has already been delivered.
 */
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, PLANNED, type ImageAsset, type SoundAsset, type Priority } from '../src/data/assets';
import { PALETTE, WORLD_ACCENT, toHex } from '../src/data/palette';

const ROOT = join(import.meta.dirname, '..');

const PRIORITY_TITLE: Record<Priority, string> = {
  1: 'Priority 1: first playable (M1–M2). Make these first, top to bottom.',
  2: 'Priority 2: Hangar + Rustfall complete (M3–M4)',
  3: 'Priority 3: story + galaxy map (M5)',
  4: 'Priority 4: worlds 2–6 (M6)',
  5: 'Priority 5: Supernova Mode (M7)',
};

const VIEW_TEXT: Record<ImageAsset['view'], string> = {
  'top-down-up': 'top-down, faces UP',
  'top-down-down': 'top-down, faces DOWN',
  'top-down-round': 'top-down, any angle',
  'top-down': 'top-down',
  'three-quarter': '3/4 view',
  flat: 'flat',
  illustration: 'illustration',
};

const delivered = (file: string) => existsSync(join(ROOT, 'public', file));

/** On-screen ink width (2 px, or 3 px for bosses) converted to pixels on the delivered picture. */
function ink(a: ImageAsset): string {
  if (!Array.isArray(a.display) || !a.transparent || a.maker !== 'designer') return '—';
  // The game fits a picture's longer side to its longer on-screen side (src/game/art.ts)
  const perUnit = Math.max(...a.size) / Math.max(...a.display);
  const px = Math.max(1, Math.round(perUnit * (a.big ? 3 : 2)));
  return `${px} px`;
}

function onScreen(a: ImageAsset): string {
  if (a.display === 'full-screen') return 'full screen';
  if (a.display === 'stretch') return `stretches (keep ${a.nineSlice} px border)`;
  return `${a.display[0]}×${a.display[1]}`;
}

function describe(a: ImageAsset): string {
  if (a.maker === 'auto') return `*Auto, skip:* ${a.desc}`;
  if (a.maker === 'code') return `*Code draws it; art optional:* ${a.desc}`;
  return a.desc;
}

const imageRow = (a: ImageAsset) =>
  `| ${delivered(a.file) ? '✅' : '⬜'} | \`${a.file.replace(/^assets\//, '')}\` | ${a.size[0]}×${a.size[1]} | ${onScreen(a)} | ${ink(a)} | ${VIEW_TEXT[a.view]} | ${a.transparent ? 'yes' : '**solid**'} | ${describe(a)} |`;

const soundRow = (s: SoundAsset) =>
  `| ${delivered(s.file) ? '✅' : '⬜'} | \`${s.file.replace(/^assets\//, '')}\` | ${s.seconds} | ${s.loop ? 'yes' : 'no'} | ${s.desc} |`;

// Two assets with the same key would overwrite each other in the game: stop early.
const seen = new Set<string>();
for (const a of ASSETS) {
  if (seen.has(a.key)) throw new Error(`Duplicate asset key: ${a.key}`);
  seen.add(a.key);
}

const images = ASSETS.filter((a): a is ImageAsset & { group: string } => a.kind === 'image');
const sounds = ASSETS.filter((a): a is SoundAsset => a.kind === 'sound');
const forDesigner = images.filter((a) => a.maker === 'designer');

/** Keeps groups in the order they appear in the manifest. */
function groupsOf<T extends { group: string }>(list: T[]): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const item of list) map.set(item.group, [...(map.get(item.group) ?? []), item]);
  return map;
}

const out: string[] = [];
const line = (s = '') => out.push(s);

line('# Spark Runners: Asset List');
line();
line('> **Generated file.** Don\'t edit by hand. It is made from `src/data/assets.ts` by `npm run assets`.');
line('> ✅ means the file is already in `public/assets/`.');
line();
line('This is the handoff between the programmer (Claude Code) and the designer (ChatGPT).');
line('Every picture the game needs is listed here with its exact filename and size.');
line();

// ---- Progress summary ----
line('## Progress');
line();
line('| Priority | Designer files | Delivered |');
line('|---|---|---|');
for (const p of [1, 2, 3, 4, 5] as Priority[]) {
  const list = forDesigner.filter((a) => a.priority === p);
  if (p > 3 && list.length === 0) continue; // later worlds only get rows once their art is listed
  line(`| ${p} | ${list.length} | ${list.filter((a) => delivered(a.file)).length} |`);
}
line(`| 4–5 | more planned (see the end) | — |`);
line();

// ---- Rules ----
line('## Rules for every picture');
line();
line('**Style.** "Junkyard Comic", as approved in Design Review 01. Read `design/feedback-01.md` for the changes.');
line();
line('**Format.**');
line('- PNG, sRGB.');
line('- Real transparency wherever the Alpha column says yes: no checkerboard drawn in, no white fringe, no background.');
line();
line('**Canvas.**');
line('- Sprites sit on a square canvas, centered, with about 10% empty padding on every side.');
line('- The object should reach the padding on its longest side.');
line('- For the hero ship, the **pod** is at the exact center, because that is where the hitbox goes.');
line();
line('**Size.**');
line('- Deliver the size listed.');
line('- Close is OK, and so is 1024×1024 for anything square. A prep script trims, pads and resizes.');
line('- Draw details to suit the **On screen** size: a 64-unit robot is tiny, so a bold silhouette matters more than rivets.');
line();
line('**Facing.**');
line('- The player ship and Wingbots face **up** the screen.');
line('- Null\'s robots and bosses face **down**, toward the player.');
line('- "Any angle" means the code spins it, so make it round and evenly lit.');
line('- The code never flips or rotates the other sprites.');
line();
line('**Light and shadow.**');
line('- Light always comes from the **top-left**.');
line('- No cast shadows on sprites (the code adds drop shadows).');
line('- Keep glows tight.');
line();
line('**Ink.**');
line('- The outline is 2 px *on screen*, or 3 px for bosses and mini-bosses.');
line('- The **Ink** column gives that width in pixels on the delivered picture.');
line('- If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.');
line();
line('**Sets that must line up.** These must share the same canvas, center and footprint:');
line('- Hull stages 1–3.');
line('- Boss poses (base / attack / damaged).');
line();
line('Make the later images as edits of the first one.');
line();
line('**Hull paint.**');
line(`- Main panels use enamel ${toHex(PALETTE.heroEnamel)} plus one flat shadow tone only. No gradients.`);
line('- The game repaints those two tones for paint jobs. Don\'t use them anywhere else (lights, trim, stripes).');
line('- Patches, canopy, guns and engines use other colors, not orange or strong yellow. They keep their colors under any paint.');
line('- Keep the middle of each wing simple: stickers go there.');
line();
line('**Robots.**');
line(`- Gunmetal ${toHex(PALETTE.nullGunmetal)} with a light top plane ${toHex(PALETTE.nullGunmetalLight)} on the upper-left faces, so they show up on dark lanes.`);
line(`- One ring eye, ${toHex(PALETTE.nullRingEye)}.`);
line();
line('**Shots.**');
line(`- Player shots: white core, cyan ${toHex(PALETTE.playerShot)}.`);
line(`- Enemy shots: white-hot center, pink ${toHex(PALETTE.enemyShotFill)} fill, ${toHex(PALETTE.enemyShotRim)} rim.`);
line(`- Both get a thin dark ${toHex(PALETTE.outline)} outer ring.`);
line();
line('**Backgrounds.**');
line('- The far layer is 1024×1536 and **must tile top-to-bottom**.');
line('- Keep the center lane dark and low-detail; bright color only near the edges.');
line('- The mid layer is separate transparent **props** that the game scatters along the edges.');
line();
line('**Animation.** None needed. The code does bobbing, tilting, flashing, flame flicker and explosions (from the debris pieces).');
line();
line('**Filenames.** Use them exactly as listed, all lowercase. Paths below are inside `public/assets/` (the app icon goes in `public/pwa/`).');
line();
line('**Palette.**');
line();
line('| Name | Hex |');
line('|---|---|');
for (const [name, value] of Object.entries(PALETTE)) line(`| ${name} | ${toHex(value)} |`);
for (const [name, value] of Object.entries(WORLD_ACCENT)) line(`| accent: ${name} | ${toHex(value)} |`);
line();

// ---- Image tables (priorities 4–5 show up as soon as a world lists its art) ----
for (const p of [1, 2, 3, 4, 5] as Priority[]) {
  const inPriority = images.filter((a) => a.priority === p);
  if (inPriority.length === 0) continue;
  line(`## ${PRIORITY_TITLE[p]}`);
  line();
  for (const [group, list] of groupsOf(inPriority)) {
    line(`### ${group}`);
    line();
    line('| Done | File | Size | On screen | Ink | View | Alpha | Description |');
    line('|---|---|---|---|---|---|---|---|');
    list.forEach((a) => line(imageRow(a)));
    line();
  }
}

// ---- Planned ----
line('## Priorities 4–5: planned');
line();
line('Exact filenames get added here when we reach these milestones. The patterns show the naming.');
line();
for (const p of [4, 5] as Priority[]) {
  line(`### ${PRIORITY_TITLE[p]}`);
  line();
  line('| Group | Filename pattern | How many | Size | Notes |');
  line('|---|---|---|---|---|');
  for (const g of PLANNED.filter((g) => g.priority === p)) {
    line(`| ${g.group} | \`${g.pattern}\` | ${g.count} | ${g.size} | ${g.desc} |`);
  }
  line();
}

// ---- Sounds ----
line('## Sounds (not for the ChatGPT designer)');
line();
line('- Format: MP3, 44.1 kHz.');
line('- The game makes simple synth placeholders for all of these, so nothing is blocked.');
line('- Real sounds can come from anywhere later, as long as the filenames match.');
line();
for (const [group, list] of groupsOf(sounds)) {
  line(`### ${group}`);
  line();
  line('| Done | File | Seconds | Loops | Description |');
  line('|---|---|---|---|---|');
  list.forEach((s) => line(soundRow(s)));
  line();
}

writeFileSync(join(ROOT, 'ASSETS.md'), out.join('\n'));
console.log(`ASSETS.md written: ${forDesigner.length} designer images, ${images.length} images total, ${sounds.length} sounds.`);
