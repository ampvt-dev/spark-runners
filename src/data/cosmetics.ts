/**
 * COSMETICS: paint jobs and stickers for your ship, sold in the Hangar's
 * Paint Shop. They're just for looks: they never change how the ship flies,
 * and they don't count toward the ship's look (that's for parts).
 *
 * Paint ids start with "paint." and sticker ids with "decal." ("decal" is
 * the grown-up word for a sticker on a vehicle).
 *
 * IMPORTANT: only ever ADD new ones at the END of a list. Save codes store
 * them by their number in the list, so moving one would mix them up.
 * (tests/cosmetics.test.ts checks the order.)
 */
import { PALETTE } from './palette';
import type { Cosmetic, Decal, Paint } from './types';

/** Every pilot starts with this paint, for free. */
export const STARTER_PAINT = 'paint.amber';

export const PAINTS: Paint[] = [
  { kind: 'paint', id: 'paint.amber', name: 'Junkyard Amber', blurb: 'The color it came in. A classic!', price: 0, color: PALETTE.heroEnamel },
  { kind: 'paint', id: 'paint.rocket-red', name: 'Rocket Red', blurb: 'Bright red. Makes robots nervous.', price: 150, color: 0xe8443a },
  { kind: 'paint', id: 'paint.sky-blue', name: 'Sky Blue', blurb: 'Blue as a sunny day.', price: 150, color: 0x5aa9ff },
  { kind: 'paint', id: 'paint.zappy-lime', name: 'Zappy Lime', blurb: 'Bright green with extra zap.', price: 200, color: 0x9fe04a },
  { kind: 'paint', id: 'paint.grape-soda', name: 'Grape Soda', blurb: 'Fizzy purple. Smells like grapes. Probably.', price: 250, color: 0x9a6cf0 },
  { kind: 'paint', id: 'paint.bubblegum', name: 'Bubblegum', blurb: 'Sweet and pink. Please do not chew.', price: 300, color: 0xff7fb8 },
  { kind: 'paint', id: 'paint.lemon-zest', name: 'Lemon Zest', blurb: 'Super sunny yellow. Sunglasses on!', price: 350, color: 0xffe04f },
  { kind: 'paint', id: 'paint.snowcap', name: 'Snowcap White', blurb: 'Clean and bright, like fresh snow.', price: 450, color: 0xf2f4fa },
  { kind: 'paint', id: 'paint.robot-chrome', name: 'Robot Chrome', blurb: 'Shiny silver that shimmers. Robots will be jealous!', price: 800, color: 0xc4ccd8, shimmer: true },
  // The true ending's reward: never sold (the Paint Shop hides it until it's yours),
  // given when Static Prime is beaten (src/systems/supernova.ts). Its price is just its "worth".
  { kind: 'paint', id: 'paint.supernova-gold', name: 'Supernova Gold', blurb: 'Pure star-gold. Only true heroes wear this.', price: 5000, color: PALETTE.supernovaGold, shimmer: true, reward: 'trueEnding' },
];

export const DECALS: Decal[] = [
  { kind: 'decal', id: 'decal.star', name: 'Lucky Star', blurb: 'A bright star for a bright pilot.', price: 100, art: 'decal-star' },
  { kind: 'decal', id: 'decal.zap', name: 'Zap Bolt', blurb: 'A lightning bolt. Zzzap!', price: 100, art: 'decal-zap' },
  { kind: 'decal', id: 'decal.gear', name: 'Gear Head', blurb: 'For pilots who love fixing things.', price: 150, art: 'decal-gear' },
  { kind: 'decal', id: 'decal.stripes', name: 'Speed Stripes', blurb: 'Two stripes. Feels faster already!', price: 200, art: 'decal-stripes' },
  { kind: 'decal', id: 'decal.checker', name: 'Finish Flag', blurb: 'Black and white squares, like the end of a race.', price: 250, art: 'decal-checker' },
  { kind: 'decal', id: 'decal.happy-bolt', name: 'Happy Bolt', blurb: 'A bolt with a big grin. Hi, bolt!', price: 300, art: 'decal-happy-bolt' },
  { kind: 'decal', id: 'decal.robo-pal', name: 'Robo Pal', blurb: 'A friendly robot face. Beep boop!', price: 350, art: 'decal-robo-pal' },
  { kind: 'decal', id: 'decal.spark', name: 'Super Spark', blurb: 'The Spark Runners badge. So shiny!', price: 500, art: 'decal-spark' },
];

export const COSMETICS: Cosmetic[] = [...PAINTS, ...DECALS];

/** Finds a paint or sticker by id. A misspelled id stops the game with a clear message. */
export function getCosmetic(id: string): Cosmetic {
  const found = COSMETICS.find((c) => c.id === id);
  if (!found) throw new Error(`No paint or sticker with id "${id}"`);
  return found;
}

/** True if `id` is a paint or sticker the game knows (an old save might name one that's gone). */
export function isCosmetic(id: string): boolean {
  return COSMETICS.some((c) => c.id === id);
}
