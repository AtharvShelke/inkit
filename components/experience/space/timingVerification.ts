/**
 * Stage & Space Timing Match Verification — v5.4
 * Confirms that the planet translation and deep space environment (density, lighting, stars)
 * share the identical single driver and glide curves without independent smoothing chains.
 * Asserts timing difference <= 1% (0.01) across all chapter boundaries.
 */

import { CHAPTER_STARTS, TOTAL_CHAPTER_SCREENS } from '../ScrollDirector';
import { getInterpolatedStage, STAGE_CONFIGS } from '../stage';
import { SPACE_ZONE_CONFIGS } from './spaceZones';

export interface TimingMatchResult {
  maxDiff: number;
  passed: boolean;
  samples: {
    scroll: number;
    planetProgress: number;
    densityProgress: number;
    diff: number;
  }[];
}

export function verifyTimingMatch(fromChapter: number = 0, toChapter: number = 1): TimingMatchResult {
  const isMobile = false;
  const fromIdx = Math.max(0, Math.min(STAGE_CONFIGS.length - 1, fromChapter));
  const toIdx = Math.max(0, Math.min(STAGE_CONFIGS.length - 1, toChapter));

  const boundaries = CHAPTER_STARTS.slice(1);
  const b = boundaries[fromIdx];
  const GLIDE_SCREENS = 0.9;
  const W = (GLIDE_SCREENS / TOTAL_CHAPTER_SCREENS) / 2;

  const samples: {
    scroll: number;
    planetProgress: number;
    densityProgress: number;
    diff: number;
  }[] = [];

  const stageFrom = STAGE_CONFIGS[fromIdx];
  const stageTo = STAGE_CONFIGS[toIdx];
  const densityFrom = SPACE_ZONE_CONFIGS[fromIdx]?.density ?? 0.55;
  const densityTo = SPACE_ZONE_CONFIGS[toIdx]?.density ?? 0.55;

  const totalPlanetDist = Math.hypot(
    stageTo.cx - stageFrom.cx,
    stageTo.cy - stageFrom.cy,
    stageTo.diam - stageFrom.diam
  );

  const steps = 40;
  let maxDiff = 0;

  for (let s = 0; s <= steps; s++) {
    const scroll = (b - W) + ((2 * W) * s) / steps;
    const stage = getInterpolatedStage(scroll, isMobile, 0);

    const currentPlanetDist = Math.hypot(
      stage.cx - stageFrom.cx,
      stage.cy - stageFrom.cy,
      stage.diam - stageFrom.diam
    );

    const planetProgress = totalPlanetDist > 0.0001
      ? Math.max(0, Math.min(1, currentPlanetDist / totalPlanetDist))
      : s / steps;

    const densityProgress = Math.abs(densityTo - densityFrom) > 0.0001
      ? Math.max(0, Math.min(1, (stage.space.density - densityFrom) / (densityTo - densityFrom)))
      : planetProgress;

    const diff = Math.abs(planetProgress - densityProgress);
    if (diff > maxDiff) {
      maxDiff = diff;
    }

    samples.push({
      scroll,
      planetProgress,
      densityProgress,
      diff,
    });
  }

  const passed = maxDiff <= 0.01; // Within 1%

  if (typeof console !== 'undefined') {
    console.log(
      `[TimingMatch] Ch${fromChapter + 1} -> Ch${toChapter + 1} Glide: Max Timing Diff = ${(maxDiff * 100).toFixed(4)}% (${passed ? 'PASS <= 1%' : 'FAIL'})`
    );
  }

  return {
    maxDiff,
    passed,
    samples,
  };
}
