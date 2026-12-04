/**
 * NAMES: the story characters, pilot callsigns for the "random name"
 * button, and the avatars. Add your own callsigns to the list!
 */

/** The droid sidekick and the mentor. Change a name here and the whole story uses it. */
export const DROID_NAME = 'Sprocket';
export const MENTOR_NAME = 'Old Kestrel';

export const CALLSIGNS = [
  'Bolt', 'Nova', 'Comet', 'Zip', 'Blaze', 'Pixel', 'Jet', 'Turbo',
  'Ziggy', 'Rocket', 'Sparky', 'Dash', 'Orbit', 'Gizmo', 'Nugget', 'Ace',
];

/** The six pilot pictures. Each one is the portrait 'portrait-<avatar>-neutral'. */
export const AVATARS = ['hero-1', 'hero-2', 'hero-3', 'hero-4', 'hero-5', 'hero-6'];

export const avatarPortrait = (avatar: string) => `portrait-${AVATARS.includes(avatar) ? avatar : 'hero-1'}-neutral`;

/** Longest pilot name, in letters. */
export const NAME_MAX = 10;
