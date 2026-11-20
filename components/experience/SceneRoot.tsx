'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { scrollDirector, CHAPTER_STARTS } from './ScrollDirector';
import {
  CAMERA_DISTANCE,
  CAMERA_FOV,
  PLANET_RADIUS,
  getInterpolatedStage,
  calculatePlanetScreenCircle,
} from './stage';
import { Planet } from './Planet';
import { Satellites, satelliteWorldPositions } from './Satellites';

export function SceneRoot() {
  const rootRef = useRef<THREE.Group>(null);
  const { size, camera } = useThree();

  useEffect(() => {
    // Register QA bridge functions
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: {
          scroll: number;
          chapter: number;
          state: unknown;
          planetScreenCircle?: () => { cx: number; cy: number; r: number };
          satelliteScreenPos?: (i: number) => { x: number; y: number };
          stage?: unknown;
        };
      };

      if (!imprintWin.__imprint) {
        imprintWin.__imprint = {
          scroll: scrollDirector.state.currentScroll,
          chapter: scrollDirector.state.activeChapter,
          state: scrollDirector.state,
        };
      }

      imprintWin.__imprint.planetScreenCircle = () => {
        const isMobile = window.innerWidth < 768;
        const stage = getInterpolatedStage(
          scrollDirector.state.currentScroll,
          isMobile,
          scrollDirector.state.footerProgress
        );
        return calculatePlanetScreenCircle(stage.cx, stage.cy, stage.diam, window.innerWidth, window.innerHeight);
      };

      imprintWin.__imprint.satelliteScreenPos = (i: number) => {
        if (i < 0 || i >= satelliteWorldPositions.length) return { x: 0, y: 0 };
        const vec = satelliteWorldPositions[i].clone().project(camera);
        return {
          x: Math.round((vec.x * 0.5 + 0.5) * window.innerWidth),
          y: Math.round((-vec.y * 0.5 + 0.5) * window.innerHeight),
        };
      };
    }
  }, [camera]);

  useFrame((state) => {
    if (!rootRef.current) return;

    if (typeof window !== 'undefined' && !(window as unknown as { __firstFrameRendered?: boolean }).__firstFrameRendered) {
      (window as unknown as { __firstFrameRendered?: boolean }).__firstFrameRendered = true;
    }

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseY, footerProgress } = scrollDirector.state;
    const isMobile = size.width < 768;
    const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

    if (isDebugFront) {
      const fovRad = (CAMERA_FOV * Math.PI) / 180;
      const H = 2 * CAMERA_DISTANCE * Math.tan(fovRad / 2);
      rootRef.current.position.set(0, 0, 0);
      rootRef.current.scale.setScalar((0.72 * H) / (2 * PLANET_RADIUS));
      rootRef.current.rotation.set(0, 0, 0);
      return;
    }

    // Get interpolated stage configuration
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    // World frustum dimensions at camera distance D
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const H = 2 * CAMERA_DISTANCE * Math.tan(fovRad / 2);
    const aspect = size.width / Math.max(1, size.height);
    const W = H * aspect;

    // Slow additive wander (±2% of W/H) in Ch1 only (hero locked)
    let wanderX = 0;
    let wanderY = 0;
    if (stage.activeChapterIndex === 0 && currentScroll < (CHAPTER_STARTS[1] ?? 0.106)) {
      wanderX = Math.sin(elapsed * 0.25) * 0.02 * W;
      wanderY = Math.cos(elapsed * 0.20) * 0.02 * H;
    }

    // Root position in world space derived from screen fraction (cx, cy)
    // root.position = ( (cx - 0.5)*W , (0.5 - cy)*H , 0 )
    const posX = (stage.cx - 0.5) * W + wanderX;
    const posY = (0.5 - stage.cy) * H + wanderY;
    rootRef.current.position.set(posX, posY, 0);

    // Root scale derived from viewport fraction: ( ⌀ * H ) / (2 * R)
    const scale = (stage.diam * H) / (2 * PLANET_RADIUS);
    rootRef.current.scale.setScalar(scale);

    // Root rotations
    // drift = sin(t * 0.1) * 0.05
    const drift = Math.sin(elapsed * 0.1) * 0.05;
    const yawRad = (stage.yawDeg * Math.PI) / 180 + drift;
    const pitchRad = (stage.pitchDeg * Math.PI) / 180 + (mouseY || 0) * 0.15;

    rootRef.current.rotation.y = yawRad;
    rootRef.current.rotation.x = pitchRad;

    // Update QA bridge stage reference
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: { stage?: unknown };
      };
      if (imprintWin.__imprint) {
        imprintWin.__imprint.stage = stage;
      }
    }
  });

  return (
    <group ref={rootRef}>
      <Planet />
      <Satellites />
    </group>
  );
}
