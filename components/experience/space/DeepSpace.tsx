'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GalaxyHaze } from './GalaxyHaze';
import { DistantGalaxy } from './DistantGalaxy';
import { Stars } from './Stars';
import { Constellations } from './Constellations';
import { NebulaVolume } from './NebulaVolume';
import { Asteroids } from './Asteroids';
import { scrollDirector } from '../ScrollDirector';

export function DeepSpace() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll } = scrollDirector.state;

    // Slow roll: ±4° based on scroll journey
    const targetRoll = Math.sin(currentScroll * Math.PI * 2) * (4 * Math.PI / 180);
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      targetRoll,
      4.0,
      delta
    );

    // Lateral drift: sin(t * 0.02) * 1.5 (individual layers apply depthFactor pointer parallax)
    const driftX = Math.sin(elapsed * 0.02) * 1.5;
    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      driftX,
      5.0,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      0.0,
      5.0,
      delta
    );
  });

  return (
    <group ref={groupRef} renderOrder={-50}>
      {/* Layer 0: Galaxy Haze + Deep Space Ambient Sky */}
      <GalaxyHaze />

      {/* Layer 0.5: Majestic Distant Spiral Galaxy */}
      <DistantGalaxy />

      {/* Layer 1: Stars Far, Mid, Near (3 Points layers) */}
      <Stars />

      {/* Layer 2: Data-Driven Constellations (lines + nodes) */}
      <Constellations />

      {/* Layer 3: Volumetric Nebula */}
      <NebulaVolume />

      {/* Layer 4: Asteroids & Comets with Ion/Dust Tails */}
      <Asteroids />
    </group>
  );
}
