/**
 * GROUND TARGET ART: the designer's list rows (ASSETS.md) for one world's
 * ground targets. Every world asks for the same four pictures, at the same sizes:
 *
 *   heap:   a heap of scrap            (96 on screen)
 *   turret: a gun turret's body        (96 on screen)
 *   gun:    the gun on top of it       (64 on screen; the code turns it to aim, so make it round)
 *   base:   a little base or bunker    (128 on screen)
 *
 * Each world's assets.ts calls groundArt() with its own names and descriptions:
 *
 *   ...section(4, 'Frostline ground targets', groundArt('frostline', FL, {
 *     heap: ['ice-heap', 'Frozen Junk: ...'],
 *     turret: ['ice-turret', 'Icicle Turret body: ...', 'Icicle Turret gun: ...'],
 *     base: ['snow-fort', 'Snow Fort: ...'],
 *   })),
 *
 * The keys come out as ground-<world>-<name> (and ground-<world>-<name>-gun),
 * the same names the ground targets use in the world's enemies.ts.
 */
import { type Base, img } from '../assetKit';

/** Rules that go on the end of every ground target's description. */
const ON_THE_GROUND = ' It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets).';

/** What to say about each of a world's ground targets: [name, description]. */
export interface GroundArtText {
  heap: [string, string];
  turret: [string, string, string]; // [name, the body, the gun on top]
  base: [string, string];
}

export function groundArt(world: string, color: number, text: GroundArtText): Base[] {
  const key = (name: string) => `ground-${world}-${name}`;
  const look = { shape: 'robot' as const, color };
  const [turret, body, gun] = text.turret;
  return [
    img(key(text.heap[0]), 'ground', 512, [96, 96], 'top-down', text.heap[1] + ON_THE_GROUND, look),
    img(key(turret), 'ground', 512, [96, 96], 'top-down', body + ' Body only: the gun is a separate picture on top, so leave the middle plain.' + ON_THE_GROUND, look),
    img(key(turret) + '-gun', 'ground', 256, [64, 64], 'top-down-round', gun + ' The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN.', look),
    img(key(text.base[0]), 'ground', 512, [128, 128], 'top-down', text.base[1] + ON_THE_GROUND, look),
  ];
}
