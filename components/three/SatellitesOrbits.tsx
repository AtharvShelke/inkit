'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { useFrame, useThree } from '@react-three/fiber';
import { useRouter } from 'next/navigation';
import { SafeHtml } from './SafeHtml';
import { getReducedMotion } from '@/lib/motion';
import { HERO_ORB_SERVICE_SLUGS } from './heroOrbitData';
import { heroEntrance } from './progressRefs';
import { HERO_CONFIG } from '@/lib/heroConfig';

interface SatellitesOrbitsProps {
  progress?: number;
  activeSlug?: string | null;
  clickedSlug?: string | null;
  onClickSatellite?: (slug: string) => void;
  onActiveSatelliteChange?: (slug: string) => void;
  isMobile?: boolean;
  maxSatellites?: number;
  enableTrails?: boolean;
}

type NodeType = 'sap' | 'cloud' | 'analytics' | 'core';

// Keplerian orbital coordinate helper
function getOrbitPoint(
  theta: number,
  a: number,
  b: number,
  incline: number,
  rot: number
): THREE.Vector3 {
  const x0 = a * Math.cos(theta);
  const y0 = b * Math.sin(theta);
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const x1 = x0 * cosR - y0 * sinR;
  const y1 = x0 * sinR + y0 * cosR;
  const cosI = Math.cos(incline);
  const sinI = Math.sin(incline);
  const y2 = y1 * cosI;
  const z2 = -y1 * sinI;
  return new THREE.Vector3(x1, y2, z2);
}

// Normal vector to the inclined orbit plane
function getOrbitPlaneNormal(incline: number, rot: number): THREE.Vector3 {
  const sinI = Math.sin(incline);
  const cosI = Math.cos(incline);
  const sinR = Math.sin(rot);
  const cosR = Math.cos(rot);
  return new THREE.Vector3(sinI * sinR, -sinI * cosR, cosI).normalize();
}

interface PlanetaryMoonDef {
  id: NodeType;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  ringIndex: number;
  radius: number;
  semiMajorA: number;
  semiMinorB: number;
  inclination: number;
  orbitRotation: number;
  orbitSpeed: number;
  initialPhase: number;
  ribbonWidth: number;
  color: string;
  emissiveColor: string;
  accentColor: string;
}

// 4 Deliberate Satellites across 3 inclined physical ribbon orbits:
// Initial phases ensure all 4 are visible around planet at load (0, 90, 200, 290 deg)
// Normalized equal base radius (0.28) so Cloud is no longer huge!
const PLANETARY_MOONS: PlanetaryMoonDef[] = [
  {
    id: 'sap',
    slug: HERO_ORB_SERVICE_SLUGS.sap,
    name: 'SAP S/4HANA',
    shortName: 'Clean Core ERP',
    category: 'Enterprise Transformation',
    ringIndex: 0,
    radius: HERO_CONFIG.satellites.baseRadius,
    semiMajorA: HERO_CONFIG.orbits[0].semiMajorA,
    semiMinorB: HERO_CONFIG.orbits[0].semiMinorB,
    inclination: HERO_CONFIG.orbits[0].inclinationRad,
    orbitRotation: HERO_CONFIG.orbits[0].rotationRad,
    orbitSpeed: HERO_CONFIG.orbits[0].speed,
    initialPhase: HERO_CONFIG.satellites.initialPhases.sap,
    ribbonWidth: HERO_CONFIG.orbits[0].ribbonWidth,
    color: HERO_CONFIG.colors.satellites.sap.base,
    emissiveColor: HERO_CONFIG.colors.satellites.sap.emissive,
    accentColor: HERO_CONFIG.colors.satellites.sap.sheen,
  },
  {
    id: 'cloud',
    slug: HERO_ORB_SERVICE_SLUGS.cloud,
    name: 'SAP BTP Cloud',
    shortName: 'Cloud Extensibility',
    category: 'Integration & Apps',
    ringIndex: 1,
    radius: HERO_CONFIG.satellites.baseRadius,
    semiMajorA: HERO_CONFIG.orbits[1].semiMajorA,
    semiMinorB: HERO_CONFIG.orbits[1].semiMinorB,
    inclination: HERO_CONFIG.orbits[1].inclinationRad,
    orbitRotation: HERO_CONFIG.orbits[1].rotationRad,
    orbitSpeed: HERO_CONFIG.orbits[1].speed,
    initialPhase: HERO_CONFIG.satellites.initialPhases.cloud,
    ribbonWidth: HERO_CONFIG.orbits[1].ribbonWidth,
    color: HERO_CONFIG.colors.satellites.cloud.base,
    emissiveColor: HERO_CONFIG.colors.satellites.cloud.emissive,
    accentColor: HERO_CONFIG.colors.satellites.cloud.sheen,
  },
  {
    id: 'analytics',
    slug: HERO_ORB_SERVICE_SLUGS.analytics,
    name: 'Analytics Cloud',
    shortName: 'Predictive Intelligence',
    category: 'Real-Time Telemetry',
    ringIndex: 2,
    radius: HERO_CONFIG.satellites.baseRadius,
    semiMajorA: HERO_CONFIG.orbits[2].semiMajorA,
    semiMinorB: HERO_CONFIG.orbits[2].semiMinorB,
    inclination: HERO_CONFIG.orbits[2].inclinationRad,
    orbitRotation: HERO_CONFIG.orbits[2].rotationRad,
    orbitSpeed: HERO_CONFIG.orbits[2].speed,
    initialPhase: HERO_CONFIG.satellites.initialPhases.analytics,
    ribbonWidth: HERO_CONFIG.orbits[2].ribbonWidth,
    color: HERO_CONFIG.colors.satellites.analytics.base,
    emissiveColor: HERO_CONFIG.colors.satellites.analytics.emissive,
    accentColor: HERO_CONFIG.colors.satellites.analytics.sheen,
  },
  {
    id: 'core',
    slug: 'clean-core-advisory',
    name: 'Clean Core & AI',
    shortName: 'Process Architecture',
    category: 'Clean Core Protocol',
    ringIndex: 0,
    radius: HERO_CONFIG.satellites.baseRadius,
    semiMajorA: HERO_CONFIG.orbits[0].semiMajorA,
    semiMinorB: HERO_CONFIG.orbits[0].semiMinorB,
    inclination: HERO_CONFIG.orbits[0].inclinationRad,
    orbitRotation: HERO_CONFIG.orbits[0].rotationRad,
    orbitSpeed: HERO_CONFIG.orbits[0].speed,
    initialPhase: HERO_CONFIG.satellites.initialPhases.core,
    ribbonWidth: HERO_CONFIG.orbits[0].ribbonWidth,
    color: HERO_CONFIG.colors.satellites.core.base,
    emissiveColor: HERO_CONFIG.colors.satellites.core.emissive,
    accentColor: HERO_CONFIG.colors.satellites.core.sheen,
  },
];

const ORBIT_SEGMENTS = 160;

// High-DPI embossed vector insignia for satellite medallions
function createDecalTexture(type: NodeType, maxAnisotropy: number): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 512);

  // Dark circular badge backing for high contrast
  ctx.fillStyle = 'rgba(3, 10, 24, 0.88)';
  ctx.beginPath();
  ctx.arc(256, 256, 185, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 6;
  ctx.stroke();

  if (type === 'sap') {
    ctx.fillStyle = '#F4F7F6';
    ctx.font = '800 100px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAP', 256, 258);
  } else if (type === 'cloud') {
    ctx.strokeStyle = '#F4F7F6';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(220, 260, 48, Math.PI * 0.75, Math.PI * 1.85);
    ctx.arc(280, 230, 60, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(330, 265, 42, Math.PI * 1.35, Math.PI * 0.35);
    ctx.closePath();
    ctx.stroke();
  } else if (type === 'analytics') {
    ctx.fillStyle = '#F4F7F6';
    ctx.fillRect(175, 280, 32, 90);
    ctx.fillRect(240, 210, 32, 160);
    ctx.fillRect(305, 160, 32, 210);
    ctx.strokeStyle = '#9B6BFF';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(170, 270);
    ctx.lineTo(245, 200);
    ctx.lineTo(315, 150);
    ctx.stroke();
  } else if (type === 'core') {
    ctx.strokeStyle = '#F4F7F6';
    ctx.lineWidth = 12;
    ctx.beginPath();
    // Isometric clean core cube
    ctx.moveTo(256, 160);
    ctx.lineTo(336, 206);
    ctx.lineTo(336, 298);
    ctx.lineTo(256, 344);
    ctx.lineTo(176, 298);
    ctx.lineTo(176, 206);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(256, 160);
    ctx.lineTo(256, 252);
    ctx.lineTo(336, 206);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(256, 252);
    ctx.lineTo(176, 206);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(256, 252);
    ctx.lineTo(256, 344);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function SatellitesOrbits({
  activeSlug = null,
  onClickSatellite,
  onActiveSatelliteChange,
  maxSatellites = 4,
}: SatellitesOrbitsProps) {
  const router = useRouter();
  const { gl } = useThree();
  const maxAnisotropy = gl.capabilities.getMaxAnisotropy();

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
  const activeMoons = useMemo(() => {
    return isMobile ? PLANETARY_MOONS.slice(0, 3) : PLANETARY_MOONS.slice(0, maxSatellites);
  }, [isMobile, maxSatellites]);

  const moonGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const satScaleSmoothRef = useRef<number[]>(activeMoons.map(() => 1.0));
  const satZOffsetRef = useRef<number[]>(activeMoons.map(() => 0));
  const speedFactorRef = useRef<number>(1.0);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  useEffect(() => {
    onActiveSatelliteChange?.(hoveredSlug || activeSlug || '');
  }, [hoveredSlug, activeSlug, onActiveSatelliteChange]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  // 1. Slender Physical 3D Orbit Ribbons (~1.4px width at 1440w)
  const { orbitRibbonGeometries } = useMemo(() => {
    const geoms: THREE.BufferGeometry[] = [];

    HERO_CONFIG.orbits.forEach((orbitDef) => {
      const planeNormal = getOrbitPlaneNormal(orbitDef.inclinationRad, orbitDef.rotationRad);

      const positions = new Float32Array(ORBIT_SEGMENTS * 2 * 3);
      const colors = new Float32Array(ORBIT_SEGMENTS * 2 * 3);
      const indices: number[] = [];

      const halfW = orbitDef.ribbonWidth * 0.5;

      for (let i = 0; i < ORBIT_SEGMENTS; i++) {
        const theta = (i / ORBIT_SEGMENTS) * Math.PI * 2;
        const nextTheta = ((i + 1) / ORBIT_SEGMENTS) * Math.PI * 2;
        const pCurrent = getOrbitPoint(theta, orbitDef.semiMajorA, orbitDef.semiMinorB, orbitDef.inclinationRad, orbitDef.rotationRad);
        const pNext = getOrbitPoint(nextTheta, orbitDef.semiMajorA, orbitDef.semiMinorB, orbitDef.inclinationRad, orbitDef.rotationRad);

        const tangent = new THREE.Vector3().subVectors(pNext, pCurrent).normalize();
        const transverse = new THREE.Vector3().crossVectors(tangent, planeNormal).normalize().multiplyScalar(halfW);

        positions[i * 6 + 0] = pCurrent.x + transverse.x;
        positions[i * 6 + 1] = pCurrent.y + transverse.y;
        positions[i * 6 + 2] = pCurrent.z + transverse.z;

        positions[i * 6 + 3] = pCurrent.x - transverse.x;
        positions[i * 6 + 4] = pCurrent.y - transverse.y;
        positions[i * 6 + 5] = pCurrent.z - transverse.z;

        const baseC = new THREE.Color(orbitDef.color);
        colors[i * 6 + 0] = baseC.r * 0.10;
        colors[i * 6 + 1] = baseC.g * 0.10;
        colors[i * 6 + 2] = baseC.b * 0.10;
        colors[i * 6 + 3] = baseC.r * 0.10;
        colors[i * 6 + 4] = baseC.g * 0.10;
        colors[i * 6 + 5] = baseC.b * 0.10;

        const v0 = i * 2;
        const v1 = i * 2 + 1;
        const v2 = ((i + 1) % ORBIT_SEGMENTS) * 2;
        const v3 = ((i + 1) % ORBIT_SEGMENTS) * 2 + 1;

        indices.push(v0, v1, v2);
        indices.push(v1, v3, v2);
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geom.setIndex(indices);
      geom.computeVertexNormals();
      geoms.push(geom);
    });

    return { orbitRibbonGeometries: geoms };
  }, []);

  // 2. Physical ribbon materials with additive blending
  const ribbonMaterials = useMemo(() => {
    return HERO_CONFIG.orbits.map(() => {
      return new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
    });
  }, []);

  // 3. High-resolution vector decal textures
  const decalTextures = useMemo(() => {
    return {
      sap: createDecalTexture('sap', maxAnisotropy),
      cloud: createDecalTexture('cloud', maxAnisotropy),
      analytics: createDecalTexture('analytics', maxAnisotropy),
      core: createDecalTexture('core', maxAnisotropy),
    };
  }, [maxAnisotropy]);

  // 4. Pre-bake curved decal geometries conforming exactly to sphere curvature
  const decalGeometries = useMemo(() => {
    return activeMoons.map((moon) => {
      const dummySphere = new THREE.Mesh(new THREE.SphereGeometry(moon.radius, 48, 48));
      return new DecalGeometry(
        dummySphere,
        new THREE.Vector3(0, 0, moon.radius),
        new THREE.Euler(0, 0, 0),
        new THREE.Vector3(moon.radius * 1.30, moon.radius * 1.30, moon.radius * 0.45)
      );
    });
  }, [activeMoons]);

  // 5. Decal materials
  const decalMaterials = useMemo(() => {
    const mats: Record<string, THREE.MeshStandardMaterial> = {};
    activeMoons.forEach((moon) => {
      const tex = decalTextures[moon.id];
      if (tex) {
        mats[moon.id] = new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4,
          roughness: 0.16,
          metalness: 0.22,
          depthTest: true,
          depthWrite: false,
        });
      }
    });
    return mats;
  }, [activeMoons, decalTextures]);

  // 6. Saturated Ceramic/Glass MeshPhysicalMaterial (Normalized equal dimensions)
  const satelliteMaterials = useMemo(() => {
    const mats: Record<string, THREE.MeshPhysicalMaterial> = {};
    activeMoons.forEach((moon) => {
      mats[moon.id] = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(moon.color),
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95,
        ior: 1.54,
        sheen: 0.85,
        sheenColor: new THREE.Color(moon.accentColor),
        specularColor: new THREE.Color('#FFFFFF'),
        specularIntensity: 1.25,
        emissive: new THREE.Color(moon.emissiveColor),
        emissiveIntensity: HERO_CONFIG.satellites.emissiveCoreIntensity,
        transparent: true,
        opacity: 1.0,
      });
    });
    return mats;
  }, [activeMoons]);

  useEffect(() => () => {
    orbitRibbonGeometries.forEach((g) => g.dispose());
    ribbonMaterials.forEach((m) => m.dispose());
    decalGeometries.forEach((g) => g.dispose());
    Object.values(decalMaterials).forEach((m) => m?.dispose());
    Object.values(decalTextures).forEach((t) => t?.dispose());
    Object.values(satelliteMaterials).forEach((m) => m?.dispose());
  }, [
    orbitRibbonGeometries,
    ribbonMaterials,
    decalGeometries,
    decalMaterials,
    decalTextures,
    satelliteMaterials,
  ]);

  const moonAngles = useRef<number[]>(activeMoons.map((m) => m.initialPhase));

  // Frame loop: orbits, comet-tail ribbon gradient & screen-space content protection mask
  useFrame((state, delta) => {
    const isReduced = getReducedMotion();
    const speedMult = isReduced ? 0 : (heroEntrance?.speedMultiplier ?? 1.0);
    const orbitProgresses = isReduced ? [1, 1, 1] : (heroEntrance?.orbitProgresses ?? [1, 1, 1]);
    const satScales = heroEntrance?.satelliteScales ?? [1, 1, 1, 1];
    const dt = Math.min(delta, 0.05);
    const now = state.clock.getElapsedTime();

    const targetSpeedFactor = hoveredSlug ? 0.20 : 1.0;
    speedFactorRef.current = THREE.MathUtils.lerp(speedFactorRef.current, targetSpeedFactor, 0.08);
    const effectiveSpeedMult = speedMult * speedFactorRef.current;

    activeMoons.forEach((moon, idx) => {
      const group = moonGroupRefs.current[idx];
      if (!group) return;

      if (!isReduced) {
        moonAngles.current[idx] += dt * moon.orbitSpeed * effectiveSpeedMult;
      }
      const currentAngle = moonAngles.current[idx];

      const basePos = getOrbitPoint(
        currentAngle,
        moon.semiMajorA,
        moon.semiMinorB,
        moon.inclination,
        moon.orbitRotation
      );

      const isHovered = hoveredSlug === moon.slug;
      const targetZOffset = isHovered ? 0.60 : 0;
      satZOffsetRef.current[idx] = THREE.MathUtils.lerp(satZOffsetRef.current[idx], targetZOffset, 0.12);

      group.position.set(basePos.x, basePos.y, basePos.z + satZOffsetRef.current[idx]);

      // Screen-Space Content Protection Mask:
      // Project satellite world position to screen-space [0, 1]
      const worldPos = new THREE.Vector3();
      group.getWorldPosition(worldPos);
      const ndc = worldPos.project(state.camera);
      const screenX = ndc.x * 0.5 + 0.5;

      // When crossing into CONTENT_ZONE (x > 52%), fade opacity down to 8%
      const maskFactor = THREE.MathUtils.lerp(
        1.0,
        HERO_CONFIG.layoutZones.contentZoneOpacity,
        THREE.MathUtils.smoothstep(
          screenX,
          HERO_CONFIG.layoutZones.maskFadeStart,
          HERO_CONFIG.layoutZones.maskFadeEnd
        )
      );

      // Depth cue: back-side satellites dimmer; front-side crisp with warm specular.
      // Clamped perspective variation (<= 25%) prevents oversized satellites.
      const depthFactor = THREE.MathUtils.clamp(1.0 + basePos.z * 0.05, 0.88, 1.12);

      if (state.camera) {
        group.quaternion.copy(state.camera.quaternion);
        if (!isReduced) {
          const nodX = Math.sin(now * 0.45 + idx * 1.4) * 0.03;
          const nodY = Math.cos(now * 0.35 + idx * 1.8) * 0.03;
          group.rotateX(nodX);
          group.rotateY(nodY);
        }
      }

      const satScaleEnt = isReduced ? 1.0 : (satScales[idx] ?? 1.0);
      let targetScale = isHovered ? 1.10 : (hoveredSlug ? 0.95 : 1.0);
      targetScale *= depthFactor * satScaleEnt;

      satScaleSmoothRef.current[idx] = THREE.MathUtils.lerp(
        satScaleSmoothRef.current[idx],
        targetScale,
        0.14
      );
      group.scale.setScalar(satScaleSmoothRef.current[idx]);

      const satMat = satelliteMaterials[moon.id];
      if (satMat) {
        const baseEmissive = isHovered ? 0.75 : 0.50;
        satMat.opacity = maskFactor;
        satMat.emissiveIntensity = baseEmissive * depthFactor * maskFactor;
      }

      const decalMat = decalMaterials[moon.id];
      if (decalMat) {
        decalMat.opacity = maskFactor;
      }

      // Update physical ribbon comet-tail vertex gradient stroke with Screen-Space Masking
      const ribbonGeom = orbitRibbonGeometries[moon.ringIndex];
      if (ribbonGeom) {
        const colorAttr = ribbonGeom.getAttribute('color') as THREE.BufferAttribute;
        const pEntrance = orbitProgresses[moon.ringIndex] ?? 1.0;
        const baseC = new THREE.Color(moon.color);
        const trailArc = Math.PI * 0.80; // ~40% circumference comet fade

        for (let i = 0; i < ORBIT_SEGMENTS; i++) {
          const segAngle = (i / ORBIT_SEGMENTS) * Math.PI * 2;
          let diff = (currentAngle - segAngle) % (Math.PI * 2);
          if (diff < 0) diff += Math.PI * 2;

          let factor = 0.10; // 10% resting ring opacity
          if (diff < trailArc) {
            const decay = 1 - (diff / trailArc);
            factor = 0.10 + 0.85 * Math.pow(decay, 1.8);
          }

          if (isHovered) factor *= 1.35;
          factor *= pEntrance;

          // Compute screen-space X for this ribbon segment to apply content zone fade
          const segP = getOrbitPoint(segAngle, moon.semiMajorA, moon.semiMinorB, moon.inclination, moon.orbitRotation);
          const segWorld = segP.clone();
          if (group.parent) {
            segWorld.applyMatrix4(group.parent.matrixWorld);
          }
          const segNdc = segWorld.project(state.camera);
          const segScreenX = segNdc.x * 0.5 + 0.5;

          const segMask = THREE.MathUtils.lerp(
            1.0,
            HERO_CONFIG.layoutZones.contentZoneOpacity,
            THREE.MathUtils.smoothstep(
              segScreenX,
              HERO_CONFIG.layoutZones.maskFadeStart,
              HERO_CONFIG.layoutZones.maskFadeEnd
            )
          );

          factor *= segMask;

          const r = baseC.r * factor;
          const g = baseC.g * factor;
          const b = baseC.b * factor;

          colorAttr.setXYZ(i * 2 + 0, r, g, b);
          colorAttr.setXYZ(i * 2 + 1, r, g, b);
        }
        colorAttr.needsUpdate = true;
      }
    });
  });

  return (
    <group>
      {/* 3 Inclined Physical Orbit Ribbons with Additive Light Path Blending */}
      {orbitRibbonGeometries.map((geom, idx) => (
        <mesh
          key={`ribbon-${idx}`}
          geometry={geom}
          material={ribbonMaterials[idx]}
        />
      ))}

      {/* 4 Normalized Satellites with Embossed Insignia, Emissive Cores & Local Light Spill */}
      {activeMoons.map((moon, idx) => {
        const isHovered = hoveredSlug === moon.slug;

        return (
          <group
            key={`moon-${moon.id}`}
            ref={(el) => {
              moonGroupRefs.current[idx] = el;
            }}
            onPointerOver={(event) => {
              event.stopPropagation();
              // Only trigger hover if inside SCENE_ZONE (screenX <= 0.52)
              const group = moonGroupRefs.current[idx];
              if (group) {
                const wp = new THREE.Vector3();
                group.getWorldPosition(wp);
                // Simple boundary check: x coordinate in group
                if (group.position.x > 3.0) return; // In content zone, ignore
              }
              setHoveredSlug(moon.slug);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(event) => {
              event.stopPropagation();
              setHoveredSlug((prev) => (prev === moon.slug ? null : prev));
              document.body.style.cursor = '';
            }}
            onClick={(event) => {
              event.stopPropagation();
              if (onClickSatellite) {
                onClickSatellite(moon.slug);
              } else if (typeof window !== 'undefined') {
                const targetEl = document.getElementById('scene-services');
                if (targetEl) {
                  targetEl.scrollIntoView({ behavior: 'smooth' });
                } else {
                  router.push(`/services/${moon.slug}`);
                }
              }
            }}
          >
            {/* Glossy Ceramic/Glass Sphere (Normalized radius: 0.28) */}
            <mesh
              material={satelliteMaterials[moon.id]}
            >
              <sphereGeometry args={[moon.radius, 48, 36]} />

              {/* Embossed Vector Decal Insignia */}
              {decalGeometries[idx] && decalMaterials[moon.id] && (
                <mesh
                  geometry={decalGeometries[idx]}
                  material={decalMaterials[moon.id]}
                />
              )}

              {/* Inner Glowing Emissive Core */}
              <mesh>
                <sphereGeometry args={[moon.radius * 0.42, 20, 20]} />
                <meshBasicMaterial color={moon.emissiveColor} />
              </mesh>
            </mesh>

            {/* Soft Colored Point Light Spill onto Ring Segment & Nearby Planet Surface */}
            <pointLight
              position={[0, 0, 0]}
              intensity={isHovered ? 1.8 : HERO_CONFIG.satellites.pointLightSpill.intensity}
              distance={HERO_CONFIG.satellites.pointLightSpill.distance}
              decay={HERO_CONFIG.satellites.pointLightSpill.decay}
              color={moon.color}
            />

            {/* Frosted Glass Tooltip shown on Hover in Scene Zone */}
            {isHovered && (
              <SafeHtml
                position={[0, moon.radius + 0.42, 0]}
                center
                pointerEvents="none"
              >
                <div
                  className="px-3.5 py-1.5 rounded-xl text-xs font-sans font-medium text-white shadow-2xl whitespace-nowrap flex items-center gap-2.5 select-none animate-in fade-in zoom-in-95 duration-200"
                  style={{
                    backgroundColor: 'rgba(5, 11, 26, 0.88)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                    style={{ backgroundColor: moon.color }}
                  />
                  <span className="font-semibold text-[#F4F7F6]">{moon.name}</span>
                  <span className="text-[11px] text-slate-400 font-sans tracking-wider">
                    {moon.shortName}
                  </span>
                </div>
              </SafeHtml>
            )}
          </group>
        );
      })}
    </group>
  );
}
