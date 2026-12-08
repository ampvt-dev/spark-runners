/**
 * DIFFICULTY: Cadet (for younger pilots) and Ace.
 *
 * These multiply the base numbers in the data files. They are never
 * written into the item data itself (PLAN.md section 3.5).
 */

export type DifficultyId = 'cadet' | 'ace';

export interface Difficulty {
  enemyArmor: number; // × robot armor
  bulletSpeed: number; // × robot bullet speed
  enemyFireRate: number; // × how often robots and bosses shoot (1.3 = 30% more often)
  punch: number; // × how much robot bullets (and crashes) hurt; each world adds its own punch (src/systems/toughness.ts)
  robotSpeed: number; // × how fast flying robots move
  waveDensity: number; // × how often random flyers show up
  priceMult: number; // × shop prices (used from M3)
  scrapMult: number; // × scrap dropped
  keepOnFail: number; // share of this run's scrap you keep when your ship goes down
  magnet: number; // how far away pickups start flying to you, in units
  startPowerCore: string;
  bonusShield: number; // × shield capacity
}

export const DIFFICULTY: Record<DifficultyId, Difficulty> = {
  cadet: {
    enemyArmor: 0.8,
    bulletSpeed: 0.7,
    enemyFireRate: 1.0,
    punch: 1,
    robotSpeed: 1,
    waveDensity: 0.85,
    priceMult: 0.75,
    scrapMult: 1.0,
    keepOnFail: 1.0,
    magnet: 240,
    startPowerCore: 'power.dynamo',
    bonusShield: 1.5,
  },
  // Ace was too easy (playtest, Dec 2026): tougher robots that shoot faster and more often
  ace: {
    enemyArmor: 1.25,
    bulletSpeed: 1.15,
    enemyFireRate: 1.3,
    punch: 1,
    robotSpeed: 1,
    waveDensity: 1.2,
    priceMult: 1.0,
    scrapMult: 1.0,
    keepOnFail: 0.5,
    magnet: 90,
    startPowerCore: 'power.battery-can', // Aces have to buy the Dynamo
    bonusShield: 1.0,
  },
};

/**
 * SUPERNOVA MODE: unlocked by beating the campaign. These multiply ON TOP of
 * Cadet or Ace (PLAN.md section 3.5), so a Cadet can play Supernova too:
 * a Supernova Cadet's robots are about as tough as a campaign Ace's.
 * src/systems/supernova.ts puts the two together (difficultyFor).
 */
export const SUPERNOVA = {
  enemyArmor: 1.6, // × robot armor
  bulletSpeed: 1.25, // × robot bullet speed
  waveDensity: 1.4, // × how often random flyers show up
  scrapMult: 2.5, // × scrap dropped
  extraWaves: true, // waves marked supernovaOnly come too (and the echo waves, see src/systems/elites.ts)
  eliteVariants: true, // gold ELITE robots lead the formations
} as const;

/**
 * Carry-over (decision D4): true = a pilot keeps their ship parts and scrap
 * when Supernova begins. false = Supernova starts with the starter ship and
 * no scrap. It's this one switch.
 */
export const SUPERNOVA_CARRY_OVER = true;
