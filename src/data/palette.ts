/**
 * PALETTE: the official Spark Runners colors.
 *
 * These come from the designer's style guide ("Junkyard Comic", Design Review 01).
 * Placeholder shapes, code-drawn bullets and the HUD all use these, so the
 * game already matches the real art before the art exists.
 *
 * Colors are written as 0xRRGGBB, the way Phaser likes them.
 */
export const PALETTE = {
  outline: 0x211a2b, // dark ink line around everything
  heroEnamel: 0xf6a436, // the hero ship's main amber paint (recolored by paint jobs)
  heroPatch: 0xe46a53, // mismatched scrap patches
  canopy: 0x2c8c89, // the hero's cockpit glass
  nullGunmetal: 0x66557f, // Null's robots
  nullGunmetalLight: 0xb3a3d3, // light top plane so robots show up on dark lanes
  nullRingEye: 0xc59bf0, // every robot's single glowing eye
  playerShot: 0x43edff, // cyan: always the player's bullets
  enemyShotFill: 0xff9fbd, // pink: always the robots' bullets
  enemyShotRim: 0xff428d,
  rustfallLane: 0x794638, // the dark clay in the middle of Rustfall levels
  supernovaGold: 0xffd277, // Supernova Mode's star-gold theme
} as const;

/** One accent color per world, for scenery edges, briefing art and map nodes. */
export const WORLD_ACCENT = {
  rustfall: 0xc78458,
  frostline: 0xa1c7ef,
  verdance: 0x85be6a,
  'coral-deep': 0x49b4a7,
  'neon-bazaar': 0x4fd8e8, // neon cyan (its signs are cyan and violet)
  'null-citadel': 0xaf92ec,
  'junk-dimension': 0xb1a565,
  'far-rift': 0x8897ff,
} as const;

/** Turns 0xRRGGBB into "#RRGGBB" (for documents and CSS). */
export function toHex(color: number): string {
  return '#' + color.toString(16).padStart(6, '0').toUpperCase();
}
