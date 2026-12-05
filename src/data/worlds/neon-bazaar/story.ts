/**
 * THE STORY, Chapter 5: Neon Bazaar.
 *
 * The pilot, the droid and the mentor arrive dripping wet from the ocean
 * world of Coral Deep. Neon Bazaar is a whole planet of night markets, and
 * Emperor Null is buying up everything: parts, parts and more parts, all
 * shipped off to one place. By the end we know where: the Null Citadel.
 * And the Secret Shop shows where Null bought his crown and his loud voice.
 *
 * Same rules as Chapter 1 (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has at least one joke.
 *   - Emperor Null talks in CAPITALS.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'neon-bazaar' shows the market city behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH5 = 'Chapter 5: Neon Bazaar';

export const NEON_BAZAAR_STORY: StoryScene[] = [
  // --- Neon Bazaar 1: Rooftop Run -------------------------------------------------------
  {
    id: 'neon-bazaar-1-before',
    chapter: CH5,
    title: 'The Night Market',
    place: 'neon-bazaar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Dry land at last! The ocean made my bolts soggy.' },
      { who: 'mentor', text: 'Neon Bazaar. A whole planet of shops, open all night.' },
      { who: 'mentor', mood: 'worried', text: 'Shop-robots here try to sell you things. Even mid-battle.' },
      { who: 'pilot', text: "I'm not buying. I'm flying." },
    ],
  },
  {
    id: 'neon-bazaar-1-after',
    chapter: CH5,
    title: 'Attention, Shoppers',
    place: 'hangar',
    lines: [
      { who: 'null', mood: 'happy', text: 'ATTENTION SHOPPERS! EMPEROR NULL IS BUYING EVERYTHING. EVERYTHING!' },
      { who: 'droid', mood: 'worried', text: "Everything? Even socks? He doesn't even have feet!" },
      { who: 'mentor', mood: 'worried', text: "He's buying robot parts. Lots of them. For something big." },
      { who: 'pilot', text: "Then let's find out what he's building." },
    ],
  },

  // --- Neon Bazaar 2: Market Lanes ------------------------------------------------------
  {
    id: 'neon-bazaar-2-before',
    chapter: CH5,
    title: 'Market Lanes',
    place: 'neon-bazaar',
    lines: [
      { who: 'mentor', text: 'Market Lanes next. Watch for Cart Tanks rolling between stalls.' },
      { who: 'droid', mood: 'happy', text: "There's a secret shop here. Its sign keeps flying away!" },
      { who: 'pilot', text: "A shop that runs away? That's my kind of shop." },
    ],
  },
  {
    id: 'neon-bazaar-2-after',
    chapter: CH5,
    title: 'Flash Sale',
    place: 'neon-bazaar',
    lines: [
      { who: 'null', mood: 'happy', text: 'FLASH SALE! ONE FREE MEGA REGISTER. AIMED RIGHT AT YOU.' },
      { who: 'droid', mood: 'panic', text: "Free? That's the worst deal I've ever heard!" },
      { who: 'mentor', text: "It's waiting at the midnight sale, in the big plaza." },
    ],
  },

  // --- Neon Bazaar 3: Midnight Madness --------------------------------------------------
  {
    id: 'neon-bazaar-3-before',
    chapter: CH5,
    title: 'Midnight Madness',
    place: 'neon-bazaar',
    lines: [
      { who: 'mentor', mood: 'worried', text: 'A rainstorm over the plaza. Watch for lightning, and shoppers.' },
      { who: 'mentor', text: "When the Register's drawer spins, bullets spiral out. Keep moving." },
      { who: 'droid', mood: 'worried', text: 'I forgot my umbrella. And my bulletproof umbrella.' },
      { who: 'pilot', text: 'No refunds for that Register.' },
    ],
  },
  {
    id: 'neon-bazaar-3-after',
    chapter: CH5,
    title: 'The Blimp',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Register is broken! It just prints tiny receipts now.' },
      { who: 'mentor', mood: 'worried', text: "Look up. That giant blimp is shouting Null's adverts." },
      { who: 'null', mood: 'happy', text: 'BUY NULL! LOVE NULL! OBEY NULL! TERMS AND CONDITIONS APPLY.' },
      { who: 'droid', text: 'I read the small print. It just says MORE NULL.' },
      { who: 'pilot', text: 'Time to pop that blimp.' },
    ],
  },

  // --- Neon Bazaar 4: Billboard Sky -----------------------------------------------------
  {
    id: 'neon-bazaar-4-before',
    chapter: CH5,
    title: 'Billboard Sky',
    place: 'neon-bazaar',
    music: 'billboard-sky',
    lines: [
      { who: 'null', mood: 'happy', text: 'AD-BOT BLIMP! SELL THAT TAPE SHIP A ONE-WAY TICKET.' },
      { who: 'mentor', text: 'Its speakers blow you backward. Fly forward and keep shooting.' },
      { who: 'droid', mood: 'worried', text: 'If it plays one more jingle, my circuits will melt.' },
      { who: 'pilot', text: 'No sale, Null.' },
    ],
  },
  {
    id: 'neon-bazaar-4-after',
    chapter: CH5,
    title: 'Closing Time',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Blimp popped! Neon Bazaar is free!' },
      { who: 'mentor', text: "The Blimp's delivery list shows where Null sent his parts." },
      { who: 'mentor', mood: 'worried', text: 'Every single box went to one place. The Null Citadel.' },
      { who: 'null', mood: 'happy', text: 'MY CITADEL IS COMPLETE. COME VISIT. NO REFUNDS.' },
      { who: 'droid', mood: 'worried', text: 'I kept the receipt. Just in case we need a refund.' },
      { who: 'pilot', text: 'Next stop: the Null Citadel.' },
    ],
    ending: 'End of Chapter 5\nNext stop: the Null Citadel!',
  },

  // --- Secret: the Secret Shop ----------------------------------------------------------
  {
    id: 'neon-bazaar-shop-before',
    chapter: CH5,
    title: 'Secret: The Secret Shop',
    place: 'neon-bazaar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'O, P, E, N! The secret shop is open!' },
      { who: 'mentor', text: 'Dusty shelves, old crates, and lots of scrap. Help yourself.' },
      { who: 'droid', text: 'The sign says EVERYTHING FREE. My favorite price!' },
    ],
  },
  {
    id: 'neon-bazaar-shop-after',
    chapter: CH5,
    title: 'An Old Receipt',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Look! An old receipt, stuck under a shelf.' },
      { who: 'mentor', mood: 'worried', text: 'One crown. One very loud speaker. Paid for by NUL-1.' },
      { who: 'droid', mood: 'panic', text: 'So THIS is where Null got his crown!' },
      { who: 'pilot', text: 'And his very loud voice. Thanks a lot, shop.' },
    ],
  },
];
