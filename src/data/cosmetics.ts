/**
 * COSMETICS: paint jobs and stickers for your ship, sold in the Hangar's
 * Paint Shop. They're just for looks: they never change how the ship flies,
 * and they don't count toward the ship's look (that's for parts).
 *
 * Paint ids start with "paint." and sticker ids with "decal." ("decal" is
 * the grown-up word for a sticker on a vehicle).
 *
 * EARNED ones (with `earn`) are never sold: you get them by playing, like
 * scrapping 500 robots or finding every secret (src/systems/milestones.ts).
 * The Paint Shop shows how close you are. Their price is 0 and means nothing.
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
  // Earned by playing (playtest feedback, Dec 2026): src/systems/milestones.ts
  { kind: 'paint', id: 'paint.scrapper-steel', name: 'Scrapper Steel', blurb: 'Tough blue-grey. Robots know this color.', price: 0, color: 0x6f86a6, earn: { stat: 'robots', count: 500 } },
  { kind: 'paint', id: 'paint.rumble-orange', name: 'Rumble Orange', blurb: 'Loud orange for a robot-rumbling legend.', price: 0, color: 0xff7a1f, earn: { stat: 'robots', count: 5000 } },
  { kind: 'paint', id: 'paint.copper-penny', name: 'Copper Penny', blurb: 'Shiny copper. Smells like a piggy bank.', price: 0, color: 0xc87a45, shimmer: true, earn: { stat: 'scrap', count: 25000 } },
  { kind: 'paint', id: 'paint.mystery-violet', name: 'Mystery Violet', blurb: 'Deep purple. You found every secret!', price: 0, color: 0x6a4cc4, shimmer: true, earn: { stat: 'secrets', count: 8 } },
  { kind: 'paint', id: 'paint.memory-mint', name: 'Memory Mint', blurb: 'Cool mint green. You read every Memory Chip!', price: 0, color: 0x6fe3c0, earn: { stat: 'chips', count: 15 } },
  { kind: 'paint', id: 'paint.near-miss-neon', name: 'Near Miss Neon', blurb: 'Bright zappy cyan for super dodgers.', price: 0, color: 0x43edff, shimmer: true, earn: { stat: 'closeCalls', count: 1000 } },
  { kind: 'paint', id: 'paint.starlight', name: 'Starlight', blurb: 'Pale star-blue that twinkles. So many stars!', price: 0, color: 0xcfe0ff, shimmer: true, earn: { stat: 'stars', count: 30 } },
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
  // Earned by playing (playtest feedback, Dec 2026): src/systems/milestones.ts
  { kind: 'decal', id: 'decal.bolt-jar', name: 'Bolt Jar', blurb: 'A jar stuffed with bolts. Your savings!', price: 0, art: 'decal-bolt-jar', earn: { stat: 'scrap', count: 5000 } },
  { kind: 'decal', id: 'decal.wrench', name: 'Wrench Master', blurb: 'A big wrench for a big robot scrapper.', price: 0, art: 'decal-wrench', earn: { stat: 'robots', count: 1500 } },
  { kind: 'decal', id: 'decal.treasure-map', name: 'Treasure Map', blurb: 'X marks the secret spot!', price: 0, art: 'decal-treasure-map', earn: { stat: 'secrets', count: 3 } },
  { kind: 'decal', id: 'decal.chip-reader', name: 'Chip Reader', blurb: 'A glowing Memory Chip. Beep, story time!', price: 0, art: 'decal-chip-reader', earn: { stat: 'chips', count: 5 } },
  { kind: 'decal', id: 'decal.close-call', name: 'Close Call', blurb: 'A bullet zooming right past. Whoosh! Missed!', price: 0, art: 'decal-close-call', earn: { stat: 'closeCalls', count: 100 } },
  { kind: 'decal', id: 'decal.not-a-scratch', name: 'Not a Scratch', blurb: 'A shiny shield with a check. Spotless!', price: 0, art: 'decal-not-a-scratch', earn: { stat: 'flawless', count: 5 } },
  { kind: 'decal', id: 'decal.boss-buster', name: 'Boss Buster', blurb: 'A bent boss crown. Who is boss now?', price: 0, art: 'decal-boss-buster', earn: { stat: 'bosses', count: 10 } },
  { kind: 'decal', id: 'decal.star-collector', name: 'Star Collector', blurb: 'Three gold stars, all in a row.', price: 0, art: 'decal-star-collector', earn: { stat: 'stars', count: 10 } },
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
