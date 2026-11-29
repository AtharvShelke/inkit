'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage } from '../stage';
import { qualityManager } from './quality';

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

const GALAXY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec2 vUv;
  out vec4 fragColor;

  uniform vec2 uResolution;
  uniform float uAspect;
  uniform float uGalaxyWeight;
  uniform float uStarsWeight;
  uniform float uTime;

  uniform vec3 uSpaceVoid;
  uniform vec3 uDustDark;
  uniform vec3 uStarNeutral;
  uniform vec3 uStarGreen;

  // Pseudo-random 2D hash
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Smooth value noise for distant volumetric nebula wisps
  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbmNebula(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.05 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    // 1. Foundation: spherical cosmic void gradient
    // Deep starry oceanic navy in core, luminous interstellar depth at periphery
    float vignette = length((vUv - vec2(0.50, 0.50)) * vec2(uAspect * 0.7, 1.0));
    vec3 cosmicVoid = mix(uSpaceVoid, vec3(0.012, 0.028, 0.048), 0.75); // Rich deep oceanic navy
    vec3 oceanicHorizon = mix(uDustDark, vec3(0.018, 0.052, 0.068), 0.75); // Subtle atmospheric depth
    vec3 color = mix(cosmicVoid, oceanicHorizon, smoothstep(0.18, 0.95, vignette) * 0.65);

    // 1.5. Distant, low-opacity volumetric nebula veil (subtle deep-space layering)
    vec2 nebUv = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.4;
    float nebDrift = uTime * 0.008;
    float n1 = fbmNebula(nebUv + vec2(nebDrift, -nebDrift * 0.6));
    float n2 = fbmNebula(nebUv * 1.65 + vec2(-nebDrift * 0.7, nebDrift * 0.4) + 5.2);
    float nebMask = smoothstep(0.42, 0.86, n1 * 0.65 + n2 * 0.35);
    // Keep upper-left logo/header zone calm and unobscured
    float logoClear = smoothstep(0.05, 0.36, length(vUv - vec2(0.12, 0.90)));
    float nebStrength = nebMask * logoClear * (0.35 + 0.65 * smoothstep(0.15, 0.85, vignette));
    vec3 nebColor = mix(vec3(0.010, 0.032, 0.042), vec3(0.018, 0.058, 0.056), n2);
    color += nebColor * nebStrength * 0.42 * uStarsWeight;

    // 2. Diagonal Dust-Lane Band with diffuse galactic haze and micro-stars (L0)
    // Tilted diagonal coordinate (approx 35 degrees)
    float angle = 0.61; // ~35 deg
    mat2 rotBand = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    vec2 bandUv = rotBand * (vUv - vec2(0.5, 0.45));

    float bandDist = abs(bandUv.y);
    float bandEnvelope = exp(-bandDist * bandDist * 16.0);

    // Diffuse ambient galactic plane glow in deep teal-emerald
    vec3 galacticGlow = vec3(0.024, 0.076, 0.072) * bandEnvelope * 0.55 * uStarsWeight;
    color += galacticGlow;

    // Procedural dense micro-stars in the band with organic slow twinkle
    vec2 gridId = floor(vUv * 650.0);
    float starRand = hash21(gridId);
    float microTwinkle = 0.88 + 0.12 * sin(uTime * 1.8 + starRand * 45.0);
    float microStar = step(0.980, starRand) * pow(fract(starRand * 97.0), 3.0) * bandEnvelope * microTwinkle;

    // Ultra-distant background stardust across the full celestial sphere
    vec2 deepDustId = floor(vUv * 1180.0);
    float deepDustRand = hash21(deepDustId + 13.7);
    float deepDust = step(0.991, deepDustRand) * pow(fract(deepDustRand * 53.0), 3.2) * (0.85 + 0.15 * sin(uTime * 0.9 + deepDustRand * 30.0));
    color += mix(uStarNeutral, uStarGreen, step(0.88, deepDustRand)) * (deepDust * 0.045 * uStarsWeight);

    // Dark central absorbing lane cutting through the micro-stars
    float darkLane = 1.0 - 0.75 * exp(-bandDist * bandDist * 120.0);
    vec3 microStarCol = uStarNeutral * (microStar * 0.075 * darkLane * uStarsWeight);

    // Micro-stars along the galactic plane without dark absorbing dust-lane attenuation
    color += microStarCol;

    // 3. Logarithmic Spiral Galaxy (L0)
    // Positioned in upper-right quadrant, tilted 55 degrees, 2 arms
    if (uGalaxyWeight > 0.001) {
      vec2 galCenter = vec2(0.72, 0.74);
      vec2 galUv = (vUv - galCenter) * vec2(uAspect, 1.0);

      // Tilt 55 degrees (0.96 rad)
      float rad55 = 0.96;
      mat2 rot55 = mat2(cos(rad55), -sin(rad55), sin(rad55), cos(rad55));
      galUv = rot55 * galUv;

      // Flattened disc aspect ratio
      galUv.y *= 2.2;

      float r = length(galUv);
      float theta = atan(galUv.y, galUv.x);

      // 2-arm logarithmic spiral
      float armPhase = fract((theta - log(max(0.012, r)) * 1.85) / 3.14159265);
      float armDist = abs(armPhase - 0.5) * 2.0;
      float armIntensity = smoothstep(0.68, 0.12, armDist);

      // Radial envelope & core
      float core = exp(-r * 22.0) * 0.030;
      float disk = exp(-r * 5.2) * armIntensity * 0.022;

      // Subtle arm noise clumpiness
      float clumpNoise = hash21(floor(galUv * 80.0));
      disk *= (0.75 + 0.5 * clumpNoise);

      float galaxyIntensity = (core + disk) * uGalaxyWeight;

      // Subtle cool-white core to teal-tinted edge
      vec3 galCol = mix(uStarNeutral, uStarGreen, smoothstep(0.03, 0.22, r)) * galaxyIntensity;

      // Strict relative luminance clamp <= 3% (0.03)
      float galLum = dot(galCol, vec3(0.2126, 0.7152, 0.0722));
      if (galLum > 0.03) {
        galCol *= (0.03 / galLum);
      }

      color += galCol;
    }

    fragColor = vec4(color, 1.0);
  }
`;

export function GalaxyHaze() {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = useThree((state) => state.size);

  const material = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GALAXY_VERTEX_SHADER,
      fragmentShader: GALAXY_FRAGMENT_SHADER,
      uniforms: {
        uResolution: { value: new THREE.Vector2(1920, 1080) },
        uAspect: { value: 1.0 },
        uGalaxyWeight: { value: 0.0 },
        uStarsWeight: { value: 1.0 },
        uTime: { value: 0 },
        uSpaceVoid: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.spaceVoid) },
        uDustDark: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustDark) },
        uStarNeutral: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.starNeutral) },
        uStarGreen: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.starGreen) },
      },
      depthTest: false,
      depthWrite: false,
    });
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY, footerProgress } = scrollDirector.state;
    const isMobile = size.width < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    const spaceZ = SPACE_TRAVEL * currentScroll;
    const aspect = size.width / Math.max(1, size.height);

    material.uniforms.uResolution.value.set(size.width, size.height);
    material.uniforms.uAspect.value = aspect;
    material.uniforms.uTime.value = elapsed;

    // Smoothly damp galaxy and stars zone weights
    const targetGalaxy = stage.space.galaxy;
    const targetStars = stage.space.stars;
    material.uniforms.uGalaxyWeight.value = THREE.MathUtils.damp(
      material.uniforms.uGalaxyWeight.value,
      targetGalaxy,
      6.0,
      delta
    );
    material.uniforms.uStarsWeight.value = THREE.MathUtils.damp(
      material.uniforms.uStarsWeight.value,
      targetStars,
      6.0,
      delta
    );

    // Check forced-colors: high contrast mode disables dust and haze
    const forcedColorsActive = isForcedColors();
    if (forcedColorsActive) {
      meshRef.current.visible = false;
      return;
    }
    meshRef.current.visible = true;

    // Parallax 0.01 relative to scroll travel & pointer parallax with shared damp helper
    const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
      mouseX || 0,
      mouseY || 0,
      POINTER_PARALLAX_DEPTH.L0_GALAXY,
      size.height
    );
    const targetZ = -48.0 + spaceZ * 0.01;

    meshRef.current.position.x = THREE.MathUtils.damp(meshRef.current.position.x, pShiftX, 5.0, delta);
    meshRef.current.position.y = THREE.MathUtils.damp(meshRef.current.position.y, pShiftY, 5.0, delta);
    meshRef.current.position.z = targetZ;
  });

  const tier = qualityManager.getActiveTier();
  if (tier === 0) return null;

  return (
    <mesh ref={meshRef} position={[0, 0, -48]} renderOrder={-70} material={material}>
      <planeGeometry args={[160, 95]} />
    </mesh>
  );
}
