'use client';

import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { FingerprintPlanet } from './FingerprintCore';
import { SatellitesOrbits } from './SatellitesOrbits';
import { heroProgress, heroEntrance } from './progressRefs';
import { isViewVisible } from './sceneVisibility';
import { getReducedMotion } from '@/lib/motion';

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

// 64 subtle atmospheric micro-particulates across 3 volumetric depth layers (Muted Sage, Platinum, Champagne)
function AmbientDust({ count = 64 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const mutedSage = new THREE.Color('#8BB2A6');
    const starlight = new THREE.Color('#DDE9E7');
    const champagne = new THREE.Color('#D9C59A');
    const deepTeal = new THREE.Color('#145A50');

    for (let i = 0; i < count; i++) {
      // 3 spatial depth tiers
      const tier = i % 3;
      let r = 2.0;
      let z = 0;

      if (tier === 0) {
        // Foreground particles: closer to camera (z: +2.5 to +5.5), very sparse
        r = 3.5 + pseudoRandom(i * 3 + 1) * 5.0;
        z = 2.5 + pseudoRandom(i * 3 + 3) * 3.0;
      } else if (tier === 1) {
        // Midground particles: floating around fingerprint and orbits (z: -1.5 to +2.0)
        r = 2.5 + pseudoRandom(i * 3 + 1) * 6.5;
        z = -1.5 + pseudoRandom(i * 3 + 3) * 3.5;
      } else {
        // Deep background stardust: wide volume (z: -3.0 to -7.5)
        r = 3.5 + pseudoRandom(i * 3 + 1) * 8.0;
        z = -3.0 - pseudoRandom(i * 3 + 3) * 4.5;
      }

      const theta = pseudoRandom(i * 3 + 2) * Math.PI * 2;
      pos[i * 3] = r * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(theta);
      pos[i * 3 + 2] = z;

      const roll = pseudoRandom(i * 3 + 4);
      const c =
        roll > 0.65
          ? starlight
          : roll > 0.38
            ? mutedSage
            : roll > 0.18
              ? champagne
              : deepTeal;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!isViewVisible('hero') || !pointsRef.current || getReducedMotion()) return;
    pointsRef.current.rotation.z += delta * 0.003;
    pointsRef.current.rotation.x += delta * 0.0015;

    const emergence = heroEntrance?.fingerprintEmergence ?? 1.0;
    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(0.06, 0.15, emergence);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.022}
        vertexColors
        transparent
        opacity={0.14}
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
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const goldRimLightRef = useRef<THREE.DirectionalLight>(null);

  // On desktop, offset so the 3D scene spans the screen with the planet core
  // positioned gracefully at the architectural threshold and pushed deeper into background depth
  const groupOffsetX = isMobile ? 0 : -7.2;
  const groupOffsetY = isMobile ? 1.4 : 0.2;
  const finalGroupZ = isMobile ? -1.8 : -2.8;

  // Camera scroll dolly keeps the full orbit inside its tracked View.
  useFrame((state, delta) => {
    if (!isViewVisible('hero')) return;
    const dt = Math.min(delta, 0.05);
    const isReduced = getReducedMotion();
    const curProgress = typeof progress === 'number' && progress > 0 ? progress : heroProgress.current;

    // Cinematic Camera Choreography:
    // Macro framing (cameraDistance: 10.5, cameraAngle: 0.10) pulls back smoothly to epic hero perspective (16.5, 0)
    const entranceCamDist = isReduced ? 16.5 : (heroEntrance?.cameraDistance ?? 16.5);
    const entranceCamAngle = isReduced ? 0 : (heroEntrance?.cameraAngle ?? 0);
    const targetZ = entranceCamDist - curProgress * 1.5;
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 4.5, dt);

    // Dynamic Opening Lighting Emergence:
    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(0.15, 1.85, emergence);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(0.06, 1.10, emergence);
    }
    if (goldRimLightRef.current) {
      goldRimLightRef.current.intensity = THREE.MathUtils.lerp(0.04, 0.65, emergence);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(0.05, 0.85, emergence);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.12, 0.45, emergence);
    }

    // Dynamic Opening Spatial Transition:
    // Settle from screen center [0, 0, 0] to left-column background target [groupOffsetX, groupOffsetY, finalGroupZ]
    const settle = isReduced ? 1.0 : (heroEntrance?.settleProgress ?? 1.0);
    const targetGroupZ = isReduced ? finalGroupZ : (heroEntrance?.sceneGroupZ ?? finalGroupZ);

    if (sceneGroupRef.current) {
      const targetX = THREE.MathUtils.lerp(0, groupOffsetX, settle);
      const targetY = THREE.MathUtils.lerp(0, groupOffsetY, settle);
      const targetZPos = THREE.MathUtils.lerp(0, targetGroupZ, settle);
      sceneGroupRef.current.position.set(targetX, targetY, targetZPos);

      const targetScale = THREE.MathUtils.lerp(1.10, 1.0, settle);
      sceneGroupRef.current.scale.set(targetScale, targetScale, targetScale);
    }

    // Pointer Parallax (design.md §9 Immersion Contract: ±8° tilt, ±0.4 camera)
    const pointerX = isReduced ? 0 : (state.pointer?.x ?? 0);
    const pointerY = isReduced ? 0 : (state.pointer?.y ?? 0);

    // Subtle ±8 deg tilt following pointer when settled
    const targetRotX = -pointerY * 0.12 * settle;
    const targetRotY = pointerX * 0.14 * settle;

    if (sceneGroupRef.current) {
      sceneGroupRef.current.rotation.x = THREE.MathUtils.damp(
        sceneGroupRef.current.rotation.x,
        targetRotX,
        4.0,
        dt
      );
      sceneGroupRef.current.rotation.y = THREE.MathUtils.damp(
        sceneGroupRef.current.rotation.y,
        targetRotY,
        4.0,
        dt
      );
    }

    // Camera parallax opposing pointer for profound 3D depth layer separation
    const camParallaxX = pointerX * 0.40 * settle;
    const camParallaxY = pointerY * 0.30 * settle;
    const camAngleX = Math.sin(entranceCamAngle) * 1.5;
    const camAngleY = (Math.cos(entranceCamAngle) - 1.0) * 0.8;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      camAngleX + camParallaxX,
      4.0,
      dt
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      camAngleY + camParallaxY,
      4.0,
      dt
    );

    // Expose window.__hero debug hook when SCREENSHOT=1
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
          pointer: { x: pointerX, y: pointerY },
        };
      }
    }
  });

  // Cleanup debug hook on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && (window as unknown as { __hero?: object }).__hero) {
        delete (window as unknown as { __hero?: object }).__hero;
      }
    };
  }, []);

  return (
    <>
      {/* ============================================================
          1. COHESIVE PROCEDURAL STUDIO LIGHTING (Cinematic Enterprise Atmosphere)
          - Master key light: upper-front-left for sculpted ridge crests and natural falloff
          - Atmospheric fill light: front-right bridging to the illuminated editorial zone
          - Muted sage-teal rim: back-left defining spatial silhouette
          - Champagne starlight rim: back-right echoing the primary orbit accent
          - Environmental ambient: soft deep-forest ambient illumination
          ============================================================ */}
      <directionalLight
        ref={keyLightRef}
        position={[-4.5, 6.0, 5.5]}
        intensity={1.85}
        color="#F8FAF9"
      />
      <directionalLight
        ref={fillLightRef}
        position={[5.5, 3.5, 4.0]}
        intensity={0.85}
        color="#EBF2F0"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-6.0, 1.2, -2.5]}
        intensity={1.10}
        color="#5A8E85"
      />
      {/* Restrained Champagne Gold Rim Accent */}
      <directionalLight
        ref={goldRimLightRef}
        position={[6.0, -2.5, -2.0]}
        intensity={0.65}
        color="#C8B282"
      />
      <directionalLight
        position={[-1.0, -5.0, 2.5]}
        intensity={0.40}
        color="#0B2E29"
      />
      <ambientLight ref={ambientLightRef} intensity={0.45} color="#0D3F38" />

      {/* ============================================================
          2. MAIN 3D SCENE GROUP (Pushed behind in Z for depth)
          ============================================================ */}
      <group ref={sceneGroupRef} position={[groupOffsetX, groupOffsetY, finalGroupZ]}>
        {/* Core Fingerprint Sculptural Planet */}
        <FingerprintPlanet progress={progress} />

        {/* Multi-Planar Orbit Rings and Platinum Satellites */}
        <SatellitesOrbits
          progress={progress}
          activeSlug={focusedSlug || activeSlug}
          clickedSlug={clickedSlug}
          onClickSatellite={onClickSatellite}
          onActiveSatelliteChange={onActiveSatelliteChange}
          maxSatellites={maxSatellites}
          enableTrails={enableTrails}
        />

        {/* Ambient 3D Volumetric Dust Particles */}
        {enableDust && <AmbientDust count={64} />}
      </group>
    </>
  );
}
