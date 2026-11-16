/**
 * Module-level 3D progress refs (0-1) updated on scroll.
 * Avoids React re-renders per animation frame while driving 3D interpolation
 * across the single WebGL canvas.
 */

export const heroProgress = {
  current: 0,
};

export const architectureProgress = {
  current: 0,
};

export const ctaProgress = {
  current: 0,
};

export const ctaHoverState = {
  isHovered: false,
};

/**
 * Opening entrance sequence state for Hero scene
 * Controls translation from screen center [0,0,0] to column anchor [groupOffsetX, groupOffsetY, sceneGroupZ]
 * and sequential SAP ecosystem orbital unveiling (one orbit at a time).
 */
export const heroEntrance = {
  settleProgress: 1, // 0 = centered intro, 1 = settled at final column offset
  speedMultiplier: 1, // orbital velocity multiplier
  fingerprintScale: 1, // scale multiplier for fingerprint
  fingerprintEmergence: 1, // 0 = dark/unlit, 1 = fully illuminated
  orbitProgress: 1, // global orbit visibility (fallback)
  orbitProgresses: [1, 1, 1, 1, 1] as [number, number, number, number, number], // individual 5 orbits unveiling
  satelliteScales: [1, 1, 1, 1] as [number, number, number, number], // scale of each of the 4 satellites
  cameraDistance: 16.5, // camera distance in Z (macro 10.5 -> epic pullback to 16.5)
  cameraAngle: 0, // subtle cinematic camera angle in radians
  sceneGroupZ: -2.8, // pushes the entire planet and orbits back into background depth
  isComplete: true,
};

export function setHeroEntrance(
  settle: number,
  speed: number,
  complete: boolean = false,
  extra?: {
    fpScale?: number;
    fpEmergence?: number;
    orbitProgress?: number;
    orbitProgresses?: [number, number, number, number, number];
    satScales?: [number, number, number, number];
    cameraDistance?: number;
    cameraAngle?: number;
    sceneGroupZ?: number;
  }
) {
  heroEntrance.settleProgress = Math.max(0, Math.min(1, settle));
  heroEntrance.speedMultiplier = Math.max(0.2, speed);
  heroEntrance.isComplete = complete;
  if (extra?.fpScale !== undefined) heroEntrance.fingerprintScale = extra.fpScale;
  if (extra?.fpEmergence !== undefined) heroEntrance.fingerprintEmergence = extra.fpEmergence;
  if (extra?.orbitProgress !== undefined) {
    heroEntrance.orbitProgress = extra.orbitProgress;
    if (!extra.orbitProgresses) {
      heroEntrance.orbitProgresses = [
        extra.orbitProgress,
        extra.orbitProgress,
        extra.orbitProgress,
        extra.orbitProgress,
        extra.orbitProgress,
      ];
    }
  }
  if (extra?.orbitProgresses !== undefined) heroEntrance.orbitProgresses = extra.orbitProgresses;
  if (extra?.satScales !== undefined) heroEntrance.satelliteScales = extra.satScales;
  if (extra?.cameraDistance !== undefined) heroEntrance.cameraDistance = extra.cameraDistance;
  if (extra?.cameraAngle !== undefined) heroEntrance.cameraAngle = extra.cameraAngle;
  if (extra?.sceneGroupZ !== undefined) heroEntrance.sceneGroupZ = extra.sceneGroupZ;
}

export function setHeroProgress(value: number) {
  heroProgress.current = Math.max(0, Math.min(1, value));
}

export function setArchitectureProgress(value: number) {
  architectureProgress.current = Math.max(0, Math.min(1, value));
}

export function setCtaProgress(value: number) {
  ctaProgress.current = Math.max(0, Math.min(1, value));
}

export function setCtaHovered(value: boolean) {
  ctaHoverState.isHovered = value;
}
