'use client';

import React, { useRef, useMemo, useState, useCallback } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import {
  heroSatellites,
  RING_CONFIGS,
  RingIndex,
  SatelliteService,
  SHOWCASE_SPOTS,
  CONTINUOUS_TOUR,
  T_STAGGER,
  T_CYCLE,
  ORBIT_OMEGA,
  SATELLITE_OFFSETS,
} from './heroOrbitData';
import { heroProgress } from './progressRefs';
import { isViewVisible } from './sceneVisibility';
import { getReducedMotion } from '@/lib/motion';

interface SatellitesOrbitsProps {
  progress?: number;
  activeSlug?: string | null;
  clickedSlug?: string | null;
  onClickSatellite?: (slug: string) => void;
  onActiveSatelliteChange?: (slug: string) => void;
  maxSatellites?: number;
  enableTrails?: boolean;
}

export function SatellitesOrbits({
  progress = 0,
  activeSlug = null,
  clickedSlug = null,
  onClickSatellite,
  onActiveSatelliteChange,
  maxSatellites = 12,
  enableTrails = true,
}: SatellitesOrbitsProps) {
  const [hoveredSphereSlug, setHoveredSphereSlug] = useState<string | null>(null);

  // Active satellites list (capped if on mobile)
  const activeSatellites = useMemo(() => {
    return heroSatellites.slice(0, maxSatellites);
  }, [maxSatellites]);

  // Continuous orbital clock and click-alignment offset
  const orbitTimeRef = useRef<number>(0);
  const clickAlignmentRef = useRef<number>(0);
  const lastActiveStepRef = useRef<number>(-1);

  const satelliteMeshRefs = useRef<Record<string, THREE.Mesh>>({});
  const sharedWorldPos = useRef(new THREE.Vector3());
  const sharedProjected = useRef(new THREE.Vector3());
  const trailMaterialRefs = useRef<Record<string, THREE.LineBasicMaterial | null>>({});
  const ringGroupRefs = useRef<Record<RingIndex, THREE.Group | null>>({ 1: null, 2: null, 3: null });

  // Single shared sphere geometry for all satellites
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(1, 16, 16), []);
  const glowTexture = useMemo(() => {
    const size = 32;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const distance = Math.hypot((x + 0.5 - size / 2) / (size / 2), (y + 0.5 - size / 2) / (size / 2));
        const falloff = THREE.MathUtils.clamp(1 - distance, 0, 1);
        const offset = (y * size + x) * 4;
        data[offset] = 255;
        data[offset + 1] = 255;
        data[offset + 2] = 255;
        data[offset + 3] = Math.round(falloff * falloff * 255);
      }
    }
    const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    return texture;
  }, []);

  // Pre-generate 3 ring line geometries (circle of radius R with 64 segments)
  const ringGeometries = useMemo(() => {
    const geoms: Record<RingIndex, THREE.BufferGeometry> = {
      1: new THREE.BufferGeometry(),
      2: new THREE.BufferGeometry(),
      3: new THREE.BufferGeometry(),
    };

    ([1, 2, 3] as RingIndex[]).forEach((ringId) => {
      const radius = RING_CONFIGS[ringId].radius * 0.72;
      const points: THREE.Vector3[] = [];
      const segments = 64;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(radius * Math.cos(theta), radius * Math.sin(theta), 0));
      }
      geoms[ringId].setFromPoints(points);
    });

    return geoms;
  }, []);

  // Pre-generate trail geometries per satellite
  const trailGeometries = useMemo(() => {
    const dict: Record<string, THREE.BufferGeometry> = {};
    activeSatellites.forEach((sat) => {
      const g = new THREE.BufferGeometry();
      const positions = new Float32Array(24 * 3); // 24 points max
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      dict[sat.slug] = g;
    });
    return dict;
  }, [activeSatellites]);

  const trailBuffers = useMemo<Record<string, { points: Float32Array; head: number; length: number }>>(() => {
    const buffers: Record<string, { points: Float32Array; head: number; length: number }> = {};
    activeSatellites.forEach((sat) => {
      buffers[sat.slug] = { points: new Float32Array(16 * 3), head: 0, length: 0 };
    });
    return buffers;
  }, [activeSatellites]);

  React.useEffect(() => () => {
    sphereGeometry.dispose();
    glowTexture.dispose();
    Object.values(ringGeometries).forEach((geometry) => geometry.dispose());
    Object.values(trailGeometries).forEach((geometry) => geometry.dispose());
  }, [sphereGeometry, glowTexture, ringGeometries, trailGeometries]);

  // Satellite interaction handlers: hover provides subtle sphere glow, click triggers showcase lock
  const handlePointerOver = useCallback(
    (e: ThreeEvent<PointerEvent>, sat: SatelliteService) => {
      e.stopPropagation();
      setHoveredSphereSlug(sat.slug);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'pointer';
      }
    },
    []
  );

  const handlePointerOut = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredSphereSlug(null);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'default';
      }
    },
    []
  );

  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>, sat: SatelliteService) => {
      e.stopPropagation();
      onClickSatellite?.(sat.slug);
    },
    [onClickSatellite]
  );

  // Group satellite list by ring
  const ringSatellites = useMemo(() => {
    return {
      1: activeSatellites.filter((s) => s.ring === 1),
      2: activeSatellites.filter((s) => s.ring === 2),
      3: activeSatellites.filter((s) => s.ring === 3),
    };
  }, [activeSatellites]);

  // Continuous orbital motion loop (like real planetary satellites)
  useFrame((state, delta) => {
    if (!isViewVisible('hero')) return;
    const isReduced = getReducedMotion();
    const curProgress = typeof progress === 'number' && progress > 0 ? progress : (heroProgress?.current || 0);
    const viewRect = document.getElementById('hero-visual')?.getBoundingClientRect();
    const heroCopyRight = window.innerWidth >= 1024
      ? document.querySelector('.hero-copy')?.getBoundingClientRect().right
      : undefined;

    // Advance continuous orbital clock smoothly every frame without pausing
    if (!isReduced) {
      orbitTimeRef.current += delta;
    }
    const currentAngle = (orbitTimeRef.current * ORBIT_OMEGA) % (Math.PI * 2);

    // If a satellite was clicked, smoothly calculate alignment to bring it to its showcase spot
    let targetClickDelta = 0;
    if (clickedSlug) {
      const clickedSat = activeSatellites.find((s) => s.slug === clickedSlug);
      if (clickedSat) {
        const baseAngle = ((SATELLITE_OFFSETS[clickedSat.slug] ?? 0) + currentAngle) % (Math.PI * 2);
        const spotAngle = SHOWCASE_SPOTS[clickedSat.ring];
        const diff = (spotAngle - baseAngle) % (Math.PI * 2);
        targetClickDelta = ((diff + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      }
    }

    // Smoothly ease alignment offset towards target (damped spring transition)
    const lerpSpeed = clickedSlug ? 1 - Math.exp(-6 * delta) : 1 - Math.exp(-4 * delta);
    clickAlignmentRef.current += (targetClickDelta - clickAlignmentRef.current) * lerpSpeed;

    // Detect when each satellite enters the showcase arrival checkpoint in idle mode
    if (!clickedSlug) {
      const normalizedTime = ((orbitTimeRef.current % T_CYCLE) + T_CYCLE) % T_CYCLE;
      const step = Math.floor(normalizedTime / T_STAGGER);
      if (step !== lastActiveStepRef.current) {
        lastActiveStepRef.current = step;
        const featured = CONTINUOUS_TOUR[step % CONTINUOUS_TOUR.length];
        if (featured) {
          onActiveSatelliteChange?.(featured.slug);
        }
      }
    }

    // Determine current featured satellite (clicked lock overrides tour step)
    const currentActiveSlug =
      clickedSlug ||
      activeSlug ||
      CONTINUOUS_TOUR[Math.floor((((orbitTimeRef.current % T_CYCLE) + T_CYCLE) % T_CYCLE) / T_STAGGER)]?.slug;

    ([1, 2, 3] as RingIndex[]).forEach((ringId) => {
      const cfg = RING_CONFIGS[ringId];
      const satellites = ringSatellites[ringId];

      // Update ring group scale dynamically on scroll
      const ringGroup = ringGroupRefs.current[ringId];
      if (ringGroup) {
        ringGroup.scale.setScalar(1 + curProgress * 0.25);
      }

      satellites.forEach((sat) => {
        // Continuous orbital position: base deterministic offset + continuous angle + smooth click alignment
        const baseOffset = SATELLITE_OFFSETS[sat.slug] ?? 0;
        const angle = baseOffset + currentAngle + clickAlignmentRef.current;
        const radius = cfg.radius * 0.72 * (1 + curProgress * 0.25);
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        const mesh = satelliteMeshRefs.current[sat.slug];
        if (mesh) {
          mesh.position.set(x, y, 0);

          // Satellite scaling when active (1.45x) or hovered by pointer (1.18x)
          const isThisActive = currentActiveSlug === sat.slug;
          const isThisHovered = hoveredSphereSlug === sat.slug;
          const baseSize = sat.ring === 1 ? 0.24 : sat.ring === 2 ? 0.26 : 0.28;
          const targetScale = isThisActive
            ? baseSize * 1.45
            : isThisHovered
            ? baseSize * 1.18
            : baseSize;
          mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.18));

          // Dim others to 0.20 when one is active
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat) {
            const isDimmed = !!currentActiveSlug && !isThisActive && !isThisHovered;
            const targetEmissive = isThisActive
              ? 1.0
              : isThisHovered
              ? 0.88
              : isDimmed
              ? 0.20
              : 0.65;
            mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.18);
            let screenOpacity = 1;
            if (heroCopyRight !== undefined) {
              mesh.getWorldPosition(sharedWorldPos.current);
              sharedProjected.current.copy(sharedWorldPos.current).project(state.camera);
              const screenX = (viewRect?.left ?? 0) + ((sharedProjected.current.x + 1) * (viewRect?.width ?? state.size.width)) / 2;
              const t = THREE.MathUtils.clamp((screenX - (heroCopyRight + 16)) / 120, 0, 1);
              screenOpacity = t * t * (3 - 2 * t);
            }
            const dimOpacity = isDimmed ? 0.35 : 1;
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, dimOpacity * screenOpacity, 0.18);
            const trailMaterial = trailMaterialRefs.current[sat.slug];
            if (trailMaterial) trailMaterial.opacity = screenOpacity * (isThisActive ? 0.75 : 0.22);
          }

          // Fixed 16-point ring buffer trail update along continuous path
          if (enableTrails && !isReduced) {
            const trail = trailBuffers[sat.slug];
            const writeAt = trail.length < 16 ? (trail.head + trail.length) % 16 : trail.head;
            trail.points[writeAt * 3] = x;
            trail.points[writeAt * 3 + 1] = y;
            trail.points[writeAt * 3 + 2] = 0;
            if (trail.length < 16) trail.length += 1;
            else trail.head = (trail.head + 1) % 16;
            const geom = trailGeometries[sat.slug];
            if (geom) {
              const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
              for (let pIdx = 0; pIdx < trail.length; pIdx++) {
                const sourceAt = ((trail.head + pIdx) % 16) * 3;
                posAttr.setXYZ(pIdx, trail.points[sourceAt], trail.points[sourceAt + 1], trail.points[sourceAt + 2]);
              }
              geom.setDrawRange(0, trail.length);
              posAttr.needsUpdate = true;
            }
          }
        }
      });
    });

    // Expose screen projection data only for screenshot QA runs
    // @ts-expect-error screenshot-only debug hook
    if (typeof window !== 'undefined' && window.__sceneCanvasDebug && state.camera) {
      const { camera, size } = state;
      const offsetX = viewRect?.left ?? 0;
      const offsetY = viewRect?.top ?? 0;
      const wp = sharedWorldPos.current;
      const sp = sharedProjected.current;
      // @ts-expect-error screenshot-only debug hook
      window.__sceneCanvasDebug.projectedSatellites = activeSatellites.map((sat) => {
        const mesh = satelliteMeshRefs.current[sat.slug];
        if (!mesh) return { slug: sat.slug, x: 0, y: 0, z: 0 };
        mesh.getWorldPosition(wp);
        sp.copy(wp).project(camera);
        const screenX = offsetX + ((sp.x + 1) * (viewRect?.width ?? size.width)) / 2;
        const screenY = offsetY + ((-sp.y + 1) * (viewRect?.height ?? size.height)) / 2;
        return {
          slug: sat.slug,
          x: Math.round(screenX),
          y: Math.round(screenY),
          z: sp.z,
        };
      });
    }
  });

  const curProgress = typeof progress === 'number' && progress > 0 ? progress : (heroProgress?.current || 0);

  return (
    <group>
      {([1, 2, 3] as RingIndex[]).map((ringId) => {
        const cfg = RING_CONFIGS[ringId];
        const currentActiveSat = activeSatellites.find((s) => s.slug === (clickedSlug || activeSlug));
        const isRingActive = currentActiveSat?.ring === ringId;
        const ringOpacity = isRingActive ? 0.65 : Math.max(0.08, 0.18 * (1 - curProgress * 0.6));

        return (
          <group
            key={`ring-${ringId}`}
            ref={(el) => {
              ringGroupRefs.current[ringId] = el;
            }}
            rotation={[cfg.tiltX, 0, cfg.tiltZ]}
            scale={1 + curProgress * 0.25}
          >
            {/* 1. Thin Ring Orbit Line (1px equivalent, dynamic opacity) */}
            {/* @ts-expect-error R3F line JSX */}
            <line geometry={ringGeometries[ringId]}>
              <lineBasicMaterial
                color={cfg.color}
                transparent
                opacity={ringOpacity}
                blending={THREE.AdditiveBlending}
              />
            </line>

            {/* 2. Satellites and Trails on this ring */}
            {ringSatellites[ringId].map((sat) => {
              const isSelected = activeSlug === sat.slug;
              const isHovered = hoveredSphereSlug === sat.slug;

              return (
                <group key={sat.slug}>
                  {/* Fading trail line */}
                  {enableTrails && trailGeometries[sat.slug] && (
                    // @ts-expect-error R3F line JSX
                    <line geometry={trailGeometries[sat.slug]}>
                      <lineBasicMaterial
                        ref={(material) => {
                          trailMaterialRefs.current[sat.slug] = material;
                        }}
                        color={cfg.color}
                        transparent
                        opacity={isSelected ? 0.75 : 0.22}
                        blending={THREE.AdditiveBlending}
                      />
                    </line>
                  )}

                  {/* Satellite Sphere Mesh */}
                  <mesh
                    ref={(el) => {
                      if (el) satelliteMeshRefs.current[sat.slug] = el;
                    }}
                    geometry={sphereGeometry}
                    onPointerOver={(e) => handlePointerOver(e, sat)}
                    onPointerOut={handlePointerOut}
                    onClick={(e) => handleClick(e, sat)}
                  >
                    <sprite scale={[1.8, 1.8, 1]}>
                      <spriteMaterial
                        map={glowTexture}
                        color={cfg.color}
                        transparent
                        opacity={isSelected ? 0.45 : isHovered ? 0.32 : 0.18}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                        toneMapped={false}
                      />
                    </sprite>
                    <meshStandardMaterial
                      color={cfg.color}
                      metalness={0.1}
                      roughness={0.15}
                      emissive={cfg.color}
                      emissiveIntensity={isSelected ? 1.0 : 0.65}
                      transparent
                      opacity={1}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}
