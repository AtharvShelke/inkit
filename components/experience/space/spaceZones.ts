/**
 * Deep Space Zones Configuration — v5.4
 * PROMPT.md §2.3: Per-chapter parameters for density, planet light gain,
 * green tint mix (0.55..0.62), star visibility, comets/min, asteroids, galaxy, and constellations.
 * Interpolated using the identical hold-and-glide smootherstep as the planet.
 */

export interface SpaceZoneConfig {
  density: number;
  lightGain: number;
  greenMix: number;
  stars: number;
  cometsPerMin: number;
  asteroids: number;
  galaxy: number;
  constellation: 'none' | 'milestones' | 'families' | 'testimonials';
}

export const SPACE_ZONE_CONFIGS: SpaceZoneConfig[] = [
  // Chapter 1: Hero
  {
    density: 0.55,
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'none',
  },
  // Chapter 2: Welcome (About)
  {
    density: 0.65,
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'milestones',
  },
  // Chapter 3: What we do (Capabilities)
  {
    density: 0.70,
    lightGain: 1.1,
    greenMix: 0.62,
    stars: 0.9,
    cometsPerMin: 3,
    asteroids: 1.0,
    galaxy: 0.0,
    constellation: 'families',
  },
  // Chapter 4: Packaged Solutions
  {
    density: 0.85, // Dense cloud passes
    lightGain: 0.9,
    greenMix: 0.58,
    stars: 0.8,
    cometsPerMin: 1,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'none',
  },
  // Chapter 5: Why Us
  {
    density: 0.40, // Wide quiet
    lightGain: 0.8,
    greenMix: 0.55,
    stars: 1.0,
    cometsPerMin: 1,
    asteroids: 0.3,
    galaxy: 0.6,
    constellation: 'none',
  },
  // Chapter 6: Proof (Testimonials)
  {
    density: 0.60,
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2, // Burst of 3 on entry, then 2
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'testimonials',
  },
  // Chapter 7: Clients (Logo Wall)
  {
    density: 0.50,
    lightGain: 1.2, // Lit from below by horizon arc
    greenMix: 0.60,
    stars: 0.9,
    cometsPerMin: 1,
    asteroids: 0.8,
    galaxy: 0.0,
    constellation: 'none',
  },
  // Chapter 8: Partners & accreditations
  {
    density: 0.45,
    lightGain: 0.9,
    greenMix: 0.55,
    stars: 1.0,
    cometsPerMin: 1,
    asteroids: 0.3,
    galaxy: 0.6,
    constellation: 'none',
  },
  // Chapter 9: Consultation CTA
  {
    density: 0.80, // Converging glow
    lightGain: 1.35,
    greenMix: 0.62,
    stars: 1.1,
    cometsPerMin: 2,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'none',
  },
];

export const FOOTER_SPACE_ZONE: SpaceZoneConfig = {
  density: 0.35,
  lightGain: 1.1,
  greenMix: 0.58,
  stars: 1.1,
  cometsPerMin: 1,
  asteroids: 0.2,
  galaxy: 0.0,
  constellation: 'none',
};

export function interpolateSpaceZone(
  fromZone: SpaceZoneConfig,
  toZone: SpaceZoneConfig,
  t: number
): SpaceZoneConfig {
  const lerp = (a: number, b: number, factor: number) => a + (b - a) * factor;

  return {
    density: lerp(fromZone.density, toZone.density, t),
    lightGain: lerp(fromZone.lightGain, toZone.lightGain, t),
    greenMix: lerp(fromZone.greenMix, toZone.greenMix, t),
    stars: lerp(fromZone.stars, toZone.stars, t),
    cometsPerMin: lerp(fromZone.cometsPerMin, toZone.cometsPerMin, t),
    asteroids: lerp(fromZone.asteroids, toZone.asteroids, t),
    galaxy: lerp(fromZone.galaxy, toZone.galaxy, t),
    constellation: t < 0.5 ? fromZone.constellation : toZone.constellation,
  };
}
