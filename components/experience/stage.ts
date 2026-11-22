/**
 * Ink IT Solutions — Spatial Stage Composition System (v5.2)
 * Screen-space placement architecture replacing camera orbit guesses.
 */

import { CHAPTER_STARTS, TOTAL_CHAPTER_SCREENS } from './ScrollDirector';
import {
  SpaceZoneConfig,
  SPACE_ZONE_CONFIGS,
  FOOTER_SPACE_ZONE,
  interpolateSpaceZone,
} from './space/spaceZones';

export interface StageConfig {
  chapterIndex: number;
  name: string;
  // Screen-space fractions of viewport (desktop >= 1280px)
  cx: number; // Planet center X (fraction of viewport width: 0 = left, 1 = right)
  cy: number; // Planet center Y (fraction of viewport height: 0 = top, 1 = bottom)
  diam: number; // Planet diameter as fraction of viewport height
  yawDeg: number; // Planet yaw angle in degrees
  pitchDeg: number; // Planet pitch angle in degrees
  textZone: [number, number]; // [xMin, xMax] fraction of viewport width
  sceneDim: number; // Scene dimming factor (1.0 = full brightness, 0.45 = dimmed)
  focusedSatParked?: [number, number]; // Optional parked satellite (cx, cy)
  convergeSatellites?: boolean; // Radial convergence flag
}

export const CAMERA_DISTANCE = 7.0; // D = 7.0
export const CAMERA_FOV = 38.0; // fov = 38 degrees
export const PLANET_RADIUS = 1.25; // R = 1.25, 2*R = 2.50

export const STAGE_CONFIGS: StageConfig[] = [
  // Chapter 1: Hero
  {
    chapterIndex: 0,
    name: 'Hero',
    cx: 0.26,
    cy: 0.54,
    diam: 0.62,
    yawDeg: 0,
    pitchDeg: 0,
    textZone: [0.52, 0.94],
    sceneDim: 1.0,
  },
  // Chapter 2: Welcome (About)
  {
    chapterIndex: 1,
    name: 'Welcome',
    cx: 0.74,
    cy: 0.52,
    diam: 0.56,
    yawDeg: -28,
    pitchDeg: 0,
    textZone: [0.06, 0.46],
    sceneDim: 1.0,
  },
  // Chapter 3: Capabilities (Sub-beat 0: Customer Experience)
  {
    chapterIndex: 2,
    name: 'Capabilities',
    cx: 0.22,
    cy: 0.52,
    diam: 0.48,
    yawDeg: 40,
    pitchDeg: 0,
    textZone: [0.50, 0.95],
    sceneDim: 1.0,
    focusedSatParked: [0.44, 0.50],
  },
  // Chapter 4: Packaged Solutions
  {
    chapterIndex: 3,
    name: 'Packaged',
    cx: 0.76,
    cy: 0.58,
    diam: 0.52,
    yawDeg: -40,
    pitchDeg: 0,
    textZone: [0.06, 0.48],
    sceneDim: 1.0,
  },
  // Chapter 5: Why Us
  {
    chapterIndex: 4,
    name: 'WhyUs',
    cx: 0.80,
    cy: 0.30,
    diam: 0.34,
    yawDeg: -10,
    pitchDeg: 0,
    textZone: [0.06, 0.50],
    sceneDim: 0.7,
  },
  // Chapter 6: Proof (Stats + Testimonials)
  {
    chapterIndex: 5,
    name: 'Proof',
    cx: 0.50,
    cy: 0.22,
    diam: 0.30,
    yawDeg: 0,
    pitchDeg: 0,
    textZone: [0.06, 0.94],
    sceneDim: 0.45,
  },
  // Chapter 7: Clients (Logo Wall) (§4.2)
  {
    chapterIndex: 6,
    name: 'Clients',
    cx: 0.50,
    cy: 1.12, // Large horizon arc rising from bottom edge
    diam: 0.95,
    yawDeg: 0,
    pitchDeg: 0,
    textZone: [0.06, 0.50],
    sceneDim: 0.5,
  },
  // Chapter 8: Partners & accreditations (§4.2)
  {
    chapterIndex: 7,
    name: 'Partners',
    cx: 0.86,
    cy: 0.30,
    diam: 0.30,
    yawDeg: -10,
    pitchDeg: 0,
    textZone: [0.06, 0.50],
    sceneDim: 0.6,
  },
  // Chapter 9: Consultation CTA (§4.2)
  {
    chapterIndex: 8,
    name: 'CTA',
    cx: 0.26,
    cy: 0.54,
    diam: 0.58,
    yawDeg: 0,
    pitchDeg: 0,
    textZone: [0.52, 0.94],
    sceneDim: 1.0,
    convergeSatellites: true,
  },
];

export const DESKTOP_STAGE_CONFIGS = STAGE_CONFIGS;

export const FOOTER_STAGE_CONFIG: StageConfig = {
  chapterIndex: 9,
  name: 'Footer',
  cx: 0.50,
  cy: 1.50, // Huge teal-rimmed arc at very bottom (§4.2)
  diam: 1.50,
  yawDeg: 0,
  pitchDeg: 0,
  textZone: [0.06, 0.94],
  sceneDim: 0.8,
  convergeSatellites: true,
};

export const MOBILE_STAGE_CONFIG: StageConfig = {
  chapterIndex: 0,
  name: 'MobileStage',
  cx: 0.50,
  cy: 0.24,
  diam: 0.34,
  yawDeg: 0,
  pitchDeg: 0,
  textZone: [0.06, 0.94],
  sceneDim: 1.0,
};

// Chapter 3 sub-beat yaw rotation presets
export const CH3_SUB_BEAT_YAWS = [40, 90, 140, 190];

/**
 * C2-continuous smootherstep polynomial: 6t^5 - 15t^4 + 10t^3
 * First and second derivatives are strictly zero at endpoints t=0 and t=1.
 */
export function smootherstep(min: number, max: number, value: number): number {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Interpolates stage configuration based on current scroll position.
 * Uses C2-continuous hold-and-glide spanning 0.9 screens (~0.09-0.10 scroll fraction)
 * centered on chapter boundaries with smootherstep (6t^5 - 15t^4 + 10t^3).
 */
export function getInterpolatedStage(
  scroll: number,
  isMobile: boolean,
  footerProgress: number = 0
): {
  cx: number;
  cy: number;
  diam: number;
  yawDeg: number;
  pitchDeg: number;
  textZone: [number, number];
  sceneDim: number;
  focusedSatParked?: [number, number];
  convergeSatellites: boolean;
  activeChapterIndex: number;
  space: SpaceZoneConfig;
} {
  // 8 boundaries between the 9 chapters, derived from CHAPTER_STARTS
  const boundaries = CHAPTER_STARTS.slice(1);

  // Half-window for hold-and-glide (0.9 screens glide centered on boundary)
  const GLIDE_SCREENS = 0.9;
  const W = (GLIDE_SCREENS / TOTAL_CHAPTER_SCREENS) / 2;

  // Determine which transition window we are in, or which chapter hold
  let activeChapterIndex = 0;
  let fromIdx = 0;
  let toIdx = 0;
  let blend = 0;

  let matched = false;
  for (let i = 0; i < boundaries.length; i++) {
    const b = boundaries[i];
    if (scroll < b - W) {
      // Hold chapter i
      activeChapterIndex = i;
      fromIdx = i;
      toIdx = i;
      blend = 0;
      matched = true;
      break;
    } else if (scroll <= b + W) {
      // Glide chapter i -> i + 1
      activeChapterIndex = scroll < b ? i : i + 1;
      fromIdx = i;
      toIdx = i + 1;
      blend = smootherstep(b - W, b + W, scroll);
      matched = true;
      break;
    }
  }

  if (!matched) {
    // Hold final chapter (Chapter 9: CTA, index 8)
    const lastIdx = STAGE_CONFIGS.length - 1;
    activeChapterIndex = lastIdx;
    fromIdx = lastIdx;
    toIdx = lastIdx;
    blend = 0;
  }

  // Handle Chapter 3 sub-beat yaw progression within [CHAPTER_STARTS[2], CHAPTER_STARTS[3]]
  const ch3Start = CHAPTER_STARTS[2];
  const ch3End = CHAPTER_STARTS[3];
  let ch3Yaw = CH3_SUB_BEAT_YAWS[0];

  if (scroll >= ch3Start && scroll < ch3End) {
    const subSpan = (ch3End - ch3Start) / 4;
    const subBoundaries = [
      ch3Start + subSpan,
      ch3Start + subSpan * 2,
      ch3Start + subSpan * 3,
    ];
    const subW = subSpan * 0.28;

    if (scroll < subBoundaries[0] - subW) {
      ch3Yaw = CH3_SUB_BEAT_YAWS[0];
    } else if (scroll <= subBoundaries[0] + subW) {
      const t = smootherstep(subBoundaries[0] - subW, subBoundaries[0] + subW, scroll);
      ch3Yaw = lerp(CH3_SUB_BEAT_YAWS[0], CH3_SUB_BEAT_YAWS[1], t);
    } else if (scroll < subBoundaries[1] - subW) {
      ch3Yaw = CH3_SUB_BEAT_YAWS[1];
    } else if (scroll <= subBoundaries[1] + subW) {
      const t = smootherstep(subBoundaries[1] - subW, subBoundaries[1] + subW, scroll);
      ch3Yaw = lerp(CH3_SUB_BEAT_YAWS[1], CH3_SUB_BEAT_YAWS[2], t);
    } else if (scroll < subBoundaries[2] - subW) {
      ch3Yaw = CH3_SUB_BEAT_YAWS[2];
    } else if (scroll <= subBoundaries[2] + subW) {
      const t = smootherstep(subBoundaries[2] - subW, subBoundaries[2] + subW, scroll);
      ch3Yaw = lerp(CH3_SUB_BEAT_YAWS[2], CH3_SUB_BEAT_YAWS[3], t);
    } else {
      ch3Yaw = CH3_SUB_BEAT_YAWS[3];
    }
  }

  const stageFrom = { ...STAGE_CONFIGS[fromIdx] };
  if (fromIdx === 2) {
    stageFrom.yawDeg = ch3Yaw;
  }
  const stageTo = { ...STAGE_CONFIGS[toIdx] };
  if (toIdx === 2) {
    stageTo.yawDeg = CH3_SUB_BEAT_YAWS[0];
  }

  const cx = lerp(stageFrom.cx, stageTo.cx, blend);
  const cy = lerp(stageFrom.cy, stageTo.cy, blend);
  const diam = lerp(stageFrom.diam, stageTo.diam, blend);
  const yawDeg = lerp(stageFrom.yawDeg, stageTo.yawDeg, blend);
  const pitchDeg = lerp(stageFrom.pitchDeg, stageTo.pitchDeg, blend);
  const textZone0 = lerp(stageFrom.textZone[0], stageTo.textZone[0], blend);
  const textZone1 = lerp(stageFrom.textZone[1], stageTo.textZone[1], blend);
  const sceneDim = lerp(stageFrom.sceneDim, stageTo.sceneDim, blend);

  const spaceFrom = SPACE_ZONE_CONFIGS[fromIdx] || SPACE_ZONE_CONFIGS[0];
  const spaceTo = SPACE_ZONE_CONFIGS[toIdx] || SPACE_ZONE_CONFIGS[0];
  const space = interpolateSpaceZone(spaceFrom, spaceTo, blend);

  if (isMobile) {
    if (footerProgress > 0) {
      const t = smootherstep(0, 1, Math.min(1, Math.max(0, footerProgress)));
      return {
        cx: MOBILE_STAGE_CONFIG.cx,
        cy: lerp(MOBILE_STAGE_CONFIG.cy, 1.20, t),
        diam: lerp(MOBILE_STAGE_CONFIG.diam, 0.90, t),
        yawDeg,
        pitchDeg,
        textZone: MOBILE_STAGE_CONFIG.textZone,
        sceneDim: lerp(sceneDim, FOOTER_STAGE_CONFIG.sceneDim, t),
        focusedSatParked: undefined,
        convergeSatellites: true,
        activeChapterIndex: footerProgress >= 0.5 ? 9 : activeChapterIndex,
        space: interpolateSpaceZone(space, FOOTER_SPACE_ZONE, t),
      };
    }
    return {
      cx: MOBILE_STAGE_CONFIG.cx,
      cy: MOBILE_STAGE_CONFIG.cy,
      diam: MOBILE_STAGE_CONFIG.diam,
      yawDeg,
      pitchDeg,
      textZone: MOBILE_STAGE_CONFIG.textZone,
      sceneDim,
      focusedSatParked: undefined,
      convergeSatellites: activeChapterIndex === 8,
      activeChapterIndex,
      space,
    };
  }

  if (footerProgress > 0) {
    const t = smootherstep(0, 1, Math.min(1, Math.max(0, footerProgress)));
    return {
      cx: lerp(cx, FOOTER_STAGE_CONFIG.cx, t),
      cy: lerp(cy, FOOTER_STAGE_CONFIG.cy, t),
      diam: lerp(diam, FOOTER_STAGE_CONFIG.diam, t),
      yawDeg: lerp(yawDeg, FOOTER_STAGE_CONFIG.yawDeg, t),
      pitchDeg: lerp(pitchDeg, FOOTER_STAGE_CONFIG.pitchDeg, t),
      textZone: [
        lerp(textZone0, FOOTER_STAGE_CONFIG.textZone[0], t),
        lerp(textZone1, FOOTER_STAGE_CONFIG.textZone[1], t),
      ],
      sceneDim: lerp(sceneDim, FOOTER_STAGE_CONFIG.sceneDim, t),
      focusedSatParked: undefined,
      convergeSatellites: true,
      activeChapterIndex: footerProgress >= 0.5 ? 9 : activeChapterIndex,
      space: interpolateSpaceZone(space, FOOTER_SPACE_ZONE, t),
    };
  }

  return {
    cx,
    cy,
    diam,
    yawDeg,
    pitchDeg,
    textZone: [textZone0, textZone1],
    sceneDim,
    focusedSatParked: activeChapterIndex === 2 ? stageFrom.focusedSatParked : undefined,
    convergeSatellites: activeChapterIndex === 8,
    activeChapterIndex,
    space,
  };
}

/**
 * Calculates world dimensions at camera distance D
 */
export function getWorldFrustum(
  fovDeg: number = CAMERA_FOV,
  distance: number = CAMERA_DISTANCE,
  aspect: number = 1
): { H: number; W: number } {
  const fovRad = (fovDeg * Math.PI) / 180;
  const H = 2 * distance * Math.tan(fovRad / 2);
  const W = H * aspect;
  return { H, W };
}

/**
 * Converts screen-space fractions (cx, cy, diam) into 3D world coordinates for SceneRoot
 */
export function calculateSceneRootTransform(
  cx: number,
  cy: number,
  diam: number,
  aspect: number,
  wanderX: number = 0,
  wanderY: number = 0
): {
  position: [number, number, number];
  scale: number;
} {
  const { H, W } = getWorldFrustum(CAMERA_FOV, CAMERA_DISTANCE, aspect);
  // root.position = ( (cx - 0.5)*W , (0.5 - cy)*H , 0 )
  const posX = (cx - 0.5) * W + wanderX;
  const posY = (0.5 - cy) * H + wanderY;
  // root.scale = ( ⌀ * H ) / (2 * R) where R = 1.25
  const scale = (diam * H) / (2 * PLANET_RADIUS);

  return {
    position: [posX, posY, 0],
    scale,
  };
}

/**
 * Exposes planet projected center and radius in screen pixels for QA assertion
 */
export function calculatePlanetScreenCircle(
  cx: number,
  cy: number,
  diam: number,
  windowWidth: number,
  windowHeight: number
): {
  cx: number;
  cy: number;
  r: number;
} {
  return {
    cx: Math.round(cx * windowWidth),
    cy: Math.round(cy * windowHeight),
    r: Math.round((diam * windowHeight) / 2),
  };
}
