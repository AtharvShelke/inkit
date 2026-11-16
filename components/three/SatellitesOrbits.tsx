'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { useFrame, useThree } from '@react-three/fiber';
import { getReducedMotion } from '@/lib/motion';
import { HERO_ORB_SERVICE_SLUGS } from './heroOrbitData';
import { heroEntrance } from './progressRefs';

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

type NodeType = 'sap' | 'cloud' | 'analytics' | 'architecture';

// Mathematical Keplerian 3D orbital position helper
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

// 4 Major Planetary Technology Satellites (Rich jewel-tone color system matching brand tokens)
interface PlanetaryMoonDef {
  id: NodeType;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  radius: number;
  semiMajorA: number;
  semiMinorB: number;
  inclination: number; // Distinct orbital tilt in radians
  orbitRotation: number;
  orbitSpeed: number;
  initialPhase: number;
  color: string;
  emissiveColor: string;
  accentColor: string;
}

const PLANETARY_MOONS: PlanetaryMoonDef[] = [
  {
    id: 'sap',
    slug: HERO_ORB_SERVICE_SLUGS.sap,
    name: 'SAP S/4HANA',
    shortName: 'Clean Core ERP',
    tagline: 'Enterprise Transformation',
    radius: 0.48,
    semiMajorA: 4.6,
    semiMinorB: 2.6,
    inclination: 0.50, // +28.6 deg inclination
    orbitRotation: -0.22,
    orbitSpeed: 0.082,
    initialPhase: 1.65, // Upper-left
    color: '#0D4D45', // Muted Deep Emerald / Architectural Teal
    emissiveColor: '#042420',
    accentColor: '#8BB2A6', // Desaturated sage
  },
  {
    id: 'cloud',
    slug: HERO_ORB_SERVICE_SLUGS.cloud,
    name: 'SAP BTP Cloud',
    shortName: 'Cloud Extensibility',
    tagline: 'Integration & Apps',
    radius: 0.44,
    semiMajorA: 6.2,
    semiMinorB: 3.4,
    inclination: -0.38, // Counter-inclination: -21.8 deg
    orbitRotation: 0.28,
    orbitSpeed: 0.068,
    initialPhase: 5.80, // Mid-right
    color: '#1B3F58', // Restrained cool slate-blue
    emissiveColor: '#0B1E2B',
    accentColor: '#8CAABF', // Desaturated mist-blue
  },
  {
    id: 'analytics',
    slug: HERO_ORB_SERVICE_SLUGS.analytics,
    name: 'Analytics Cloud',
    shortName: 'Real-Time Telemetry',
    tagline: 'Predictive Intelligence',
    radius: 0.42,
    semiMajorA: 7.8,
    semiMinorB: 4.1,
    inclination: 0.42, // +24.1 deg inclination
    orbitRotation: -0.36,
    orbitSpeed: 0.052,
    initialPhase: 3.10, // Far-left
    color: '#4E5F6B', // Desaturated silver / platinum-graphite
    emissiveColor: '#1E2830',
    accentColor: '#B5C4CC', // Platinum sheen
  },
  {
    id: 'architecture',
    slug: HERO_ORB_SERVICE_SLUGS.architecture,
    name: 'Signavio Architecture',
    shortName: 'Process Intelligence',
    tagline: 'Mining & Optimization',
    radius: 0.44,
    semiMajorA: 8.4,
    semiMinorB: 4.2,
    inclination: -0.38, // Counter-inclination: -21.8 deg
    orbitRotation: 0.18,
    orbitSpeed: 0.042,
    initialPhase: 4.20, // Lower-left / lower-center trajectory
    color: '#9E824C', // Champagne Gold / Burnished Bronze
    emissiveColor: '#3D3016',
    accentColor: '#D9C59A', // Soft champagne
  },
];

// 5th grand sweeping orbital arc spanning the celestial background (Warm Champagne Starlight Sheen)
const COSMIC_SWEEP_ORBIT = {
  semiMajorA: 11.6,
  semiMinorB: 5.6,
  inclination: 0.54,
  orbitRotation: 0.14,
};

// 3 small satin pearl moonlets revolving along orbits
const MOONLETS = [
  { a: 4.6, b: 2.6, inc: 0.50, rot: -0.22, speed: 0.075, phase: 5.2, r: 0.050 },
  { a: 6.2, b: 3.4, inc: -0.38, rot: 0.28, speed: 0.062, phase: 3.6, r: 0.055 },
  { a: 8.4, b: 4.2, inc: -0.38, rot: 0.18, speed: 0.040, phase: 2.5, r: 0.048 },
];

// Traveling photon specular glints along orbital tracks
const PHOTON_PULSES = [
  { a: 4.6, b: 2.6, inc: 0.50, rot: -0.22, speed: 0.16, phase: 0.0, color: '#C8B282' }, // Champagne
  { a: 6.2, b: 3.4, inc: -0.38, rot: 0.28, speed: 0.13, phase: 2.3, color: '#B0C0C4' }, // Silver
  { a: 8.4, b: 4.2, inc: -0.38, rot: 0.18, speed: 0.08, phase: 1.1, color: '#D4C49E' }, // Soft champagne
];

// Refined, subtle stardust wake trailing each major satellite
const TRAIL_OFFSETS = [0.035, 0.075];
const TRAIL_SCALES = [0.014, 0.009];
const TRAIL_OPACITIES = [0.18, 0.08];

// Precision high-DPI (512x512) laser-etched architectural vector insignia for satellite medallions
function createDecalTexture(type: NodeType, maxAnisotropy: number): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 512);

  if (type === 'sap') {
    // Subtle satin circular recess
    ctx.fillStyle = 'rgba(4, 28, 25, 0.50)';
    ctx.beginPath();
    ctx.arc(256, 256, 175, 0, Math.PI * 2);
    ctx.fill();

    // Laser-etched hairline border
    ctx.strokeStyle = 'rgba(216, 229, 226, 0.35)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Architectural SAP wordmark in muted platinum
    ctx.fillStyle = '#E8F0EE';
    ctx.font = '700 96px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAP', 256, 258);
  } else if (type === 'cloud') {
    // Subtle satin circular recess
    ctx.fillStyle = 'rgba(11, 30, 43, 0.50)';
    ctx.beginPath();
    ctx.arc(256, 256, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(200, 218, 230, 0.30)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Architectural cloud network node topology
    ctx.strokeStyle = '#E8F0EE';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const path = new Path2D(
      'M 180 300 C 150 300, 130 275, 130 245 C 130 218, 152 195, 180 192 C 192 155, 225 130, 265 130 C 315 130, 350 162, 358 208 C 380 212, 396 230, 396 255 C 396 280, 376 300, 350 300 Z'
    );
    ctx.stroke(path);

    // Center interconnected telemetry node
    ctx.fillStyle = '#E8F0EE';
    ctx.beginPath();
    ctx.arc(265, 230, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'analytics') {
    // Subtle satin circular recess
    ctx.fillStyle = 'rgba(30, 40, 48, 0.50)';
    ctx.beginPath();
    ctx.arc(256, 256, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(200, 218, 230, 0.30)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Precision scientific telemetry datum lines
    ctx.fillStyle = '#E8F0EE';
    ctx.beginPath();
    ctx.roundRect(175, 245, 34, 75, 8);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(239, 195, 34, 125, 8);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(303, 145, 34, 175, 8);
    ctx.fill();

    // Precision datum horizon line
    ctx.strokeStyle = 'rgba(232, 240, 238, 0.70)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(150, 335);
    ctx.lineTo(362, 335);
    ctx.stroke();
  } else if (type === 'architecture') {
    // Subtle satin circular recess
    ctx.fillStyle = 'rgba(48, 38, 18, 0.50)';
    ctx.beginPath();
    ctx.arc(256, 256, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(240, 230, 205, 0.35)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Precision wireframe isometric governance geometry
    const drawIsometricPrism = (cx: number, cy: number, r: number) => {
      ctx.strokeStyle = '#F5EEDB';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Top rhomb
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r * 0.866, cy - r * 0.5);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx - r * 0.866, cy - r * 0.5);
      ctx.closePath();
      ctx.stroke();

      // Down edges
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy + r);
      ctx.moveTo(cx + r * 0.866, cy - r * 0.5);
      ctx.lineTo(cx + r * 0.866, cy + r * 0.5);
      ctx.moveTo(cx - r * 0.866, cy - r * 0.5);
      ctx.lineTo(cx - r * 0.866, cy + r * 0.5);
      ctx.stroke();

      // Bottom V
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.866, cy + r * 0.5);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx + r * 0.866, cy + r * 0.5);
      ctx.stroke();
    };

    drawIsometricPrism(256, 240, 68);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = Math.min(maxAnisotropy, 4);
  texture.needsUpdate = true;
  return texture;
}

export function SatellitesOrbits(props?: SatellitesOrbitsProps) {
  const { activeSlug = null, enableTrails = true } = props ?? {};
  const maxAnisotropy = useThree((state) => state.gl.capabilities.getMaxAnisotropy());

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const speedFactorRef = useRef(1.0);
  const satScaleSmoothRef = useRef<number[]>([1, 1, 1, 1]);

  const moonGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const sphereMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const moonletMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const photonMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const trailMeshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  // 1. Genuine 3D Multi-Planar Wire Orbits (Unveiled one by one)
  const { coreGeometries, glowGeometries } = useMemo(() => {
    const allOrbits = [
      ...PLANETARY_MOONS.map((m) => ({
        a: m.semiMajorA,
        b: m.semiMinorB,
        inc: m.inclination,
        rot: m.orbitRotation,
      })),
      {
        a: COSMIC_SWEEP_ORBIT.semiMajorA,
        b: COSMIC_SWEEP_ORBIT.semiMinorB,
        inc: COSMIC_SWEEP_ORBIT.inclination,
        rot: COSMIC_SWEEP_ORBIT.orbitRotation,
      },
    ];

    const cores: THREE.TubeGeometry[] = [];
    const glows: THREE.TubeGeometry[] = [];

    allOrbits.forEach((orbit) => {
      const sampleCount = 120;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < sampleCount; i++) {
        const theta = (i / sampleCount) * Math.PI * 2;
        pts.push(getOrbitPoint(theta, orbit.a, orbit.b, orbit.inc, orbit.rot));
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);

      // Sleek metallic core filament: ultra-thin, razor-sharp trajectory (radius: 0.0035, 8 segments)
      cores.push(new THREE.TubeGeometry(curve, 180, 0.0035, 8, true));
      // Subtle ambient depth sheath (radius: 0.006, 6 segments)
      glows.push(new THREE.TubeGeometry(curve, 120, 0.006, 6, true));
    });

    return { coreGeometries: cores, glowGeometries: glows };
  }, []);

  // 2. Individual Orbit Materials: Elegant Astronomical Visual Hierarchy
  // Visual hierarchy:
  // 1. Primary orbit (Orbit 0, SAP S/4HANA): Subtle champagne metallic
  // 2. Secondary orbit (Orbit 1, SAP BTP Cloud): Muted silver
  // 3. Secondary orbit (Orbit 2, Analytics Cloud): Platinum-slate
  // 4. Tertiary orbit (Orbit 3, Signavio Architecture): Low-opacity deep teal
  // 5. Cosmic sweep (Orbit 4): Gossamer champagne starlight
  const orbitMaterials = useMemo(() => {
    const orbitConfigs = [
      { core: '#C8B282', emissive: '#3D341D', glow: '#C8B282', metalness: 0.88, roughness: 0.22, maxCoreOp: 0.60, maxGlowOp: 0.12 }, // Primary: Champagne metallic
      { core: '#B0C0C4', emissive: '#1E2B2E', glow: '#B0C0C4', metalness: 0.82, roughness: 0.26, maxCoreOp: 0.45, maxGlowOp: 0.08 }, // Secondary: Muted silver
      { core: '#9EACB5', emissive: '#1B242B', glow: '#9EACB5', metalness: 0.80, roughness: 0.28, maxCoreOp: 0.38, maxGlowOp: 0.06 }, // Secondary: Platinum-slate
      { core: '#145A50', emissive: '#072420', glow: '#145A50', metalness: 0.65, roughness: 0.35, maxCoreOp: 0.28, maxGlowOp: 0.05 }, // Tertiary: Deep teal
      { core: '#D4C49E', emissive: '#2B2412', glow: '#D4C49E', metalness: 0.75, roughness: 0.30, maxCoreOp: 0.18, maxGlowOp: 0.04 }, // Sweep: Gossamer champagne
    ];

    const coreMats = orbitConfigs.map(
      (c) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(c.core),
          metalness: c.metalness,
          roughness: c.roughness,
          emissive: new THREE.Color(c.emissive),
          emissiveIntensity: 0.12,
          transparent: true,
          opacity: 0,
        })
    );

    const glowMats = orbitConfigs.map(
      (c) =>
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(c.glow),
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
    );

    return { coreMats, glowMats, configs: orbitConfigs };
  }, []);

  // 3. Satin Platinum/Champagne Pearl Material for small moonlets
  const pearlMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E8EBEA'),
      metalness: 0.65,
      roughness: 0.24,
      clearcoat: 0.28,
      clearcoatRoughness: 0.18,
      emissive: new THREE.Color('#0F2622'),
      emissiveIntensity: 0.08,
      transparent: true,
      opacity: 0,
    });
  }, []);

  // 4. Traveling photon specular glints
  const photonMaterials = useMemo(() => {
    return PHOTON_PULSES.map(
      (p) =>
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(p.color),
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
        })
    );
  }, []);

  // 5. Comet wake telemetry trail materials
  const trailMaterials = useMemo(() => {
    return PLANETARY_MOONS.flatMap((moon) =>
      TRAIL_OPACITIES.map(
        (op) =>
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(moon.accentColor),
            transparent: true,
            opacity: op,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
      )
    );
  }, []);

  // 6. High-resolution vector decal textures for technology marks
  const decalTextures = useMemo(() => {
    return {
      sap: createDecalTexture('sap', maxAnisotropy),
      cloud: createDecalTexture('cloud', maxAnisotropy),
      analytics: createDecalTexture('analytics', maxAnisotropy),
      architecture: createDecalTexture('architecture', maxAnisotropy),
    };
  }, [maxAnisotropy]);

  // 7. Pre-bake curved decal geometries conforming exactly to sphere front curvature
  const decalGeometries = useMemo(() => {
    return PLANETARY_MOONS.map((moon) => {
      const dummySphere = new THREE.Mesh(new THREE.SphereGeometry(moon.radius, 48, 48));
      return new DecalGeometry(
        dummySphere,
        new THREE.Vector3(0, 0, moon.radius),
        new THREE.Euler(0, 0, 0),
        new THREE.Vector3(moon.radius * 1.25, moon.radius * 1.25, moon.radius * 0.45)
      );
    });
  }, []);

  // 8. Precision decal materials receiving scene lighting
  const decalMaterials = useMemo(() => {
    const mats: Record<string, THREE.MeshStandardMaterial> = {};
    PLANETARY_MOONS.forEach((moon) => {
      const tex = decalTextures[moon.id];
      if (tex) {
        mats[moon.id] = new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4,
          roughness: 0.22,
          metalness: 0.20,
          depthTest: true,
          depthWrite: false,
        });
      }
    });
    return mats;
  }, [decalTextures]);

  // 9. Premium Satin Celestial PBR Satellite Body Materials
  const satelliteMaterials = useMemo(() => {
    const mats: Record<string, THREE.MeshPhysicalMaterial> = {};
    PLANETARY_MOONS.forEach((moon) => {
      const isGold = moon.id === 'architecture';
      const isSilver = moon.id === 'analytics';
      mats[moon.id] = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(moon.color),
        metalness: isGold ? 0.78 : isSilver ? 0.72 : 0.55,
        roughness: 0.26,
        clearcoat: 0.25,
        clearcoatRoughness: 0.18,
        reflectivity: 0.82,
        sheen: 0.18,
        sheenColor: new THREE.Color(moon.accentColor),
        specularColor: new THREE.Color('#D8E5E2'),
        specularIntensity: 0.90,
        emissive: new THREE.Color(moon.emissiveColor),
        emissiveIntensity: 0.10,
      });
    });
    return mats;
  }, []);

  // Cleanup on unmount
  useEffect(() => () => {
    coreGeometries.forEach((g) => g.dispose());
    glowGeometries.forEach((g) => g.dispose());
    orbitMaterials.coreMats.forEach((m) => m.dispose());
    orbitMaterials.glowMats.forEach((m) => m.dispose());
    pearlMaterial.dispose();
    photonMaterials.forEach((m) => m.dispose());
    trailMaterials.forEach((m) => m.dispose());
    decalGeometries.forEach((g) => g.dispose());
    Object.values(decalMaterials).forEach((m) => m?.dispose());
    Object.values(decalTextures).forEach((t) => t?.dispose());
    Object.values(satelliteMaterials).forEach((m) => m?.dispose());
  }, [
    coreGeometries,
    glowGeometries,
    orbitMaterials,
    pearlMaterial,
    photonMaterials,
    trailMaterials,
    decalGeometries,
    decalMaterials,
    decalTextures,
    satelliteMaterials,
  ]);

  // References for mutable material properties inside useFrame to satisfy compiler immutability rules
  const orbitMatsRef = useRef(orbitMaterials);
  const pearlMatRef = useRef(pearlMaterial);
  const photonMatsRef = useRef(photonMaterials);

  useEffect(() => {
    orbitMatsRef.current = orbitMaterials;
    pearlMatRef.current = pearlMaterial;
    photonMatsRef.current = photonMaterials;
  }, [orbitMaterials, pearlMaterial, photonMaterials]);

  // Persistent angle accumulators
  const moonAngles = useRef<number[]>(PLANETARY_MOONS.map((m) => m.initialPhase));
  const moonletAngles = useRef<number[]>(MOONLETS.map((m) => m.phase));
  const photonAngles = useRef<number[]>(PHOTON_PULSES.map((p) => p.phase));

  // Frame animation: Keplerian planetary orbits & sequential unveiling
  useFrame((state, delta) => {
    const isReduced = getReducedMotion();
    const speedMult = isReduced ? 0 : (heroEntrance?.speedMultiplier ?? 1.0);
    const orbitProgresses = isReduced ? [1, 1, 1, 1, 1] : (heroEntrance?.orbitProgresses ?? [1, 1, 1, 1, 1]);
    const satScales = heroEntrance?.satelliteScales ?? [1, 1, 1, 1];
    const dt = Math.min(delta, 0.05);
    const now = state.clock.getElapsedTime();

    // Gentle deceleration on hover
    const targetSpeedFactor = hoveredSlug ? 0.30 : 1.0;
    speedFactorRef.current = THREE.MathUtils.lerp(speedFactorRef.current, targetSpeedFactor, 0.08);
    const effectiveSpeedMult = speedMult * speedFactorRef.current;

    // Sequential orbit path unveiling with calibrated visual hierarchy
    const activeOrbitMats = orbitMatsRef.current;
    activeOrbitMats.coreMats.forEach((coreMat, i) => {
      const p = orbitProgresses[i] ?? 1.0;
      const maxOp = activeOrbitMats.configs[i]?.maxCoreOp ?? 0.50;
      coreMat.opacity = THREE.MathUtils.lerp(0.0, maxOp, p);
      coreMat.emissiveIntensity = THREE.MathUtils.lerp(0.0, hoveredSlug ? 0.22 : 0.10, p);
    });

    activeOrbitMats.glowMats.forEach((glowMat, i) => {
      const p = orbitProgresses[i] ?? 1.0;
      const maxGlow = activeOrbitMats.configs[i]?.maxGlowOp ?? 0.08;
      glowMat.opacity = THREE.MathUtils.lerp(0.0, hoveredSlug ? maxGlow * 1.5 : maxGlow, p);
    });

    const globalOrbitP = orbitProgresses[4] ?? 1.0;
    if (pearlMatRef.current) {
      pearlMatRef.current.opacity = THREE.MathUtils.lerp(0.0, 0.45, globalOrbitP);
    }
    photonMatsRef.current.forEach((m, idx) => {
      const p = orbitProgresses[idx] ?? 1.0;
      m.opacity = THREE.MathUtils.lerp(0.0, 0.40, p);
    });

    // 1. Revolve each major satellite moon along its orbit
    PLANETARY_MOONS.forEach((moon, idx) => {
      const group = moonGroupRefs.current[idx];
      if (!group) return;

      if (!isReduced) {
        moonAngles.current[idx] += dt * moon.orbitSpeed * effectiveSpeedMult;
      }
      const baseAngle = moonAngles.current[idx];
      const keplerAngle = baseAngle + 0.08 * Math.sin(baseAngle);

      const pos = getOrbitPoint(
        keplerAngle,
        moon.semiMajorA,
        moon.semiMinorB,
        moon.inclination,
        moon.orbitRotation
      );

      group.position.copy(pos);

      // Keep satellite oriented towards camera with subtle physical gyroscopic wobble
      if (state.camera) {
        group.quaternion.copy(state.camera.quaternion);
        if (!isReduced) {
          const wobbleX = Math.sin(now * 1.2 + idx * 1.5) * 0.025;
          const wobbleY = Math.cos(now * 1.0 + idx * 1.8) * 0.025;
          group.rotateX(wobbleX);
          group.rotateY(wobbleY);
        }
      }

      // Continuous axial spin on satellite sphere
      const sphereMesh = sphereMeshRefs.current[idx];
      if (sphereMesh && !isReduced) {
        sphereMesh.rotation.y += dt * 0.25;
      }

      // Smooth hover scaling without click actions or rings
      const isHovered = hoveredSlug === moon.slug;
      const isActive = activeSlug === moon.slug;
      const satScaleEnt = isReduced ? 1.0 : (satScales[idx] ?? 1.0);

      let targetScaleBase = 1.0;
      if (isHovered) {
        targetScaleBase = 1.08; // Subtle, elegant hover scale
      } else if (isActive) {
        targetScaleBase = 1.05;
      } else if (hoveredSlug) {
        targetScaleBase = 0.96; // Subtle focus dimming
      }

      const finalTarget = targetScaleBase * satScaleEnt;
      satScaleSmoothRef.current[idx] = THREE.MathUtils.lerp(
        satScaleSmoothRef.current[idx],
        finalTarget,
        0.12
      );
      group.scale.setScalar(satScaleSmoothRef.current[idx]);

      // Emissive modulation
      const satMat = satelliteMaterials[moon.id];
      if (satMat) {
        if (isHovered) {
          satMat.emissiveIntensity = 0.22;
        } else if (hoveredSlug) {
          satMat.emissiveIntensity = 0.06;
        } else {
          satMat.emissiveIntensity = 0.10;
        }
      }

      // Comet wake telemetry trails
      if (enableTrails !== false) {
        TRAIL_OFFSETS.forEach((offset, tIdx) => {
          const mesh = trailMeshRefs.current[idx * 3 + tIdx];
          if (!mesh) return;
          const trailAngle = baseAngle - offset + 0.08 * Math.sin(baseAngle - offset);
          const trailPos = getOrbitPoint(
            trailAngle,
            moon.semiMajorA,
            moon.semiMinorB,
            moon.inclination,
            moon.orbitRotation
          );
          mesh.position.copy(trailPos);
          mesh.scale.setScalar(satScaleEnt);
        });
      }
    });

    // 2. Revolve small planetary moonlets
    MOONLETS.forEach((m, idx) => {
      const mesh = moonletMeshRefs.current[idx];
      if (!mesh) return;

      if (!isReduced) {
        moonletAngles.current[idx] += dt * m.speed * speedMult;
      }
      const currentAngle = moonletAngles.current[idx];
      const pos = getOrbitPoint(currentAngle, m.a, m.b, m.inc, m.rot);
      mesh.position.copy(pos);
      mesh.scale.setScalar(orbitProgresses[idx] ?? 1.0);
    });

    // 3. Revolve traveling photon pulses along orbital tracks
    PHOTON_PULSES.forEach((p, idx) => {
      const mesh = photonMeshRefs.current[idx];
      if (!mesh) return;

      if (!isReduced) {
        photonAngles.current[idx] += dt * p.speed * speedMult;
      }
      const currentAngle = photonAngles.current[idx];
      const pos = getOrbitPoint(currentAngle, p.a, p.b, p.inc, p.rot);
      mesh.position.copy(pos);
      mesh.scale.setScalar(orbitProgresses[idx] ?? 1.0);
    });
  });

  return (
    <group position={[-0.20, -0.05, 0]}>
      {/* ========================================================
          1. SEQUENTIAL 3D SAP ORBIT FILAMENTS (One orbit at a time)
          ======================================================== */}
      {coreGeometries.map((geom, idx) => (
        <group key={`orbit-${idx}`}>
          <mesh geometry={geom} material={orbitMaterials.coreMats[idx]} />
          <mesh geometry={glowGeometries[idx]} material={orbitMaterials.glowMats[idx]} />
        </group>
      ))}

      {/* ========================================================
          2. SMALL REVOLVING PLANETARY MOONLETS (Luminous Pearls)
          ======================================================== */}
      {MOONLETS.map((m, idx) => (
        <mesh
          key={`moonlet-${idx}`}
          ref={(el) => {
            moonletMeshRefs.current[idx] = el;
          }}
          material={pearlMaterial}
        >
          <sphereGeometry args={[m.r, 24, 24]} />
        </mesh>
      ))}

      {/* ========================================================
          3. TRAVELING PHOTON LIGHT BEADS (Tinted with 3rd color amber on Outer Orbits)
          ======================================================== */}
      {PHOTON_PULSES.map((p, idx) => (
        <mesh
          key={`photon-${idx}`}
          ref={(el) => {
            photonMeshRefs.current[idx] = el;
          }}
          material={photonMaterials[idx]}
        >
          <sphereGeometry args={[0.042, 16, 16]} />
        </mesh>
      ))}

      {/* ========================================================
          4. SATELLITE COMET WAKE TELEMETRY TRAILS
          ======================================================== */}
      {enableTrails !== false &&
        PLANETARY_MOONS.flatMap((moon, mIdx) =>
          TRAIL_OFFSETS.map((_, tIdx) => {
            const flatIdx = mIdx * 3 + tIdx;
            return (
              <mesh
                key={`trail-${moon.id}-${tIdx}`}
                ref={(el) => {
                  trailMeshRefs.current[flatIdx] = el;
                }}
                material={trailMaterials[flatIdx]}
              >
                <sphereGeometry args={[TRAIL_SCALES[tIdx], 12, 12]} />
              </mesh>
            );
          })
        )}

      {/* ========================================================
          5. FOUR MAJOR SAP SATELLITES
          Pure ceramic jewel-tone planetary spheres with laser-etched insignia.
          No rings, no click actions, pure cinematic grace.
          ======================================================== */}
      {PLANETARY_MOONS.map((moon, idx) => {
        return (
          <group
            key={moon.id}
            ref={(el) => {
              moonGroupRefs.current[idx] = el;
            }}
            onPointerOver={(event) => {
              event.stopPropagation();
              setHoveredSlug(moon.slug);
            }}
            onPointerOut={(event) => {
              event.stopPropagation();
              setHoveredSlug((prev) => (prev === moon.slug ? null : prev));
            }}
          >
            {/* Pristine Ceramic Clearcoat Sphere with Laser-Etched Insignia */}
            <mesh
              ref={(el) => {
                sphereMeshRefs.current[idx] = el;
              }}
              material={satelliteMaterials[moon.id]}
            >
              <sphereGeometry args={[moon.radius, 56, 44]} />

              {decalGeometries[idx] && decalMaterials[moon.id] && (
                <mesh
                  geometry={decalGeometries[idx]}
                  material={decalMaterials[moon.id]}
                />
              )}
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
