'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { noise3DGenerator } from './noise3d';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { qualityManager } from './quality';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage } from '../stage';

// Star Wars Forward Space Travel Vertex Shader
// Stars travel continuously forward along +Z towards the camera as the user scrolls,
// with depth wrapping and radial velocity elongation
const STAR_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aSize;
  in vec3 aColor;
  in vec2 aTwinkle;
  in float aIsBright;
  in float aParallaxSpeed;

  out vec3 vColor;
  out float vTwinkle;
  out float vIsBright;
  out vec3 vWorldPos;
  out float vDepthAlpha;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uPixelRatio;

  uniform float uTravelZ;
  uniform float uSpeedFactor;
  uniform float uZFar;
  uniform float uZNear;
  uniform float uDepthSpan;

  void main() {
    // 1. Forward Space Travel: travel forward along Z towards camera (Star Wars flight)
    float zShift = uTravelZ * aParallaxSpeed;
    float relZ = position.z - uZFar + zShift;
    float wrappedZ = uZFar + mod(relZ, uDepthSpan);

    // 2. Camera distance & perspective
    // Camera is at (0, 0, 7.0). Distance = 7.0 - wrappedZ.
    float distToCam = max(1.2, 7.0 - wrappedZ);

    vec4 worldPos = modelMatrix * vec4(position.xy, wrappedZ, 1.0);
    vec4 viewPos = viewMatrix * worldPos;
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewPos;

    // 3. Smooth depth fading (fades in at far horizon, fades out smoothly before camera near clip)
    float farFade = smoothstep(uZFar, uZFar + 12.0, wrappedZ);
    float nearFade = smoothstep(uZNear, uZNear - 4.5, wrappedZ);
    vDepthAlpha = farFade * nearFade;

    // 4. Slow organic starlight twinkle
    float twinkle = 1.0 - 0.12 * sin(uTime * aTwinkle.x + aTwinkle.y);
    vTwinkle = twinkle;

    vColor = aColor;
    vIsBright = aIsBright;

    // 5. Star size with distance attenuation and forward velocity boost
    float baseSize = aSize * uPixelRatio * (20.0 / distToCam);
    gl_PointSize = clamp(baseSize * (1.0 + uSpeedFactor * 0.45), 1.2 * uPixelRatio, 8.5 * uPixelRatio);
  }
`;

// Star Wars Forward Flight Fragment Shader with Radial Motion Streaks
const STAR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  precision highp sampler3D;

  in vec3 vColor;
  in float vTwinkle;
  in float vIsBright;
  in vec3 vWorldPos;
  in float vDepthAlpha;
  out vec4 fragColor;

  uniform sampler3D uNoise3D;
  uniform float uStarsWeight;
  uniform float uSpaceZ;
  uniform float uDriftX;
  uniform float uSpeedFactor;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);

    // Radial flight vector pointing outward from screen center (vanishing point)
    vec2 radialDir = normalize(vWorldPos.xy);
    float ang = atan(radialDir.y, radialDir.x);
    mat2 rot = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
    vec2 flightCoord = rot * coord;

    // Star Wars warp stretch along flight vector when traveling forward
    float stretch = clamp(uSpeedFactor * 1.8, 0.0, 3.5);
    flightCoord.x *= 1.0 / (1.0 + stretch);

    float dist = length(flightCoord);
    if (dist > 0.5) discard;

    // Soft round/elliptical star sprite
    float core = smoothstep(0.48, 0.05, dist);

    // 4-point cross diffraction spikes for top ~14 bright stars (calm when cruising)
    float spike = 0.0;
    if (vIsBright > 0.5 && uSpeedFactor < 0.25) {
      vec2 d = abs(coord);
      float crossX = exp(-d.y * 36.0) * exp(-d.x * 3.5);
      float crossY = exp(-d.x * 36.0) * exp(-d.y * 3.5);
      spike = max(crossX, crossY) * 0.70;
    }

    // Stars dimmed by volumetric nebula density along line of sight
    vec3 uvw = (vWorldPos + vec3(uDriftX, 0.0, uSpaceZ * 0.25)) * 0.035;
    vec4 nSample = texture(uNoise3D, uvw);
    float nebulaDensity = smoothstep(0.18, 0.72, nSample.r) * nSample.a;
    float nebulaDim = 1.0 - 0.65 * nebulaDensity;

    float totalIntensity = (core + spike) * vTwinkle * nebulaDim * uStarsWeight * vDepthAlpha;
    vec3 finalColor = vColor * totalIntensity;

    // Luminous starlight head when streaking forward at speed
    if (uSpeedFactor > 0.15) {
      finalColor += vec3(core * clamp(uSpeedFactor * 0.25, 0.0, 0.45));
    }

    fragColor = vec4(finalColor, totalIntensity);
  }
`;

// Deterministic pseudo-random generator
function pseudoRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface StarLayerConfig {
  name: string;
  countDesktop: number;
  countMobile: number;
  zMin: number;
  zMax: number;
  parallaxSpeed: number; // 0.35 far, 0.65 mid, 1.00 near
  renderOrder: number;
  seedOffset: number;
}

// 3 depth layers of stars forming a deep 3D corridor
const STAR_LAYERS: StarLayerConfig[] = [
  { name: 'far', countDesktop: 3800, countMobile: 1500, zMin: -65, zMax: -45, parallaxSpeed: 0.35, renderOrder: -63, seedOffset: 100 },
  { name: 'mid', countDesktop: 1600, countMobile: 700, zMin: -45, zMax: -25, parallaxSpeed: 0.65, renderOrder: -62, seedOffset: 5000 },
  { name: 'near', countDesktop: 500, countMobile: 250, zMin: -25, zMax: -5, parallaxSpeed: 1.00, renderOrder: -61, seedOffset: 9000 },
];

const Z_FAR = -65.0;
const Z_NEAR = 4.5;
const DEPTH_SPAN = Z_NEAR - Z_FAR; // 69.5 units

export function Stars() {
  const size = useThree((state) => state.size);
  const isMobile = size.width < 768;

  const farGroupRef = useRef<THREE.Group>(null);
  const midGroupRef = useRef<THREE.Group>(null);
  const nearGroupRef = useRef<THREE.Group>(null);

  const prevScrollRef = useRef<number>(0);
  const velocityDampRef = useRef<number>(0);

  // Fallback 1x1x1 3D texture
  const dummy3DTexture = useMemo(() => {
    const data = new Uint8Array([64, 64, 64, 255]);
    const tex = new THREE.Data3DTexture(data, 1, 1, 1);
    tex.format = THREE.RGBAFormat;
    tex.type = THREE.UnsignedByteType;
    tex.needsUpdate = true;
    return tex;
  }, []);

  const sharedMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      uniforms: {
        uNoise3D: { value: dummy3DTexture },
        uTime: { value: 0 },
        uPixelRatio: { value: 1.0 },
        uStarsWeight: { value: 1.0 },
        uSpaceZ: { value: 0 },
        uDriftX: { value: 0 },
        uTravelZ: { value: 0.0 },
        uSpeedFactor: { value: 0.0 },
        uZFar: { value: Z_FAR },
        uZNear: { value: Z_NEAR },
        uDepthSpan: { value: DEPTH_SPAN },
      },
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      transparent: true,
    });
  }, [dummy3DTexture]);

  // Generate deterministic star buffer geometries for all 3 layers
  const geometries = useMemo(() => {
    // 14 prominent stars across the sky to receive 4-point optical diffraction spikes
    const brightStarIndices = new Set([12, 85, 230, 410, 680, 1120, 1540, 2010, 2600, 3100, 3750, 4200, 4600, 5100]);

    return STAR_LAYERS.map((layer) => {
      const count = isMobile ? layer.countMobile : layer.countDesktop;

      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const colors = new Float32Array(count * 3);
      const twinkles = new Float32Array(count * 2);
      const isBright = new Float32Array(count);
      const parallaxSpeed = new Float32Array(count);

      const neutralCol = SPACE_RGB_UNIFORMS.starNeutral;
      const greenCol = SPACE_RGB_UNIFORMS.starGreen;

      for (let i = 0; i < count; i++) {
        const seed = layer.seedOffset + i * 5;

        // Position spread across 3D flight tunnel: x in [-46, 46], y in [-30, 30], z in [zMin, zMax]
        positions[i * 3 + 0] = (pseudoRand(seed + 0) - 0.5) * 92;
        positions[i * 3 + 1] = (pseudoRand(seed + 1) - 0.5) * 60;
        positions[i * 3 + 2] = layer.zMin + pseudoRand(seed + 2) * (layer.zMax - layer.zMin);

        // Power-law magnitude distribution (many faint, few bright)
        const randMag = pseudoRand(seed + 3);
        const powerLaw = Math.pow(randMag, 3.5);
        sizes[i] = powerLaw * 3.4 + 1.4;

        // Color selection: 85% neutral, <= 15% emerald/teal green
        const randCol = pseudoRand(seed + 4);
        const isGreen = randCol < 0.14;
        const col = isGreen ? greenCol : neutralCol;
        colors[i * 3 + 0] = col[0];
        colors[i * 3 + 1] = col[1];
        colors[i * 3 + 2] = col[2];

        // Twinkle: period 3-9s
        const period = 3.0 + pseudoRand(seed + 5) * 6.0;
        const freq = (2 * Math.PI) / period;
        const phase = pseudoRand(seed + 6) * Math.PI * 2;
        twinkles[i * 2 + 0] = freq;
        twinkles[i * 2 + 1] = phase;

        const globalIdx = layer.seedOffset + i;
        isBright[i] = brightStarIndices.has(globalIdx) ? 1.0 : 0.0;
        parallaxSpeed[i] = layer.parallaxSpeed;
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
      geom.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
      geom.setAttribute('aTwinkle', new THREE.BufferAttribute(twinkles, 2));
      geom.setAttribute('aIsBright', new THREE.BufferAttribute(isBright, 1));
      geom.setAttribute('aParallaxSpeed', new THREE.BufferAttribute(parallaxSpeed, 1));
      return geom;
    });
  }, [isMobile]);

  useFrame((state, delta) => {
    const tier = qualityManager.getActiveTier();
    const isStatic = tier === 0;

    const elapsed = isStatic ? 0.0 : state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY, footerProgress } = scrollDirector.state;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    const spaceZ = SPACE_TRAVEL * currentScroll;
    const driftX = isStatic ? 0.0 : Math.sin(elapsed * 0.02) * 1.5;

    // Track scroll velocity for Star Wars forward flight streaks
    const scrollDelta = Math.abs(currentScroll - prevScrollRef.current);
    prevScrollRef.current = currentScroll;
    const instantaneousVelocity = THREE.MathUtils.clamp(
      (scrollDelta / Math.max(0.001, delta)) * 14.0,
      0.0,
      3.0
    );
    velocityDampRef.current = THREE.MathUtils.damp(
      velocityDampRef.current,
      instantaneousVelocity,
      9.0,
      delta
    );

    // Forward space travel: idle cosmic cruise (1.6 units/s) + scroll drive (160 units forward)
    const forwardTravelZ = isStatic ? 0.0 : currentScroll * 160.0 + elapsed * 1.6;

    // Connect active 3D noise texture once generated
    const noiseTex = noise3DGenerator.getTexture() || dummy3DTexture;
    sharedMaterial.uniforms.uNoise3D.value = noiseTex;
    sharedMaterial.uniforms.uTime.value = elapsed;
    sharedMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.5);
    sharedMaterial.uniforms.uSpaceZ.value = spaceZ;
    sharedMaterial.uniforms.uDriftX.value = driftX;
    sharedMaterial.uniforms.uTravelZ.value = forwardTravelZ;
    sharedMaterial.uniforms.uSpeedFactor.value = velocityDampRef.current;

    // Smoothly damp zone stars weight (boost in forced-colors mode)
    const starWeight = isForcedColors() ? 1.0 : stage.space.stars;
    sharedMaterial.uniforms.uStarsWeight.value = isStatic
      ? starWeight
      : THREE.MathUtils.damp(
          sharedMaterial.uniforms.uStarsWeight.value,
          starWeight,
          6.0,
          delta
        );

    // Pointer parallax shifts
    const vpHeight = typeof window !== 'undefined' ? window.innerHeight : 917;

    if (farGroupRef.current) {
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L1_STARS_FAR,
        vpHeight
      );
      farGroupRef.current.position.x = isStatic
        ? pShiftX
        : THREE.MathUtils.damp(farGroupRef.current.position.x, pShiftX, 5.0, delta);
      farGroupRef.current.position.y = isStatic
        ? pShiftY
        : THREE.MathUtils.damp(farGroupRef.current.position.y, pShiftY, 5.0, delta);
    }

    if (midGroupRef.current) {
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L1_STARS_MID,
        vpHeight
      );
      midGroupRef.current.position.x = isStatic
        ? pShiftX
        : THREE.MathUtils.damp(midGroupRef.current.position.x, pShiftX, 5.0, delta);
      midGroupRef.current.position.y = isStatic
        ? pShiftY
        : THREE.MathUtils.damp(midGroupRef.current.position.y, pShiftY, 5.0, delta);
    }

    if (nearGroupRef.current) {
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L1_STARS_NEAR,
        vpHeight
      );
      nearGroupRef.current.position.x = isStatic
        ? pShiftX
        : THREE.MathUtils.damp(nearGroupRef.current.position.x, pShiftX, 5.0, delta);
      nearGroupRef.current.position.y = isStatic
        ? pShiftY
        : THREE.MathUtils.damp(nearGroupRef.current.position.y, pShiftY, 5.0, delta);
    }
  });

  return (
    <>
      {/* Layer 1 Far Stars */}
      <group ref={farGroupRef} renderOrder={STAR_LAYERS[0].renderOrder}>
        <points geometry={geometries[0]} material={sharedMaterial} />
      </group>

      {/* Layer 1 Mid Stars */}
      <group ref={midGroupRef} renderOrder={STAR_LAYERS[1].renderOrder}>
        <points geometry={geometries[1]} material={sharedMaterial} />
      </group>

      {/* Layer 1 Near Stars */}
      <group ref={nearGroupRef} renderOrder={STAR_LAYERS[2].renderOrder}>
        <points geometry={geometries[2]} material={sharedMaterial} />
      </group>
    </>
  );
}
