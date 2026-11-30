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
  constellation: string;
}

export const SPACE_ZONE_CONFIGS: SpaceZoneConfig[] = [
  // Chapter 1: Hero — Immersive deep space with pristine clarity & Orion
  {
    density: 0.05, // Pristine, unclouded deep space void framing the self-emissive planet
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2,
    asteroids: 0.4,
    galaxy: 0.45, // Celestial galaxy haze framing the upper-right sky behind Orion
    constellation: 'orion',
  },
  // Chapter 2: Welcome (About) — Ursa Major (Big Dipper Milestones)
  {
    density: 0.05,
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'ursamajor',
  },
  // Chapter 3: What we do (Capabilities) — Cygnus / Cassiopeia / Pegasus / Taurus
  {
    density: 0.05,
    lightGain: 1.1,
    greenMix: 0.62,
    stars: 0.9,
    cometsPerMin: 3,
    asteroids: 1.0,
    galaxy: 0.0,
    constellation: 'cygnus',
  },
  // Chapter 4: Packaged Solutions — Leo
  {
    density: 0.05,
    lightGain: 1.0,
    greenMix: 0.58,
    stars: 0.8,
    cometsPerMin: 1,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'leo',
  },
  // Chapter 5: Why Us — Leo
  {
    density: 0.05,
    lightGain: 0.9,
    greenMix: 0.55,
    stars: 1.0,
    cometsPerMin: 1,
    asteroids: 0.3,
    galaxy: 0.6,
    constellation: 'leo',
  },
  // Chapter 6: Proof (Testimonials) — Canis Major with Sirius
  {
    density: 0.05,
    lightGain: 1.0,
    greenMix: 0.60,
    stars: 1.0,
    cometsPerMin: 2, // Burst of 3 on entry, then 2
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'canismajor',
  },
  // Chapter 7: Clients (Logo Wall) — Ursa Minor & Polaris
  {
    density: 0.05,
    lightGain: 1.2, // Lit from below by horizon arc
    greenMix: 0.60,
    stars: 0.9,
    cometsPerMin: 1,
    asteroids: 0.8,
    galaxy: 0.0,
    constellation: 'ursaminor',
  },
  // Chapter 8: Consultation CTA — Ursa Minor & Polaris
  {
    density: 0.05,
    lightGain: 1.35,
    greenMix: 0.62,
    stars: 1.1,
    cometsPerMin: 2,
    asteroids: 0.5,
    galaxy: 0.0,
    constellation: 'ursaminor',
  },
];

export const FOOTER_SPACE_ZONE: SpaceZoneConfig = {
  density: 0.05,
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
