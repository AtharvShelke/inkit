'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { qualityManager } from './quality';

// Majestic Distant Spiral Galaxy Vertex Shader
const GALAXY_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

// Photorealistic Distant Spiral Galaxy Fragment Shader (Andromeda-class Spiral)
// Features: Glowing starlight nucleus, 2 primary logarithmic spiral arms,
// dark interstellar dust lanes, blue HII star-forming clusters, and soft halo
const GALAXY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec2 vUv;
  out vec4 fragColor;

  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uCoreColor;
  uniform vec3 uArmColor;
  uniform vec3 uDustColor;
  uniform vec3 uClusterColor;

  // Pseudo-random 2D hash
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    // Center UV at (0, 0)
    vec2 p = vUv - vec2(0.5);

    // Elliptical disc inclination tilt (galaxy viewed at ~58 degree tilt)
    p.y *= 2.3;

    float r = length(p);
    if (r > 0.5) discard;

    float theta = atan(p.y, p.x);

    // Slow stately rotation over time (240s full cycle)
    float rotTheta = theta + uTime * 0.025;

    // 1. Central Galactic Nucleus (intense golden-white starlight core)
    float coreDisc = exp(-r * 28.0) * 1.8;
    float bulge = exp(-r * 7.5) * 0.55;
    float nucleus = coreDisc + bulge;

    // 2. Logarithmic Spiral Arms (2 major arms wrapping smoothly)
    // theta = (1 / b) * ln(r / a) -> armPhase calculation
    float b = 0.32; // spiral winding tightness
    float armPhase = fract((rotTheta - log(max(0.008, r)) / b) / 3.14159265);
    float armDist = abs(armPhase - 0.5) * 2.0;

    // Exponential arm profile with radial falloff
    float armProfile = smoothstep(0.72, 0.10, armDist);
    float armEnvelope = smoothstep(0.04, 0.16, r) * exp(-r * 4.8);
    float spiralArms = armProfile * armEnvelope * 1.35;

    // 3. Dark Interstellar Dust Lanes (absorption along inner arm edges)
    // Dust lanes typically hug the inner concavity of spiral arms
    float dustPhase = fract((rotTheta - log(max(0.008, r)) / b + 0.18) / 3.14159265);
    float dustDist = abs(dustPhase - 0.5) * 2.0;
    float dustProfile = smoothstep(0.35, 0.02, dustDist) * smoothstep(0.05, 0.22, r) * exp(-r * 5.0);
    float dustAbsorb = clamp(dustProfile * 0.75, 0.0, 0.85);

    // 4. Young Blue-White Star Clusters (HII knots sprinkled along outer spiral arms)
    vec2 clusterGrid = floor(p * 90.0);
    float clusterRand = hash21(clusterGrid);
    float clusterKnot = step(0.965, clusterRand) * armEnvelope * armProfile * 2.8;

    // 5. Outer Elliptical Halo Diffusion
    float outerHalo = exp(-r * 3.8) * 0.18;

    // Composite Galaxy Light
    float galaxyLight = (nucleus + spiralArms * (1.0 - dustAbsorb) + clusterKnot * 0.8 + outerHalo);

    // Color grading:
    // Core: warm golden-white starlight
    // Arms: signature cyan/mint-white starlight
    // Clusters: brilliant crystalline diamond-blue
    // Dust: deep dark absorbing brown-emerald
    vec3 col = mix(uCoreColor, uArmColor, smoothstep(0.04, 0.26, r));
    col = mix(col, uClusterColor, clusterKnot * 0.5);
    col = mix(col, uDustColor, dustAbsorb * 0.65);

    // Edge falloff mask
    float edgeMask = smoothstep(0.50, 0.36, r);
    float finalAlpha = clamp(galaxyLight * edgeMask * uOpacity * 0.85, 0.0, 1.0);

    if (finalAlpha <= 0.001) discard;

    // Strict relative luminance guardrail (max luminance <= 0.024)
    float lum = dot(col * finalAlpha, vec3(0.2126, 0.7152, 0.0722));
    if (lum > 0.024) {
      col *= (0.024 / lum);
    }

    fragColor = vec4(col * finalAlpha, finalAlpha);
  }
`;

export function DistantGalaxy() {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = useThree((state) => state.size);

  const material = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GALAXY_VERTEX_SHADER,
      fragmentShader: GALAXY_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.85 },
        uCoreColor: { value: new THREE.Vector3(1.0, 0.94, 0.82) }, // Warm starlight core
        uArmColor: { value: new THREE.Vector3(0.40, 0.88, 0.82) }, // Mint-cyan arm starlight
        uDustColor: { value: new THREE.Vector3(0.015, 0.07, 0.06) }, // Dark dust absorption
        uClusterColor: { value: new THREE.Vector3(0.72, 0.94, 1.0) }, // Blue-white HII knots
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const tier = qualityManager.getActiveTier();
    if (tier === 0 || isForcedColors()) {
      meshRef.current.visible = false;
      return;
    }
    meshRef.current.visible = true;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY } = scrollDirector.state;

    material.uniforms.uTime.value = elapsed;

    // Deep space parallax shift (pointer parallax depth 0.15)
    const vpHeight = typeof window !== 'undefined' ? window.innerHeight : 917;
    const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
      mouseX || 0,
      mouseY || 0,
      POINTER_PARALLAX_DEPTH.L0_GALAXY,
      vpHeight
    );

    // Anchor galaxy in upper-right celestial vault with 3D perspective orientation
    // Base position: x = 14.5, y = 8.2, z = -46.0
    // Parallax forward travel: moves slightly with scroll journey
    const baseZ = -46.0;
    const scrollZ = currentScroll * 6.0; // Subtle forward cruise

    meshRef.current.position.x = THREE.MathUtils.damp(meshRef.current.position.x, 14.5 + pShiftX, 4.0, delta);
    meshRef.current.position.y = THREE.MathUtils.damp(meshRef.current.position.y, 8.2 + pShiftY, 4.0, delta);
    meshRef.current.position.z = baseZ + scrollZ;

    // Elegant 3D perspective tilt: 32 deg pitch, -24 deg yaw, 18 deg roll
    meshRef.current.rotation.x = (32 * Math.PI) / 180;
    meshRef.current.rotation.y = (-24 * Math.PI) / 180;
    meshRef.current.rotation.z = (18 * Math.PI) / 180 + Math.sin(elapsed * 0.015) * 0.03;
  });

  return (
    <mesh ref={meshRef} position={[14.5, 8.2, -46]} renderOrder={-65} material={material}>
      {/* 68x36 unit celestial disc plane */}
      <planeGeometry args={[68, 36]} />
    </mesh>
  );
}
