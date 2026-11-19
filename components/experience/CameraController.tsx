'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { scrollDirector } from './ScrollDirector';
import { satelliteWorldPositions, activeFocusedSatelliteIndex } from './Satellites';

export function CameraController() {
  const camera = useThree((state) => state.camera);
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(1.50, -0.15, 0));
  const targetCamPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.35, 5.2));
  const targetLookAt = useRef<THREE.Vector3>(new THREE.Vector3());

  useFrame(() => {
    const { currentScroll } = scrollDirector.state;
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    const isTablet = typeof window !== 'undefined' ? window.innerWidth >= 768 && window.innerWidth < 1024 : false;

    // Stable vantage point: orbits stay fixed in space like real planetary rings
    // The camera maintains a front-facing perspective rather than orbiting 324° around the scene
    const yOffset = isMobile ? 0.45 : 0.35;
    const y = yOffset + Math.sin(currentScroll * Math.PI) * 0.30;

    // Distance multiplier: slightly larger on mobile for comfortable framing
    const distScale = isMobile ? 1.25 : isTablet ? 1.12 : 1.0;
    const baseRadius = (5.2 - Math.sin(currentScroll * Math.PI) * 0.35) * distScale;

    // Subtle mouse depth parallax without revolving the camera around the world
    const { mouseX, mouseY } = scrollDirector.state;
    const parallaxX = mouseX * 0.12;
    const parallaxY = mouseY * 0.08;

    targetCamPos.current.set(parallaxX, y + parallaxY, baseRadius);
    camera.position.lerp(targetCamPos.current, 0.035);

    // Desktop framing: shift planet to left ~28% of viewport on hero (optical two-zone balance)
    // Mobile: center the planet so stacked editorial typography sits cleanly beneath
    const t = Math.min(1, currentScroll / 0.28);
    const easeFactor = (Math.cos(t * Math.PI) + 1) * 0.5;
    const baseLookAtX = isMobile ? 0 : 1.50;
    const lookAtXOffset = baseLookAtX * easeFactor;
    const lookAtYOffset = isMobile ? -0.35 : -0.15;

    targetLookAt.current.set(lookAtXOffset, lookAtYOffset, 0);

    // Chapter 3: Smooth satellite focus blend
    if (activeFocusedSatelliteIndex >= 0 && activeFocusedSatelliteIndex < satelliteWorldPositions.length) {
      const satPos = satelliteWorldPositions[activeFocusedSatelliteIndex];
      // Keep planet anchor in view while giving focus weight to the satellite
      const blendWeight = isMobile ? 0.35 : 0.55;
      targetLookAt.current.lerp(satPos, blendWeight);
    }

    currentLookAtRef.current.lerp(targetLookAt.current, 0.038);
    camera.lookAt(currentLookAtRef.current);
  });

  return null;
}
