'use client';

import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { FingerprintPlanet } from './FingerprintCore';
import { SatellitesOrbits } from './SatellitesOrbits';
import { heroProgress, heroEntrance, notifyHero3DReady } from './progressRefs';
import { isViewVisible } from './sceneVisibility';
import { getReducedMotion } from '@/lib/motion';
import { HERO_CONFIG } from '@/lib/heroConfig';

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

/**
 * Atmospheric Scene Fog Controller
 * Automatically attaches an exponential midnight-navy fog to the Three.js scene,
 * ensuring all 3D geometries organically fade into the deep spatial void.
 */
function AtmosphericFogController() {
  const fogColor = HERO_CONFIG.atmospheric?.fogColor || '#050B17';
  const fogDensity = HERO_CONFIG.atmospheric?.fogDensity || 0.024;
  return <fogExp2 attach="fog" args={[fogColor, fogDensity]} />;
}

/**
 * Procedural Equirectangular Reflection Map
 * Tinted midnight navy (#050B17) with saturated atmospheric cyan (#28C6C0),
 * dark teal (#063C43), warm amber (#FFB547), and restrained indigo (#28204B) reflections.
 */
function ProceduralEnvironment() {
  const texture = useMemo(() => {
    if (typeof document === 'undefined') return null;

    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#050B17'; // Midnight navy
    ctx.fillRect(0, 0, 128, 64);

    // Left: Saturated atmospheric cyan / emerald reflection
    const gradTeal = ctx.createRadialGradient(32, 32, 2, 32, 32, 42);
    gradTeal.addColorStop(0, '#28C6C0');
    gradTeal.addColorStop(0.35, '#0A8F7D');
    gradTeal.addColorStop(0.70, '#063C43');
    gradTeal.addColorStop(1, '#050B17');
    ctx.fillStyle = gradTeal;
    ctx.beginPath();
    ctx.arc(32, 32, 40, 0, Math.PI * 2);
    ctx.fill();

    // Right-lower: Warm amber counter-reflection (SAP Gold partner echo)
    const gradAmber = ctx.createRadialGradient(96, 44, 2, 96, 44, 34);
    gradAmber.addColorStop(0, '#FFB547');
    gradAmber.addColorStop(0.45, '#4D2800');
    gradAmber.addColorStop(1, '#050B17');
    ctx.fillStyle = gradAmber;
    ctx.beginPath();
    ctx.arc(96, 44, 32, 0, Math.PI * 2);
    ctx.fill();

    // Top-sky: Restrained indigo reflection for subtle atmospheric depth
    const gradIndigo = ctx.createRadialGradient(72, 14, 2, 72, 14, 28);
    gradIndigo.addColorStop(0, '#28204B');
    gradIndigo.addColorStop(0.60, '#150E30');
    gradIndigo.addColorStop(1, '#050B17');
    ctx.fillStyle = gradIndigo;
    ctx.beginPath();
    ctx.arc(72, 14, 26, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return <primitive object={texture} attach="environment" />;
}

// ============================================================================
// 1. SPATIAL VOLUMETRIC HORIZON (3D WebGL Volumetric Light Sheet)
// Replaces the perception of a 2D CSS horizontal line with a genuine 3D volumetric
// light sheet that cuts through space in X and Z, reacting to camera parallax and
// wrapping physically above and below orbiting satellites.
// ============================================================================

const volumetricHorizonVertexShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const volumetricHorizonFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorEdge;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    // Coordinate along horizontal width: [-1, 1]
    float distX = abs(vUv.x - 0.5) * 2.0;
    // Coordinate across beam: [-1, 1]
    float distZ = abs(vUv.y - 0.5) * 2.0;

    // Smooth longitudinal fade towards outer viewport sides
    float xFade = smoothstep(1.0, 0.22, distX);

    // Dual-lobe transverse falloff: concentrated core + diffuse atmospheric halo
    float core = exp(-pow(distZ * 15.0, 1.8));
    float halo = exp(-pow(distZ * 2.8, 1.4)) * 0.45;
    float density = core * 0.70 + halo * 0.30;

    // Subtle atmospheric turbulence / undulating dust density
    float wave = sin(vWorldPosition.x * 0.16 + uTime * 0.22) * 0.08 +
                 cos(vWorldPosition.z * 0.22 - uTime * 0.15) * 0.06;
    density = clamp(density + wave * (1.0 - distZ), 0.0, 1.0);

    // Color gradient: Soft teal illumination at core -> Atmospheric cyan -> Dark teal at perimeter
    vec3 col = mix(uColorMid, uColorCore, core);
    col = mix(uColorEdge, col, smoothstep(0.0, 0.45, density));

    float alpha = density * xFade * uIntensity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const verticalDiffusionFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColorCore;
  uniform vec3 uColorEdge;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    float distX = abs(vUv.x - 0.5) * 2.0;
    float distY = abs(vUv.y - 0.5) * 2.0;

    float xFade = smoothstep(1.0, 0.28, distX);
    float yFalloff = exp(-pow(distY * 3.4, 1.6));

    // Subtle atmospheric turbulence
    float turbulence = sin(vWorldPosition.x * 0.18 + uTime * 0.18) * 0.05;
    float density = clamp(yFalloff + turbulence * (1.0 - distY), 0.0, 1.0);

    vec3 col = mix(uColorEdge, uColorCore, density);
    float alpha = density * xFade * uIntensity * 0.40;
    gl_FragColor = vec4(col, alpha);
  }
`;

function SpatialVolumetricHorizon() {
  const hMatRef = useRef<THREE.ShaderMaterial>(null);
  const vMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniformsH = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.85 },
      uColorCore: { value: new THREE.Color('#42D9CC') }, // Soft teal illumination
      uColorMid: { value: new THREE.Color('#28C6C0') },  // Atmospheric cyan
      uColorEdge: { value: new THREE.Color('#063C43') }, // Dark teal
    }),
    []
  );

  const uniformsV = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.65 },
      uColorCore: { value: new THREE.Color('#42D9CC') },
      uColorEdge: { value: new THREE.Color('#063C43') },
    }),
    []
  );

  useFrame((state) => {
    if (!isViewVisible('hero')) return;
    const isReduced = getReducedMotion();
    const t = isReduced ? 0 : state.clock.getElapsedTime();
    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);

    // Subtle organic breathing of volumetric intensity (8s period)
    const breath = isReduced ? 1.0 : (1.0 + Math.sin(t * 0.78) * 0.08);

    if (hMatRef.current) {
      hMatRef.current.uniforms.uTime.value = t;
      hMatRef.current.uniforms.uIntensity.value = 0.85 * breath * emergence;
    }
    if (vMatRef.current) {
      vMatRef.current.uniforms.uTime.value = t;
      vMatRef.current.uniforms.uIntensity.value = 0.65 * breath * emergence;
    }
  });

  return (
    <group position={[0, -0.15, -3.2]}>
      {/* 1. Horizontal Volumetric Light Sheet (cuts through 3D space in X and Z) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[52, 28, 32, 16]} />
        <shaderMaterial
          ref={hMatRef}
          vertexShader={volumetricHorizonVertexShader}
          fragmentShader={volumetricHorizonFragmentShader}
          uniforms={uniformsH}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 2. Vertical Volumetric Diffusion Band */}
      <mesh position={[0, 0, 0.2]}>
        <planeGeometry args={[52, 4.2, 32, 8]} />
        <shaderMaterial
          ref={vMatRef}
          vertexShader={volumetricHorizonVertexShader}
          fragmentShader={verticalDiffusionFragmentShader}
          uniforms={uniformsV}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// ============================================================================
// 2. CINEMATIC VOLUMETRIC LIGHT SHAFTS
// Multi-angled volumetric light beams penetrating the atmospheric fog from the
// key light direction, casting soft diagonal shafts through the environment.
// ============================================================================

const lightShaftVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const lightShaftFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uPhase;
  uniform vec3 uColorCore;
  uniform vec3 uColorEdge;
  varying vec2 vUv;

  void main() {
    float along = vUv.y;
    float across = abs(vUv.x - 0.5) * 2.0;

    // Smooth emergence at top source, gradual decay along length
    float yAttenuation = smoothstep(0.0, 0.22, along) * smoothstep(1.0, 0.40, along);
    // Gaussian cross-section
    float xProfile = exp(-pow(across * 2.8, 2.0));

    // Slow atmospheric density variation
    float wave = sin(along * 6.0 - uTime * 0.28 + uPhase) * 0.12 +
                 cos(along * 12.0 + uTime * 0.16) * 0.08;
    float density = clamp(xProfile + wave * (1.0 - across), 0.0, 1.0);

    vec3 col = mix(uColorEdge, uColorCore, xProfile);
    float alpha = density * yAttenuation * uIntensity;
    gl_FragColor = vec4(col, alpha);
  }
`;

function VolumetricLightShafts() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.ShaderMaterial[]>([]);

  // 7 volumetric shafts radiating at ~ -22° (Z rotation -0.38) from the key light source
  const shaftDefs = useMemo(() => {
    return [
      { x: -1.2, y: 1.8, z: -1.2, width: 2.2, length: 16.0, angle: -0.34, phase: 0.2 },
      { x: -0.4, y: 1.2, z: -0.8, width: 1.8, length: 15.0, angle: -0.38, phase: 1.4 },
      { x: 0.6, y: 0.8, z: -1.5, width: 2.5, length: 17.5, angle: -0.42, phase: 2.8 },
      { x: 1.4, y: 0.2, z: -0.6, width: 2.0, length: 14.5, angle: -0.36, phase: 3.9 },
      { x: -2.0, y: 2.2, z: -1.8, width: 1.6, length: 18.0, angle: -0.32, phase: 4.7 },
      { x: 2.2, y: -0.4, z: -1.4, width: 2.4, length: 16.5, angle: -0.40, phase: 5.5 },
      { x: 0.0, y: 1.5, z: -2.0, width: 3.0, length: 19.0, angle: -0.38, phase: 0.9 },
    ];
  }, []);

  const materials = useMemo(() => {
    return shaftDefs.map((def) => {
      return new THREE.ShaderMaterial({
        vertexShader: lightShaftVertexShader,
        fragmentShader: lightShaftFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.22 },
          uPhase: { value: def.phase },
          uColorCore: { value: new THREE.Color('#42D9CC') }, // Soft teal
          uColorEdge: { value: new THREE.Color('#063C43') }, // Dark teal
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
    });
  }, [shaftDefs]);

  useEffect(() => {
    materialsRef.current = materials;
    return () => {
      materials.forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state) => {
    if (!isViewVisible('hero')) return;
    const isReduced = getReducedMotion();
    const t = isReduced ? 0 : state.clock.getElapsedTime();
    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);

    materialsRef.current.forEach((mat, idx) => {
      mat.uniforms.uTime.value = t;
      const breath = isReduced ? 1.0 : (1.0 + Math.sin(t * 0.45 + idx * 0.8) * 0.12);
      mat.uniforms.uIntensity.value = 0.20 * breath * emergence;
    });

    if (groupRef.current && !isReduced) {
      groupRef.current.rotation.z = Math.sin(t * 0.12) * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={[-0.2, 0.4, -0.8]}>
      {shaftDefs.map((def, idx) => (
        <mesh
          key={`shaft-${idx}`}
          position={[def.x, def.y, def.z]}
          rotation={[0.10, 0.08, def.angle]}
        >
          <planeGeometry args={[def.width, def.length]} />
          <primitive object={materials[idx]} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

// ============================================================================
// 3. VOLUMETRIC ATMOSPHERE NEBULA (3D WebGL Volumetric Cloud & Depth Haze)
// Generates continuous, living celestial nebula clouds and atmospheric depth volume
// spanning the entire viewport width in deep and mid space (Z = -8.5 to -13.5).
// ============================================================================

const volumetricNebulaVertexShader = `
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const volumetricNebulaFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColorTeal;
  uniform vec3 uColorCyan;
  uniform vec3 uColorIndigo;
  uniform vec3 uColorAmber;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  // Lightweight 2D value noise
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(12.5);
      a *= 0.50;
    }
    return v;
  }

  void main() {
    // Elliptical radial vignette from center [0.5, 0.5] to prevent hard plane boundaries
    vec2 center = vUv - vec2(0.5, 0.5);
    float dist = length(center * vec2(1.0, 1.25)) * 2.0;
    float edgeMask = smoothstep(1.0, 0.12, dist);

    // Dynamic undulating noise coordinates with slow cosmic drift
    vec2 p = vUv * 3.4;
    float t = uTime * 0.055;
    float n1 = fbm(p + vec2(t * 0.35, -t * 0.22));
    float n2 = fbm(p * 1.4 - vec2(-t * 0.25, t * 0.45) + vec2(n1 * 0.75));

    // Volumetric cloud density
    float density = smoothstep(0.18, 0.82, n2) * edgeMask;

    // Atmospheric color grading across depth density:
    // Low density: Cosmic indigo/violet depth void
    // Mid density: Dark ink teal
    // High density / crests: Luminous atmospheric cyan & soft mint
    // Concentrated core accents: Warm amber starlight glow
    vec3 col = mix(uColorIndigo, uColorTeal, smoothstep(0.08, 0.42, density));
    col = mix(col, uColorCyan, smoothstep(0.42, 0.78, density));
    col = mix(col, uColorAmber, smoothstep(0.78, 1.0, density) * 0.35);

    float alpha = density * uIntensity * 0.55;
    gl_FragColor = vec4(col, alpha);
  }
`;

function VolumetricAtmosphereNebula() {
  const groupRef = useRef<THREE.Group>(null);
  const matDeepRef = useRef<THREE.ShaderMaterial>(null);
  const matMidRef = useRef<THREE.ShaderMaterial>(null);

  const uniformsDeep = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.55 },
      uColorTeal: { value: new THREE.Color('#063C43') },
      uColorCyan: { value: new THREE.Color('#28C6C0') },
      uColorIndigo: { value: new THREE.Color('#28204B') },
      uColorAmber: { value: new THREE.Color('#FFB547') },
    }),
    []
  );

  const uniformsMid = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.42 },
      uColorTeal: { value: new THREE.Color('#0A525C') },
      uColorCyan: { value: new THREE.Color('#42D9CC') },
      uColorIndigo: { value: new THREE.Color('#1F183D') },
      uColorAmber: { value: new THREE.Color('#FFD28A') },
    }),
    []
  );

  useFrame((state) => {
    if (!isViewVisible('hero')) return;
    const isReduced = getReducedMotion();
    const t = isReduced ? 0 : state.clock.getElapsedTime();
    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);
    const breath = isReduced ? 1.0 : (1.0 + Math.sin(t * 0.5) * 0.08);

    if (matDeepRef.current) {
      matDeepRef.current.uniforms.uTime.value = t;
      matDeepRef.current.uniforms.uIntensity.value = 0.55 * breath * emergence;
    }
    if (matMidRef.current) {
      matMidRef.current.uniforms.uTime.value = t;
      matMidRef.current.uniforms.uIntensity.value = 0.42 * breath * emergence;
    }

    if (groupRef.current && !isReduced) {
      const pointerX = state.pointer?.x ?? 0;
      const pointerY = state.pointer?.y ?? 0;
      groupRef.current.position.x = pointerX * 0.35;
      groupRef.current.position.y = pointerY * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Deep Cosmic Nebula Layer (Z = -13.5, sweeping across full screen width) */}
      <mesh position={[2.5, 0.8, -13.5]} rotation={[0.06, -0.05, 0.03]}>
        <planeGeometry args={[68, 42, 16, 16]} />
        <shaderMaterial
          ref={matDeepRef}
          vertexShader={volumetricNebulaVertexShader}
          fragmentShader={volumetricNebulaFragmentShader}
          uniforms={uniformsDeep}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Mid Atmospheric Volume Haze (Z = -8.5, framing midground space & planet depth) */}
      <mesh position={[-3.2, -0.6, -8.5]} rotation={[-0.04, 0.06, -0.02]}>
        <planeGeometry args={[56, 34, 16, 16]} />
        <shaderMaterial
          ref={matMidRef}
          vertexShader={volumetricNebulaVertexShader}
          fragmentShader={volumetricNebulaFragmentShader}
          uniforms={uniformsMid}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// ============================================================================
// 4. DISTANT SPATIAL STRUCTURES (Celestial Scale & Astronomical Coordinate Rings)
// Subtly visible mega-structures in the deep background (Z = -14.5) giving the
// viewer an immediate sense of scale and cosmic distance across the whole width.
// ============================================================================

function DistantSpatialStructures() {
  const groupRef = useRef<THREE.Group>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);

  // 5 Concentric celestial coordinate circles at astronomically inclined angles
  const ringMat = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: '#063C43',
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      wireframe: false,
    });
  }, []);

  useEffect(() => {
    ringMatRef.current = ringMat;
    return () => {
      ringMat.dispose();
    };
  }, [ringMat]);

  useFrame((state, delta) => {
    if (!groupRef.current || !isViewVisible('hero')) return;
    const isReduced = getReducedMotion();
    if (!isReduced) {
      groupRef.current.rotation.z += delta * 0.0010;
      const pointerX = state.pointer?.x ?? 0;
      const pointerY = state.pointer?.y ?? 0;
      groupRef.current.rotation.x = -pointerY * 0.020;
      groupRef.current.rotation.y = pointerX * 0.025;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, -14.5]}>
      {/* Outer Equator Ring (radius ~32) */}
      <mesh rotation={[0.42, 0.18, 0]}>
        <ringGeometry args={[31.92, 32.04, 120]} />
        <primitive object={ringMat} attach="material" />
      </mesh>

      {/* Mid-Outer Coordinate Ring (radius ~26) */}
      <mesh rotation={[-0.25, 0.35, -0.2]}>
        <ringGeometry args={[25.92, 26.04, 108]} />
        <primitive object={ringMat} attach="material" />
      </mesh>

      {/* Mid Coordinate Ring (radius ~21) */}
      <mesh rotation={[0.32, -0.45, 0.3]}>
        <ringGeometry args={[20.92, 21.02, 96]} />
        <primitive object={ringMat} attach="material" />
      </mesh>

      {/* Inner Inclined Meridian Ring (radius ~17) */}
      <mesh rotation={[-0.38, -0.28, 0.4]}>
        <ringGeometry args={[16.92, 17.02, 80]} />
        <primitive object={ringMat} attach="material" />
      </mesh>

      {/* Inner Polar Ring (radius ~13.5) */}
      <mesh rotation={[0.65, -0.15, -0.4]}>
        <ringGeometry args={[13.44, 13.52, 64]} />
        <primitive object={ringMat} attach="material" />
      </mesh>
    </group>
  );
}

// ============================================================================
// 5. MULTI-TIER SPATIAL PARTICLE ARCHITECTURE
// A) Foreground Bokeh (Z = 10.5 to 14.5, camera lens layer)
// B) Midground Atmospheric Motes (Z = -5.5 to 3.5, floating across entire width)
// C) Local Planetary Accretion Dust (Z = -2.5 to 4.5, around planet core)
// D) Distant Cosmic Starfield (Z = -8.5 to -17.5, deep cosmic star field)
// ============================================================================

function createCircularBokehTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(184, 255, 240, 0.95)');
  grad.addColorStop(0.35, 'rgba(184, 255, 240, 0.50)');
  grad.addColorStop(0.70, 'rgba(66, 217, 204, 0.15)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarlightTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.12, 'rgba(230, 250, 248, 0.95)');
  grad.addColorStop(0.35, 'rgba(66, 217, 204, 0.45)');
  grad.addColorStop(0.68, 'rgba(6, 60, 67, 0.12)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Foreground circular bokeh particles passing in front of camera lens (Depth Layer: Z = 10.5 to 14.5)
 */
function ForegroundBokeh({ count = 22 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const bokehTexture = useMemo(() => createCircularBokehTexture(), []);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (pseudoRandom(i * 5 + 1) - 0.5) * 20.0;
      pos[i * 3 + 1] = (pseudoRandom(i * 5 + 2) - 0.5) * 12.0;
      pos[i * 3 + 2] = 10.5 + pseudoRandom(i * 5 + 3) * 4.0;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !isViewVisible('hero') || getReducedMotion()) return;
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    const speed = HERO_CONFIG.motion.cycles.foregroundDustDriftSpeed * 60 * delta;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speed * (0.4 + pseudoRandom(i) * 0.6);
      if (arr[i * 3 + 1] > 7.0) {
        arr[i * 3 + 1] = -7.0;
      }
    }
    pos.needsUpdate = true;

    // Strong parallax response to mouse (sells foreground depth)
    const pointerX = state.pointer?.x ?? 0;
    const pointerY = state.pointer?.y ?? 0;
    pointsRef.current.position.x = pointerX * 0.55;
    pointsRef.current.position.y = pointerY * 0.38;
  });

  useEffect(() => () => {
    bokehTexture?.dispose();
  }, [bokehTexture]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.32}
        map={bokehTexture}
        color="#B8FFF0"
        transparent
        opacity={0.28}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Midground atmospheric floating motes wafting through space (Z = -5.5 to +3.5)
 * Continuous 3D Brownian drift spanning the entire hero midground (X: -26 to +26, Y: -13 to +13).
 */
function MidgroundAtmosphericMotes({ count = 180 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const moteTexture = useMemo(() => createCircularBokehTexture(), []);

  const [positions, colors, speeds, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);

    const tealMote = new THREE.Color('#42D9CC');
    const cyanMote = new THREE.Color('#28C6C0');
    const mintMote = new THREE.Color('#6EFFF0');
    const highlightMote = new THREE.Color('#DCE8F0');
    const amberMote = new THREE.Color('#FFD28A');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (pseudoRandom(i * 6 + 1) - 0.5) * 54.0;
      pos[i * 3 + 1] = (pseudoRandom(i * 6 + 2) - 0.5) * 28.0;
      pos[i * 3 + 2] = -5.5 + pseudoRandom(i * 6 + 3) * 9.0;

      const roll = pseudoRandom(i * 6 + 4);
      const c =
        roll > 0.65
          ? cyanMote
          : roll > 0.40
            ? mintMote
            : roll > 0.20
              ? tealMote
              : roll > 0.08
                ? amberMote
                : highlightMote;

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      spd[i] = 0.0018 + pseudoRandom(i * 6 + 5) * 0.0032;
      phs[i] = pseudoRandom(i * 6 + 6) * Math.PI * 2;
    }

    return [pos, col, spd, phs];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !isViewVisible('hero') || getReducedMotion()) return;
    const t = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Upward organic drift
      arr[idx + 1] += speeds[i] * delta * 60;
      // Harmonic horizontal sway
      arr[idx] += Math.sin(t * 0.35 + phases[i]) * 0.0035;
      arr[idx + 2] += Math.cos(t * 0.28 + phases[i]) * 0.0028;

      // Wrap around vertical and horizontal boundaries
      if (arr[idx + 1] > 14.0) arr[idx + 1] = -14.0;
      if (arr[idx] > 27.0) arr[idx] = -27.0;
      if (arr[idx] < -27.0) arr[idx] = 27.0;
    }
    posAttr.needsUpdate = true;

    const emergence = heroEntrance?.fingerprintEmergence ?? 1.0;
    if (materialRef.current) {
      const breath = Math.sin(t * 1.2) * 0.04;
      materialRef.current.opacity = (0.34 + breath) * emergence;
    }

    const pointerX = state.pointer?.x ?? 0;
    const pointerY = state.pointer?.y ?? 0;
    pointsRef.current.position.x = pointerX * 0.24;
    pointsRef.current.position.y = pointerY * 0.16;
  });

  useEffect(() => () => {
    moteTexture?.dispose();
  }, [moteTexture]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.085}
        map={moteTexture}
        vertexColors
        transparent
        opacity={0.34}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Midground atmospheric dust motes dancing around the fingerprint planet & orbital paths (Z = -2.5 to 4.5)
 */
function MidgroundAtmosphericDust({ count = 90 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const tealMote = new THREE.Color('#42D9CC');
    const cyanMote = new THREE.Color('#28C6C0');
    const highlightMote = new THREE.Color('#DCE8F0');

    for (let i = 0; i < count; i++) {
      const r = 2.2 + pseudoRandom(i * 3 + 1) * 7.5;
      const theta = pseudoRandom(i * 3 + 2) * Math.PI * 2;
      const z = -2.0 + pseudoRandom(i * 3 + 3) * 6.0;

      pos[i * 3] = r * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(theta) * 0.55; // Clustered loosely along horizontal orbital plane
      pos[i * 3 + 2] = z;

      const roll = pseudoRandom(i * 3 + 4);
      const c = roll > 0.6 ? tealMote : roll > 0.25 ? cyanMote : highlightMote;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !isViewVisible('hero') || getReducedMotion()) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.z += delta * 0.0035;
    pointsRef.current.rotation.y += delta * 0.0020;

    const emergence = heroEntrance?.fingerprintEmergence ?? 1.0;
    if (materialRef.current) {
      const twinkle = Math.sin(t * 1.6) * 0.04;
      materialRef.current.opacity = (0.28 + twinkle) * emergence;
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
        size={0.026}
        vertexColors
        transparent
        opacity={0.28}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Distant cosmic starfield & stardust field across deep space (Z = -8.5 to -17.5)
 * Decoupled from planet group to span the entire screen width (X: -38 to +38, Y: -24 to +24).
 * Uses multi-magnitude stars, realistic starlight sprite mapping, 5 palette families, and organic twinkle.
 */
function DistantCosmicField({ count = 480 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const starTexture = useMemo(() => createStarlightTexture(), []);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyan = new THREE.Color('#28C6C0');
    const mint = new THREE.Color('#5CF2D0');
    const darkTeal = new THREE.Color('#0A525C');
    const indigo = new THREE.Color('#8E7CC3');
    const amber = new THREE.Color('#FFD28A');
    const starlight = new THREE.Color('#E6F8F5');

    for (let i = 0; i < count; i++) {
      const x = (pseudoRandom(i * 5 + 1) - 0.5) * 76.0;
      const y = (pseudoRandom(i * 5 + 2) - 0.5) * 46.0;
      const z = -8.5 - pseudoRandom(i * 5 + 3) * 9.0;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const roll = pseudoRandom(i * 5 + 4);
      const c =
        roll > 0.72
          ? cyan
          : roll > 0.50
            ? starlight
            : roll > 0.32
              ? mint
              : roll > 0.16
                ? indigo
                : roll > 0.06
                  ? amber
                  : darkTeal;

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !isViewVisible('hero') || getReducedMotion()) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.z += delta * 0.0006;

    const emergence = heroEntrance?.fingerprintEmergence ?? 1.0;
    if (materialRef.current) {
      const twinkle = Math.sin(t * 1.5) * 0.06 + Math.cos(t * 2.3) * 0.04;
      materialRef.current.opacity = (0.42 + twinkle) * emergence;
    }

    const pointerX = state.pointer?.x ?? 0;
    const pointerY = state.pointer?.y ?? 0;
    pointsRef.current.position.x = pointerX * 0.12;
    pointsRef.current.position.y = pointerY * 0.08;
  });

  useEffect(() => () => {
    starTexture?.dispose();
  }, [starTexture]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.065}
        map={starTexture}
        vertexColors
        transparent
        opacity={0.42}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ============================================================================
// MAIN HERO SCENE EXPORT
// ============================================================================

export function HeroScene({
  progress = 0,
  focusedSlug = null,
  activeSlug = null,
  clickedSlug = null,
  onClickSatellite,
  onActiveSatelliteChange,
  maxSatellites = 4,
  enableTrails = true,
  enableDust = true,
}: HeroSceneProps) {
  const sceneGroupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const amberCounterLightRef = useRef<THREE.DirectionalLight>(null);
  const indigoRimLightRef = useRef<THREE.DirectionalLight>(null);
  const centralPointLightRef = useRef<THREE.PointLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);

  const { width: vpWidth } = useThree((state) => state.size);
  const isDesktop = vpWidth >= 1280;
  const isTablet = vpWidth >= 768 && vpWidth < 1280;

  // Spatial Anchors (Planet visual center ~28-32% from left, 50% height, fully inside SCENE_ZONE):
  const groupOffsetX = isDesktop
    ? HERO_CONFIG.composition.desktopGroupX
    : isTablet
      ? HERO_CONFIG.composition.tabletGroupX
      : HERO_CONFIG.composition.mobileGroupX;

  const groupOffsetY = isDesktop
    ? HERO_CONFIG.composition.desktopGroupY
    : isTablet
      ? HERO_CONFIG.composition.tabletGroupY
      : HERO_CONFIG.composition.mobileGroupY;

  const targetScaleBase = isDesktop ? 1.0 : isTablet ? 0.85 : 0.60;
  const finalGroupZ = isDesktop ? -2.8 : isTablet ? -2.2 : -1.8;

  useFrame((state, delta) => {
    if (!isViewVisible('hero')) return;
    notifyHero3DReady();
    const dt = Math.min(delta, 0.05);
    const isReduced = getReducedMotion();
    const curProgress = typeof progress === 'number' && progress > 0 ? progress : heroProgress.current;

    const entranceCamDist = isReduced ? 16.5 : (heroEntrance?.cameraDistance ?? 16.5);
    const entranceCamAngle = isReduced ? 0 : (heroEntrance?.cameraAngle ?? 0);
    const targetZ = entranceCamDist - curProgress * 1.5;
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 4.5, dt);

    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(0.20, HERO_CONFIG.planet.lighting.keyLight.intensity, emergence);
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.08, 0.28, emergence);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(0.10, HERO_CONFIG.planet.lighting.rimLight.intensity, emergence);
    }
    if (amberCounterLightRef.current) {
      amberCounterLightRef.current.intensity = THREE.MathUtils.lerp(0.08, HERO_CONFIG.planet.lighting.counterLightAmber.intensity, emergence);
    }
    if (indigoRimLightRef.current) {
      indigoRimLightRef.current.intensity = THREE.MathUtils.lerp(0.06, 0.90, emergence);
    }
    if (centralPointLightRef.current) {
      centralPointLightRef.current.intensity = THREE.MathUtils.lerp(0.10, 1.40, emergence);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(0.10, HERO_CONFIG.planet.lighting.fillLight.intensity, emergence);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.04, HERO_CONFIG.planet.lighting.ambient.intensity, emergence);
    }

    const settle = isReduced ? 1.0 : (heroEntrance?.settleProgress ?? 1.0);
    const targetGroupZ = isReduced ? finalGroupZ : (heroEntrance?.sceneGroupZ ?? finalGroupZ);

    if (sceneGroupRef.current) {
      const targetX = THREE.MathUtils.lerp(0, groupOffsetX, settle);
      const targetY = THREE.MathUtils.lerp(0, groupOffsetY, settle);
      const targetZPos = THREE.MathUtils.lerp(0, targetGroupZ, settle);
      sceneGroupRef.current.position.set(targetX, targetY, targetZPos);

      const targetScale = THREE.MathUtils.lerp(1.05 * targetScaleBase, targetScaleBase, settle);
      sceneGroupRef.current.scale.set(targetScale, targetScale, targetScale);
    }

    // Pointer Parallax (design.md §9: ±5.5° yaw, ±4.0° pitch)
    const pointerX = isReduced ? 0 : (state.pointer?.x ?? 0);
    const pointerY = isReduced ? 0 : (state.pointer?.y ?? 0);

    const targetRotX = -pointerY * 0.070 * settle;
    const targetRotY = pointerX * 0.085 * settle;

    if (sceneGroupRef.current) {
      sceneGroupRef.current.rotation.x = THREE.MathUtils.damp(
        sceneGroupRef.current.rotation.x,
        targetRotX,
        3.2,
        dt
      );
      sceneGroupRef.current.rotation.y = THREE.MathUtils.damp(
        sceneGroupRef.current.rotation.y,
        targetRotY,
        3.2,
        dt
      );
    }

    const camParallaxX = pointerX * 0.20 * settle;
    const camParallaxY = pointerY * 0.14 * settle;
    const camAngleX = Math.sin(entranceCamAngle) * 1.5;
    const camAngleY = (Math.cos(entranceCamAngle) - 1.0) * 0.8;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      camAngleX + camParallaxX,
      3.0,
      dt
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      camAngleY + camParallaxY,
      3.0,
      dt
    );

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

  useEffect(() => {
    notifyHero3DReady();
    return () => {
      if (typeof window !== 'undefined' && (window as unknown as { __hero?: object }).__hero) {
        delete (window as unknown as { __hero?: object }).__hero;
      }
    };
  }, []);

  return (
    <>
      {/* 1. Atmospheric Scene Fog (Midnight-Navy Exponential Depth) */}
      <AtmosphericFogController />

      {/* 2. Procedural Environment Map (Midnight Navy / Cyan / Amber / Indigo) */}
      <ProceduralEnvironment />

      {/* 3. Distant Spatial Structures (Astronomical Scale Coordinate Rings at Z = -14.5) */}
      <DistantSpatialStructures />

      {/* 4. Volumetric Atmospheric Nebula Clouds (Continuous Luminous Depth at Z = -13.5 and -8.5) */}
      <VolumetricAtmosphereNebula />

      {/* 5. Spatial 3D Volumetric Horizon (Cuts through space along X and Z) */}
      <SpatialVolumetricHorizon />

      {/* 6. Deep Cosmic Starfield & Stardust (Spans full viewport width X: -38 to +38 at Z = -8.5 to -17.5) */}
      <DistantCosmicField count={enableDust ? 480 : 160} />

      {/* 7. Midground Atmospheric Floating Motes (Living 3D Brownian dust across entire hero volume) */}
      {enableDust && <MidgroundAtmosphericMotes count={180} />}

      {/* 8. Main 3D Scene Group (Positioned at X = -5.6 inside SCENE_ZONE) */}
      <group ref={sceneGroupRef} position={[groupOffsetX, groupOffsetY, finalGroupZ]}>
        {/* Cohesive 6-Source Studio Lighting Rig scoped to planet & satellites */}
        <directionalLight
          ref={keyLightRef}
          position={[-4.5, 5.5, 6.5]}
          intensity={2.4}
          color="#BFFFF2"
        />
        <hemisphereLight
          ref={hemiLightRef}
          args={['#073E36', '#050B17', 0.28]}
        />
        <directionalLight
          ref={fillLightRef}
          position={[-3.0, -4.5, 4.0]}
          intensity={0.75}
          color="#063C43"
        />
        <directionalLight
          ref={rimLightRef}
          position={[-6.0, 3.5, -4.5]}
          intensity={3.2}
          color="#28C6C0"
        />
        <directionalLight
          ref={amberCounterLightRef}
          position={[5.0, -4.0, -2.5]}
          intensity={1.1}
          color="#FFB547"
        />
        {/* Restrained Indigo Rim Light grazing back-right silhouettes */}
        <directionalLight
          ref={indigoRimLightRef}
          position={[6.5, 6.0, -5.5]}
          intensity={0.90}
          color="#28204B"
        />
        {/* Central Local Illumination spilling soft teal light on orbiting elements */}
        <pointLight
          ref={centralPointLightRef}
          position={[-0.15, -0.05, 1.4]}
          intensity={1.4}
          distance={7.5}
          decay={2}
          color="#42D9CC"
        />
        <ambientLight
          ref={ambientLightRef}
          intensity={0.10}
          color="#020B14"
        />

        {/* Diagonal Volumetric Light Shafts */}
        <VolumetricLightShafts />

        {/* Sculptural 3D Fingerprint Planet */}
        <FingerprintPlanet progress={progress} />

        {/* Orbiting Satellites with physically illuminated materials */}
        <SatellitesOrbits
          progress={progress}
          activeSlug={focusedSlug || activeSlug}
          clickedSlug={clickedSlug}
          onClickSatellite={onClickSatellite}
          onActiveSatelliteChange={onActiveSatelliteChange}
          maxSatellites={maxSatellites}
          enableTrails={enableTrails}
        />

        {/* Local Planetary Accretion Dust Halo (Z = -2.5 to 4.5 around planet) */}
        {enableDust && <MidgroundAtmosphericDust count={90} />}
      </group>

      {/* 9. Foreground Circular Bokeh Particles (Z = 10.5 to 14.5, camera lens layer) */}
      {enableDust && <ForegroundBokeh count={22} />}
    </>
  );
}
