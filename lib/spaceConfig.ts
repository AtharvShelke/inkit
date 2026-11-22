/**
 * Deep Space Environment Configuration — v5.4 (Fingerprint Futurism)
 * PROMPT.md & design.md v5.4 source of truth for palette tokens, volume bounds,
 * layer parallax ratios, quality tier budgets, and QA bridge definitions.
 */

export const SPACE_COLORS = {
  spaceVoid: '#02050A',
  dustDark: '#04120F',
  dustMid: '#0A2A22',
  dustLit: '#14473A',
  dustLitClamp: '#1C5A49',
  starNeutral: '#DCE8F0',
  starGreen: '#65DCD0',
  tailIon: '#7FE9D6',
  tailIonAlpha: 0.25,
  tailDust: '#B8C9C4',
  tailDustAlpha: 0.18,
} as const;

export function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  return [r, g, b];
}

export const SPACE_RGB_UNIFORMS = {
  spaceVoid: hexToRgb01(SPACE_COLORS.spaceVoid),
  dustDark: hexToRgb01(SPACE_COLORS.dustDark),
  dustMid: hexToRgb01(SPACE_COLORS.dustMid),
  dustLit: hexToRgb01(SPACE_COLORS.dustLit),
  dustLitClamp: hexToRgb01(SPACE_COLORS.dustLitClamp),
  starNeutral: hexToRgb01(SPACE_COLORS.starNeutral),
  starGreen: hexToRgb01(SPACE_COLORS.starGreen),
  tailIon: hexToRgb01(SPACE_COLORS.tailIon),
  tailDust: hexToRgb01(SPACE_COLORS.tailDust),
};

export const SPACE_LUMINANCE_LIMITS = {
  /** Background average relative luminance outside planet <= 0.012 */
  backgroundAverageMax: 0.012,
  /** Brightest dust in-scatter relative luminance <= 0.06 */
  brightestDustMax: 0.06,
  /** Background-only relative luminance under any text rectangle <= 0.04 (95th percentile) */
  textZoneBackgroundMax: 0.04,
  /** Full frame relative luminance under any text rectangle <= 0.16 */
  textZoneFullFrameMax: 0.16,
  /** Green-tinted stars <= 15% of star total */
  starGreenRatioMax: 0.15,
  /** Total background GPU time <= 3.0ms at 1918x917 */
  totalGpuBudgetMs: 3.0,
} as const;

export const SPACE_PARALLAX = {
  L0_GALAXY: 0.01,
  L1_STARS_FAR: 0.02,
  L1_STARS_MID: 0.05,
  L1_STARS_NEAR: 0.10,
  L2_CONSTELLATIONS: 0.05,
  L3_NEBULA: 0.25,
  L4_ASTEROIDS_MIN: 0.6,
  L4_ASTEROIDS_MAX: 1.0,
  L5_NEAR_FIELD_MIN: 1.4,
  L5_NEAR_FIELD_MAX: 1.8,
} as const;

export const POINTER_PARALLAX_DEPTH = {
  L0_GALAXY: 0.20,
  L1_STARS_FAR: 0.20,
  L1_STARS_MID: 0.35,
  L1_STARS_NEAR: 0.50,
  L2_CONSTELLATIONS: 0.35,
  L3_NEBULA: 0.60,
  L4_ASTEROIDS: 0.80,
  L5_NEAR_FIELD: 1.00,
} as const;

/**
 * Calculates pointer parallax shift in world units for a layer at a given depthFactor.
 * Shift = pointer * depthFactor * 14px mapped to focal world units at distance D = 7, FOV = 38 deg.
 * Returns { x: 0, y: 0 } on touch or reduced-motion.
 */
export function calculatePointerParallaxShift(
  pointerX: number,
  pointerY: number,
  depthFactor: number,
  viewportHeight: number = 917
): { x: number; y: number } {
  if (isTouchOrReducedMotion()) {
    return { x: 0, y: 0 };
  }

  const H = 2 * 7 * Math.tan((38 * Math.PI) / 360);
  const pxToWorld = H / Math.max(1, viewportHeight);
  const maxShiftWorld = 14 * pxToWorld;

  return {
    x: -pointerX * depthFactor * maxShiftWorld,
    y: pointerY * depthFactor * maxShiftWorld,
  };
}

export function isTouchOrReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  const isTouch = 'ontouchstart' in window || (navigator && navigator.maxTouchPoints > 0);
  const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return isTouch || isReduced;
}

export function isForcedColors(): boolean {
  if (typeof window === 'undefined') return false;
  return !!(window.matchMedia && window.matchMedia('(forced-colors: active)').matches);
}

export const SPACE_TRAVEL = 70; // World units scroll travel

export const VOLUME_BOUNDS = {
  minX: -40,
  maxX: 40,
  minY: -24,
  maxY: 24,
  zNearOffset: -10,
  zFarOffset: 60,
} as const;

export type QualityTier = 0 | 1 | 2 | 3;

export interface TierSpec {
  tier: QualityTier;
  name: string;
  scale: number;
  steps: number;
  lightMarch: boolean;
  lightSteps: number;
  temporalAccumulation: boolean;
  asteroidCount: number;
  cometCount: number;
  slabCount?: number;
  targetNebulaGpuBudgetMs: number;
}

export const QUALITY_TIERS: Record<QualityTier, TierSpec> = {
  3: {
    tier: 3,
    name: 'High',
    scale: 0.50,
    steps: 32,
    lightMarch: true,
    lightSteps: 3,
    temporalAccumulation: true,
    asteroidCount: 36,
    cometCount: 5,
    targetNebulaGpuBudgetMs: 2.2,
  },
  2: {
    tier: 2,
    name: 'Mid',
    scale: 0.40,
    steps: 20,
    lightMarch: false,
    lightSteps: 0,
    temporalAccumulation: true,
    asteroidCount: 24,
    cometCount: 3,
    targetNebulaGpuBudgetMs: 1.4,
  },
  1: {
    tier: 1,
    name: 'Low',
    scale: 0.50,
    steps: 0,
    lightMarch: false,
    lightSteps: 0,
    temporalAccumulation: false,
    asteroidCount: 14,
    cometCount: 2,
    slabCount: 16,
    targetNebulaGpuBudgetMs: 0.9,
  },
  0: {
    tier: 0,
    name: 'Static',
    scale: 1.0,
    steps: 0,
    lightMarch: false,
    lightSteps: 0,
    temporalAccumulation: false,
    asteroidCount: 0,
    cometCount: 0,
    targetNebulaGpuBudgetMs: 0.0,
  },
};

export const MOBILE_TIER_CONSTRAINTS = {
  maxTier: 2 as QualityTier,
  maxScale: 0.35,
  maxSteps: 14,
  targetNebulaGpuBudgetMs: 1.6,
};

export interface SpaceQABridge {
  tier: QualityTier;
  forcedTier: QualityTier | null;
  zone: string;
  spaceZ: number;
  nebulaMs: number;
  cometCount: number;
  constellation: string;
  noiseGenerationMs?: number;
  gpuTimers?: Record<string, number>;
  spawnComet?: (force?: boolean, isSlow?: boolean) => void;
  spawnSlowComet?: () => void;
  triggerIdleComet?: () => void;
  triggerIdlePulse?: () => void;
  idleState?: {
    idleSec: number;
    cometTriggered: boolean;
    pulseTriggered: boolean;
    pulseIntensity: number;
  };
  forcedColors?: boolean;
  verifyTimingMatch?: (fromCh?: number, toCh?: number) => {
    maxDiff: number;
    passed: boolean;
    samples: { scroll: number; planetProgress: number; densityProgress: number; diff: number }[];
  };
}
