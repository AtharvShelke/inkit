'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { HeroScene } from './HeroScene';

export interface HeroCanvas3DProps {
  dpr: number;
  isVisible: boolean;
  onDecline: () => void;
  progress: number;
  focusedSlug: string | null;
  isMobile: boolean;
  maxSatellites: number;
  enableTrails: boolean;
  enableDust: boolean;
}

export default function HeroCanvas3D({
  dpr,
  isVisible,
  onDecline,
  progress,
  focusedSlug,
  isMobile,
  maxSatellites,
  enableTrails,
  enableDust,
}: HeroCanvas3DProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={dpr}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{ position: [0, 0, 12.2], fov: 45 }}
      gl={{
        powerPreference: 'high-performance',
        antialias: true,
        stencil: false,
        alpha: true,
        depth: true,
        preserveDrawingBuffer: false,
      }}
      className="w-full h-full block"
    >
      <PerformanceMonitor onDecline={onDecline} />
      <HeroScene
        progress={progress}
        focusedSlug={focusedSlug}
        isMobile={isMobile}
        maxSatellites={maxSatellites}
        enableTrails={enableTrails}
        enableDust={enableDust}
      />
    </Canvas>
  );
}

