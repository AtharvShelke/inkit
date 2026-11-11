'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { FingerprintPlanet } from './FingerprintCore';
import { SatellitesOrbits } from './SatellitesOrbits';
import { heroProgress } from './progressRefs';
import { isViewVisible } from './sceneVisibility';
import { getReducedMotion } from '@/lib/motion';
import gsap from 'gsap';

interface HeroSceneProps {
  progress?: number;
  focusedSlug?: string | null;
  activeSlug?: string | null;
  clickedSlug?: string | null;
  onClickSatellite?: (slug: string) => void;
  onActiveSatelliteChange?: (slug: string) => void;
  isMobile?: boolean;
  maxSatellites?: number;
  enableTrails?: boolean;
  enableDust?: boolean;
}

// Deterministic PRNG for pure React render / useMemo
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// 140 ambient dust particles
function AmbientDust({ count = 140 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const teal = new THREE.Color('#00a397');
    const mint = new THREE.Color('#cfe6d3');

    for (let i = 0; i < count; i++) {
      // Cylindrical distribution around orbits
      const r = 2.0 + pseudoRandom(i * 3 + 1) * 4.5;
      const theta = pseudoRandom(i * 3 + 2) * Math.PI * 2;
      const z = (pseudoRandom(i * 3 + 3) - 0.5) * 3.5;

      pos[i * 3] = r * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(theta);
      pos[i * 3 + 2] = z;

      const c = pseudoRandom(i * 3 + 4) > 0.5 ? teal : mint;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!isViewVisible('hero') || !pointsRef.current || getReducedMotion()) return;
    pointsRef.current.rotation.z += delta * 0.015;
    pointsRef.current.rotation.x += delta * 0.008;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function HeroScene({
  progress = 0,
  focusedSlug = null,
  activeSlug = null,
  clickedSlug = null,
  onClickSatellite,
  onActiveSatelliteChange,
  isMobile = false,
  maxSatellites = 12,
  enableTrails = true,
  enableDust = true,
}: HeroSceneProps) {
  const sceneGroupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  // Camera scroll dolly keeps the full orbit inside its tracked View.
  useFrame((state) => {
    if (!isViewVisible('hero')) return;
    const curProgress = typeof progress === 'number' && progress > 0 ? progress : heroProgress.current;
    const targetZ = 12.2 - curProgress * 1.0;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.1);

    // Damped pointer parallax (rotate scene group <= 8deg, camera shift +-0.4)
    if (!isMobile && !getReducedMotion()) {
      const targetRotX = pointerTarget.current.y * ((8 * Math.PI) / 180);
      const targetRotY = pointerTarget.current.x * ((8 * Math.PI) / 180);

      if (sceneGroupRef.current) {
        sceneGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          sceneGroupRef.current.rotation.x,
          targetRotX,
          0.06
        );
        sceneGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          sceneGroupRef.current.rotation.y,
          targetRotY,
          0.06
        );
      }

      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointerTarget.current.x * 0.4, 0.06);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, pointerTarget.current.y * 0.4, 0.06);
    }

    // Expose window.__hero debug hook when SCREENSHOT=1 (design.md §7.6)
    if (typeof window !== 'undefined') {
      const isScreenshot =
        (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
        process.env.NEXT_PUBLIC_SCREENSHOT === '1';
      if (isScreenshot && sceneGroupRef.current) {
        (window as unknown as { __hero?: object }).__hero = {
          sceneGroup: sceneGroupRef.current,
          rotation: {
            x: sceneGroupRef.current.rotation.x,
            y: sceneGroupRef.current.rotation.y,
            z: sceneGroupRef.current.rotation.z,
          },
          pointer: { ...pointerTarget.current },
        };
      }
    }
  });

  // Track pointer movements
  useEffect(() => {
    if (isMobile || typeof window === 'undefined') return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTarget.current = { x: nx, y: ny };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (typeof window !== 'undefined' && (window as unknown as { __hero?: object }).__hero) {
        delete (window as unknown as { __hero?: object }).__hero;
      }
    };
  }, [isMobile]);

  // Intro sequence: 1.8s total (skip if reduced-motion)
  useEffect(() => {
    if (getReducedMotion() || !sceneGroupRef.current) return;

    const group = sceneGroupRef.current;
    gsap.fromTo(
      group.scale,
      { x: 0.82, y: 0.82, z: 0.82 },
      { x: 1, y: 1, z: 1, duration: 1.8, ease: 'expo.out' }
    );
  }, []);

  // In View architecture, the View is bound directly to the hero-visual container rect
  // Centered at X = 0 for both desktop and mobile
  const groupOffsetX = 0;

  return (
    <>
      {/* 1. Procedural Lighting (No Network HDRI) */}
      {/* Key directional light from top-left (315°) */}
      <directionalLight
        position={[-6, 6, 5]}
        intensity={1.25}
        color="#ffffff"
      />
      {/* Soft fill ambient */}
      <ambientLight intensity={0.35} color="#eef7f6" />
      {/* Thin rim light for ridges edge sheen */}
      <pointLight position={[6, -4, 3]} intensity={0.65} color="#22A9A2" />

      {/* Procedural Studio Environment via 3 Lightformers (Desktop only for peak mobile performance) */}
      {!isMobile && (
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[-6, 6, -4]}
            scale={[10, 6, 1]}
            color="#cfe6d3"
          />
          <Lightformer
            form="ring"
            intensity={2.2}
            position={[6, -3, 3]}
            scale={[8, 8, 1]}
            color="#00a397"
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[0, 9, 0]}
            scale={[14, 4, 1]}
            color="#ffffff"
          />
        </Environment>
      )}

      {/* 2. Main Scene Group */}
      <group ref={sceneGroupRef} position={[groupOffsetX, 0, 0]}>
        {/* Core Fingerprint "Planet" */}
        <FingerprintPlanet progress={progress} />

        {/* Orbit Rings and Satellites */}
        <SatellitesOrbits
          progress={progress}
          activeSlug={activeSlug || focusedSlug}
          clickedSlug={clickedSlug}
          onClickSatellite={onClickSatellite}
          onActiveSatelliteChange={onActiveSatelliteChange}
          maxSatellites={maxSatellites}
          enableTrails={enableTrails}
        />

        {/* Ambient Dust Particles */}
        {enableDust && <AmbientDust count={140} />}
      </group>
    </>
  );
}
