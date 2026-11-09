'use client';

import React, { useRef, useMemo, useState, useCallback } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useRouter } from 'next/navigation';
import {
  heroSatellites,
  RING_CONFIGS,
  RingIndex,
  SatelliteService,
} from './heroOrbitData';
import { getReducedMotion } from '@/lib/motion';
import {
  Layers,
  Cloud,
  Sparkles,
  Workflow,
  Activity,
  Zap,
  BarChart3,
  ShoppingBag,
  Users,
  HeartHandshake,
  Boxes,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

interface SatellitesOrbitsProps {
  progress?: number;
  focusedSlug?: string | null;
  onHoverSatellite?: (slug: string | null) => void;
  maxSatellites?: number;
  enableTrails?: boolean;
}

// Icon mapping helper
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Cloud,
  Sparkles,
  Workflow,
  Activity,
  Zap,
  BarChart3,
  ShoppingBag,
  Users,
  HeartHandshake,
  Boxes,
  GraduationCap,
};

export function SatellitesOrbits({
  progress = 0,
  focusedSlug = null,
  onHoverSatellite,
  maxSatellites = 12,
  enableTrails = true,
}: SatellitesOrbitsProps) {
  const router = useRouter();

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const activeSlug = focusedSlug || hoveredSlug;

  // Active satellites list (capped if on mobile)
  const activeSatellites = useMemo(() => {
    return heroSatellites.slice(0, maxSatellites);
  }, [maxSatellites]);

  // Track speed easing multipliers per ring: 1.0 -> 0.2 when hovered
  const speedMultipliers = useRef<Record<RingIndex, number>>({ 1: 1, 2: 1, 3: 1 });
  const anglesRef = useRef<Record<string, number>>({});
  const satelliteMeshRefs = useRef<Record<string, THREE.Mesh>>({});
  const trailsPosRef = useRef<Record<string, THREE.Vector3[]>>({});

  // Single shared sphere geometry for all satellites
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(1, 24, 24), []);

  // Pre-generate 3 ring line geometries (circle of radius R with 128 segments)
  const ringGeometries = useMemo(() => {
    const geoms: Record<RingIndex, THREE.BufferGeometry> = {
      1: new THREE.BufferGeometry(),
      2: new THREE.BufferGeometry(),
      3: new THREE.BufferGeometry(),
    };

    ([1, 2, 3] as RingIndex[]).forEach((ringId) => {
      const radius = RING_CONFIGS[ringId].radius;
      const points: THREE.Vector3[] = [];
      const segments = 128;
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

  // Satellite interaction handlers
  const handlePointerOver = useCallback(
    (e: ThreeEvent<PointerEvent>, sat: SatelliteService) => {
      e.stopPropagation();
      setHoveredSlug(sat.slug);
      onHoverSatellite?.(sat.slug);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'pointer';
      }
    },
    [onHoverSatellite]
  );

  const handlePointerOut = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredSlug(null);
      onHoverSatellite?.(null);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'default';
      }
    },
    [onHoverSatellite]
  );

  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>, sat: SatelliteService) => {
      e.stopPropagation();
      router.push(`/services/${sat.slug}`);
    },
    [router]
  );

  // Group satellite list by ring
  const ringSatellites = useMemo(() => {
    return {
      1: activeSatellites.filter((s) => s.ring === 1),
      2: activeSatellites.filter((s) => s.ring === 2),
      3: activeSatellites.filter((s) => s.ring === 3),
    };
  }, [activeSatellites]);

  // Main animation loop
  useFrame((state, delta) => {
    const isReduced = getReducedMotion();

    // Determine which ring has an active/hovered satellite
    const activeSat = activeSatellites.find((s) => s.slug === activeSlug);
    const activeRing = activeSat?.ring;

    ([1, 2, 3] as RingIndex[]).forEach((ringId) => {
      const isRingHovered = activeRing === ringId;
      const targetMult = isRingHovered ? 0.2 : 1.0;
      // Smooth ease towards 0.2x speed
      speedMultipliers.current[ringId] += (targetMult - speedMultipliers.current[ringId]) * Math.min(1, delta * 5);

      const cfg = RING_CONFIGS[ringId];
      const satellites = ringSatellites[ringId];
      const count = satellites.length;

      satellites.forEach((sat, i) => {
        // Deterministic initial phase offset
        if (anglesRef.current[sat.slug] === undefined) {
          anglesRef.current[sat.slug] = (i / count) * Math.PI * 2 + ringId * 0.73;
        }

        // Increment angle
        if (!isReduced) {
          anglesRef.current[sat.slug] += cfg.speed * speedMultipliers.current[ringId] * delta;
        }

        const angle = anglesRef.current[sat.slug];
        const radius = cfg.radius * (1 + progress * 0.25); // rings scale on scroll
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        const mesh = satelliteMeshRefs.current[sat.slug];
        if (mesh) {
          mesh.position.set(x, y, 0);

          // Satellite scaling when active: 1.35x
          const isThisActive = activeSlug === sat.slug;
          const baseSize = sat.ring === 1 ? 0.24 : sat.ring === 2 ? 0.26 : 0.28;
          const targetScale = isThisActive ? baseSize * 1.35 : baseSize;
          mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.15));

          // Dim others to 0.35 when one is active
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat) {
            const isDimmed = activeSlug && !isThisActive;
            const targetEmissive = isThisActive ? 0.95 : isDimmed ? 0.25 : 0.65;
            mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.15);
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, isDimmed ? 0.35 : 1.0, 0.15);
          }

          // Update trail history (max 20 points)
          if (enableTrails && !isReduced) {
            const trail =
              trailsPosRef.current[sat.slug] || (trailsPosRef.current[sat.slug] = []);
            trail.push(new THREE.Vector3(x, y, 0));
            if (trail.length > 20) {
              trail.shift();
            }
            const geom = trailGeometries[sat.slug];
            if (geom) {
              const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
              for (let pIdx = 0; pIdx < trail.length; pIdx++) {
                posAttr.setXYZ(pIdx, trail[pIdx].x, trail[pIdx].y, trail[pIdx].z);
              }
              geom.setDrawRange(0, trail.length);
              posAttr.needsUpdate = true;
            }
          }
        }
      });
    });

    // Expose screen projection data for automated Playwright overlap validation
    // @ts-expect-error window.__heroDebug is a test harness hook
    if (typeof window !== 'undefined' && window.__heroDebug && state.camera) {
      const { camera, size } = state;
      // @ts-expect-error test harness
      window.__heroDebug.satellites = activeSatellites.map((sat) => {
        const mesh = satelliteMeshRefs.current[sat.slug];
        if (!mesh) return { slug: sat.slug, x: 0, y: 0, z: 0 };
        const worldPos = new THREE.Vector3();
        mesh.getWorldPosition(worldPos);
        const projected = worldPos.clone().project(camera);
        const screenX = ((projected.x + 1) * size.width) / 2;
        const screenY = ((-projected.y + 1) * size.height) / 2;
        return {
          slug: sat.slug,
          x: Math.round(screenX),
          y: Math.round(screenY),
          z: projected.z,
        };
      });
    }
  });

  return (
    <group>
      {([1, 2, 3] as RingIndex[]).map((ringId) => {
        const cfg = RING_CONFIGS[ringId];
        const isRingActive =
          activeSlug && activeSatellites.find((s) => s.slug === activeSlug)?.ring === ringId;
        const ringOpacity = isRingActive ? 0.55 : Math.max(0.08, 0.18 * (1 - progress * 0.6));

        return (
          <group
            key={`ring-${ringId}`}
            rotation={[cfg.tiltX, 0, cfg.tiltZ]}
            scale={1 + progress * 0.25}
          >
            {/* 1. Thin Ring Orbit Line (1px equivalent, 18% opacity) */}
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
              const IconComp = ICON_MAP[sat.icon] || Layers;
              const isSelected = activeSlug === sat.slug;

              return (
                <group key={sat.slug}>
                  {/* Fading trail line */}
                  {enableTrails && trailGeometries[sat.slug] && (
                    // @ts-expect-error R3F line JSX
                    <line geometry={trailGeometries[sat.slug]}>
                      <lineBasicMaterial
                        color={cfg.color}
                        transparent
                        opacity={isSelected ? 0.65 : 0.22}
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
                    <meshStandardMaterial
                      color={cfg.color}
                      metalness={0.1}
                      roughness={0.15}
                      emissive={cfg.color}
                      emissiveIntensity={isSelected ? 0.95 : 0.65}
                      transparent
                      opacity={1}
                    />

                    {/* Drei <Html> Label Chip: transform, occlude="blending", shown ONLY on hover/focus */}
                    {isSelected && (
                      <Html
                        center
                        transform
                        occlude="blending"
                        distanceFactor={7.5}
                        position={[0, 0.45, 0]}
                        className="pointer-events-auto"
                      >
                        <div
                          onClick={() => router.push(`/services/${sat.slug}`)}
                          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-900 backdrop-blur-md border border-white/20 shadow-2xl text-white cursor-pointer select-none whitespace-nowrap transition-all duration-200 animate-in fade-in zoom-in-95"
                          style={{
                            boxShadow: `0 8px 24px -4px ${cfg.color}40`,
                          }}
                        >
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${cfg.color}33`, color: cfg.color }}
                          >
                            <IconComp className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="text-xs font-sans font-semibold tracking-tight text-white leading-tight">
                              {sat.shortName}
                            </span>
                            <span className="text-xs font-sans text-teal-300 flex items-center gap-1">
                              Explore <ArrowRight className="w-2.5 h-2.5 inline" />
                            </span>
                          </div>
                        </div>
                      </Html>
                    )}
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
