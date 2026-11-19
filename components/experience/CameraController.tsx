'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { scrollDirector } from './ScrollDirector';
import { satelliteWorldPositions, activeFocusedSatelliteIndex } from './Satellites';

export function CameraController() {
  const camera = useThree((state) => state.camera);
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(-0.9, -0.15, 0));
  const targetCamPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.2, 3.0));
  const targetLookAt = useRef<THREE.Vector3>(new THREE.Vector3());

  useFrame(() => {
    const { currentScroll } = scrollDirector.state;

    // Formula from §7.7:
    // phi = currentScroll * 2π * 0.9 (~324° total sweep)
    // y = 0.35 + sin(currentScroll * π) * 0.8
    // radius = 4.2 − sin(currentScroll * π) * 0.6
    // x = radius * sin(phi); z = radius * cos(phi)
    const phi = currentScroll * Math.PI * 2 * 0.9;
    const y = 0.35 + Math.sin(currentScroll * Math.PI) * 0.8;
    const radius = 4.2 - Math.sin(currentScroll * Math.PI) * 0.6;
    const x = radius * Math.sin(phi);
    const z = radius * Math.cos(phi);

    targetCamPos.current.set(x, y, z);
    camera.position.lerp(targetCamPos.current, 0.025);

    // Shift framing LEFT on first screen:
    // t = min(1, currentScroll / 0.28)
    // easeFactor = (cos(t * π) + 1) * 0.5 (1 -> 0)
    // lookAtXOffset = -0.9 * easeFactor
    const t = Math.min(1, currentScroll / 0.28);
    const easeFactor = (Math.cos(t * Math.PI) + 1) * 0.5;
    const lookAtXOffset = -0.9 * easeFactor;

    targetLookAt.current.set(lookAtXOffset, -0.15, 0);

    // Chapter 3: satellite focus blend
    if (activeFocusedSatelliteIndex >= 0 && activeFocusedSatelliteIndex < satelliteWorldPositions.length) {
      const satPos = satelliteWorldPositions[activeFocusedSatelliteIndex];
      targetLookAt.current.lerp(satPos, 0.6);
    }

    currentLookAtRef.current.lerp(targetLookAt.current, 0.035);
    camera.lookAt(currentLookAtRef.current);
  });

  return null;
}
