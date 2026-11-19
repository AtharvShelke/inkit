'use client';

import React, { useRef, useMemo, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { SafeHtml } from '@/components/three/SafeHtml';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { scrollDirector } from './ScrollDirector';

// Store current world positions of satellites for camera focus blending
export const satelliteWorldPositions: THREE.Vector3[] = [
  new THREE.Vector3(),
  new THREE.Vector3(),
  new THREE.Vector3(),
  new THREE.Vector3(),
];

export let activeFocusedSatelliteIndex: number = -1;

export function Satellites() {
  const satelliteMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pointLightRefs = useRef<(THREE.PointLight | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const ribbonWidth = 0.038;

  // Ring geometries
  const ringGeometries = useMemo(() => {
    return CAPABILITY_FAMILIES.map((fam) => {
      const inner = fam.orbitRadius - ribbonWidth / 2;
      const outer = fam.orbitRadius + ribbonWidth / 2;
      return new THREE.RingGeometry(inner, outer, 96);
    });
  }, []);

  // Ring materials
  const ringMaterials = useMemo(() => {
    return CAPABILITY_FAMILIES.map((fam) => {
      return new THREE.MeshBasicMaterial({
        color: new THREE.Color(fam.color),
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
    });
  }, []);

  // Satellite materials
  const satelliteMaterials = useMemo(() => {
    return CAPABILITY_FAMILIES.map((fam) => {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color(fam.color),
        emissive: new THREE.Color(fam.emissiveColor),
        emissiveIntensity: 1.2,
        roughness: 0.25,
        metalness: 0.15,
      });
    });
  }, []);

  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(0.18, 32, 32), []);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const { currentScroll } = scrollDirector.state;

    // Detect Chapter 3 sub-beat
    // Chapter 3 is [0.31, 0.58], 4 sub-beats:
    // Beat 0: [0.310, 0.377]
    // Beat 1: [0.377, 0.445]
    // Beat 2: [0.445, 0.512]
    // Beat 3: [0.512, 0.580]
    let focusedBeat = -1;
    if (currentScroll >= 0.31 && currentScroll <= 0.58) {
      const beatProgress = (currentScroll - 0.31) / (0.58 - 0.31);
      focusedBeat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
    }
    activeFocusedSatelliteIndex = focusedBeat;

    // Chapter 7 radial convergence: orbitRadius *= lerp(1, 0.35, progress)
    let radialMultiplier = 1.0;
    if (currentScroll >= 0.94) {
      const c7Progress = Math.min(1, Math.max(0, (currentScroll - 0.94) / 0.11));
      radialMultiplier = THREE.MathUtils.lerp(1, 0.35, c7Progress);
    }

    CAPABILITY_FAMILIES.forEach((fam, idx) => {
      const mesh = satelliteMeshRefs.current[idx];
      const ringMesh = ringMeshRefs.current[idx];
      const light = pointLightRefs.current[idx];
      const mat = satelliteMaterials[idx];
      const ringMat = ringMaterials[idx];

      if (!mesh) return;

      const incRad = (fam.orbitInclinationDeg * Math.PI) / 180;
      // Satellites revolve along their fixed orbits: time-based orbital speed + scroll progression
      const scrollRevolution = currentScroll * Math.PI * 2.4;
      const angle = (elapsed / fam.orbitPeriodSec) * Math.PI * 2 + scrollRevolution + (idx * Math.PI * 0.5);
      const r = fam.orbitRadius * radialMultiplier;

      // Keplerian orbit in inclined plane
      const planeX = r * Math.cos(angle);
      const planeZ = r * Math.sin(angle);

      // Rotate by inclination around X axis
      const posX = planeX;
      const posY = -planeZ * Math.sin(incRad) - 0.4; // offset by planet pivot y=-0.4
      const posZ = planeZ * Math.cos(incRad);

      mesh.position.set(posX, posY, posZ);
      mesh.getWorldPosition(satelliteWorldPositions[idx]);

      if (ringMesh) {
        ringMesh.position.y = -0.4;
        ringMesh.scale.setScalar(radialMultiplier);
      }

      // Scaling and opacity based on focus beat or hover
      const isFocused = focusedBeat === idx;
      const isHovered = hoveredIdx === idx;
      const targetScale = isFocused ? 1.35 : isHovered ? 1.25 : 1.0;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.1));

      // Emissive & lighting
      const targetEmissive = isFocused ? 2.6 : isHovered ? 2.0 : 1.2;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.1);

      if (light) {
        light.intensity = isFocused ? 2.0 : 1.2;
      }

      // Ring opacity: 100% when focused, 25% when other is focused, else 35%
      let targetRingOpacity = 0.35;
      if (focusedBeat !== -1) {
        targetRingOpacity = isFocused ? 1.0 : 0.25;
      }
      ringMat.opacity = THREE.MathUtils.lerp(ringMat.opacity, targetRingOpacity, 0.1);
    });
  });

  const handleClick = (idx: number) => {
    // Scroll to Chapter 3 sub-beat idx
    const target = 0.31 + (idx + 0.5) * ((0.58 - 0.31) / 4);
    scrollDirector.scrollToPosition(target);
  };

  return (
    <group>
      {CAPABILITY_FAMILIES.map((fam, idx) => {
        const incRad = (fam.orbitInclinationDeg * Math.PI) / 180;

        return (
          <React.Fragment key={fam.id}>
            {/* Keplerian inclined orbit ring */}
            <mesh
              ref={(el) => {
                ringMeshRefs.current[idx] = el;
              }}
              geometry={ringGeometries[idx]}
              material={ringMaterials[idx]}
              rotation={[Math.PI / 2 + incRad, 0, 0]}
              position={[0, -0.4, 0]}
            />

            {/* Satellite body */}
            <mesh
              ref={(el) => {
                satelliteMeshRefs.current[idx] = el;
              }}
              geometry={sphereGeometry}
              material={satelliteMaterials[idx]}
              castShadow
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredIdx(idx);
                scrollDirector.setCursor('EXPLORE', true);
              }}
              onPointerOut={() => {
                setHoveredIdx(null);
                scrollDirector.setCursor('', false);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick(idx);
              }}
            >
              <pointLight
                ref={(el) => {
                  pointLightRefs.current[idx] = el;
                }}
                color={fam.color}
                intensity={1.2}
                distance={3.0}
              />

              {/* Billboarded DOM label (React 19 SafeHtml) */}
              {hoveredIdx === idx && (
                <SafeHtml
                  center
                  distanceFactor={6}
                  position={[0, 0.35, 0]}
                  pointerEvents="none"
                >
                  <div
                    className="px-2.5 py-1 rounded-full text-[12px] font-sans font-medium tracking-wide shadow-lg border animate-in fade-in zoom-in-95 duration-200"
                    style={{
                      backgroundColor: 'rgba(5, 11, 23, 0.85)',
                      borderColor: fam.color,
                      color: '#F4F7FA',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {fam.name}
                  </div>
                </SafeHtml>
              )}
            </mesh>
          </React.Fragment>
        );
      })}
    </group>
  );
}
