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

const STAR_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aSize;
  in vec3 aColor;
  in vec2 aTwinkle;
  in float aIsBright;

  out vec3 vColor;
  out float vTwinkle;
  out float vIsBright;
  out vec3 vWorldPos;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 viewPos = viewMatrix * worldPos;
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewPos;

    // Slow shader twinkle: amplitude <= 12%, period 3-9s
    float twinkle = 1.0 - 0.11 * sin(uTime * aTwinkle.x + aTwinkle.y);
    vTwinkle = twinkle;

    vColor = aColor;
    vIsBright = aIsBright;

    // Calculate screen point size with distance attenuation and minimum 1.5px limit
    float dist = max(1.0, -viewPos.z);
    float baseSize = aSize * uPixelRatio * (18.0 / dist);
    gl_PointSize = clamp(baseSize, 1.5 * uPixelRatio, 6.0 * uPixelRatio);
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  precision highp sampler3D;

  in vec3 vColor;
  in float vTwinkle;
  in float vIsBright;
  in vec3 vWorldPos;
  out vec4 fragColor;

  uniform sampler3D uNoise3D;
  uniform float uStarsWeight;
  uniform float uSpaceZ;
  uniform float uDriftX;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Soft round sprite with smooth falloff to eliminate sub-pixel shimmer
    float core = smoothstep(0.5, 0.06, dist);

    // 4-point cross diffraction spikes for top ~14 bright stars (area <= 0.5%)
    float spike = 0.0;
    if (vIsBright > 0.5) {
      vec2 d = abs(coord);
      float crossX = exp(-d.y * 36.0) * exp(-d.x * 3.5);
      float crossY = exp(-d.x * 36.0) * exp(-d.y * 3.5);
      spike = max(crossX, crossY) * 0.70;
    }

    // Stars dimmed by nebula density along their line of sight
    vec3 uvw = (vWorldPos + vec3(uDriftX, 0.0, uSpaceZ * 0.25)) * 0.035;
    vec4 nSample = texture(uNoise3D, uvw);
    float nebulaDensity = smoothstep(0.18, 0.72, nSample.r) * nSample.a;
    float nebulaDim = 1.0 - 0.65 * nebulaDensity;

    float totalIntensity = (core + spike) * vTwinkle * nebulaDim * uStarsWeight;
    vec3 finalColor = vColor * totalIntensity;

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
  parallax: number;
  renderOrder: number;
  seedOffset: number;
}

const STAR_LAYERS: StarLayerConfig[] = [
  { name: 'far', countDesktop: 4000, countMobile: 1600, zMin: -45, zMax: -36, parallax: 0.02, renderOrder: -63, seedOffset: 100 },
  { name: 'mid', countDesktop: 1500, countMobile: 600, zMin: -35, zMax: -26, parallax: 0.05, renderOrder: -62, seedOffset: 5000 },
  { name: 'near', countDesktop: 400, countMobile: 1600, zMin: -25, zMax: -16, parallax: 0.10, renderOrder: -61, seedOffset: 9000 },
];

export function Stars() {
  const size = useThree((state) => state.size);
  const isMobile = size.width < 768;

  const farGroupRef = useRef<THREE.Group>(null);
  const midGroupRef = useRef<THREE.Group>(null);
  const nearGroupRef = useRef<THREE.Group>(null);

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
      },
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      transparent: true,
    });
  }, [dummy3DTexture]);

  // Generate deterministic star buffer geometries for all 3 layers
  const geometries = useMemo(() => {
    // Total 14 bright stars across the entire sky to receive diffraction spikes
    const brightStarIndices = new Set([12, 85, 230, 410, 680, 1120, 1540, 2010, 2600, 3100, 3750, 4200, 4600, 5100]);

    return STAR_LAYERS.map((layer) => {
      const count = isMobile ? layer.countMobile : layer.countDesktop;

      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const colors = new Float32Array(count * 3);
      const twinkles = new Float32Array(count * 2);
      const isBright = new Float32Array(count);

      const neutralCol = SPACE_RGB_UNIFORMS.starNeutral;
      const greenCol = SPACE_RGB_UNIFORMS.starGreen;

      for (let i = 0; i < count; i++) {
        const seed = layer.seedOffset + i * 5;

        // Position spread: x in [-42, 42], y in [-26, 26], z in [zMin, zMax]
        positions[i * 3 + 0] = (pseudoRand(seed + 0) - 0.5) * 84;
        positions[i * 3 + 1] = (pseudoRand(seed + 1) - 0.5) * 52;
        positions[i * 3 + 2] = layer.zMin + pseudoRand(seed + 2) * (layer.zMax - layer.zMin);

        // Power-law magnitude distribution (many faint, few bright)
        const randMag = pseudoRand(seed + 3);
        const powerLaw = Math.pow(randMag, 3.5);
        sizes[i] = powerLaw * 3.2 + 1.5; // 1.5px to ~4.7px

        // Color selection: 85% neutral, <= 15% emerald/teal green
        const randCol = pseudoRand(seed + 4);
        const isGreen = randCol < 0.14;
        const col = isGreen ? greenCol : neutralCol;
        colors[i * 3 + 0] = col[0];
        colors[i * 3 + 1] = col[1];
        colors[i * 3 + 2] = col[2];

        // Twinkle: period 3-9s (freq ~ 0.7-2.1 rad/s), phase in [0, 2pi]
        const period = 3.0 + pseudoRand(seed + 5) * 6.0;
        const freq = (2 * Math.PI) / period;
        const phase = pseudoRand(seed + 6) * Math.PI * 2;
        twinkles[i * 2 + 0] = freq;
        twinkles[i * 2 + 1] = phase;

        // Top 14 stars receive 4-point diffraction spikes
        const globalIdx = layer.seedOffset + i;
        isBright[i] = brightStarIndices.has(globalIdx) ? 1.0 : 0.0;
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
      geom.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
      geom.setAttribute('aTwinkle', new THREE.BufferAttribute(twinkles, 2));
      geom.setAttribute('aIsBright', new THREE.BufferAttribute(isBright, 1));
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

    // Connect active 3D noise texture once generated
    const noiseTex = noise3DGenerator.getTexture() || dummy3DTexture;
    sharedMaterial.uniforms.uNoise3D.value = noiseTex;
    sharedMaterial.uniforms.uTime.value = elapsed;
    sharedMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2.0);
    sharedMaterial.uniforms.uSpaceZ.value = spaceZ;
    sharedMaterial.uniforms.uDriftX.value = driftX;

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

    // Pointer parallax shifts: pointer * depthFactor * 14px with shared damp helper
    const vpHeight = typeof window !== 'undefined' ? window.innerHeight : 917;

    // Far layer (parallax 0.02, depthFactor 0.20)
    if (farGroupRef.current) {
      const targetZ = spaceZ * 0.02;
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
      farGroupRef.current.position.z = targetZ;
    }

    // Mid layer (parallax 0.05, depthFactor 0.35)
    if (midGroupRef.current) {
      const targetZ = spaceZ * 0.05;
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
      midGroupRef.current.position.z = targetZ;
    }

    // Near layer (parallax 0.10, depthFactor 0.50)
    if (nearGroupRef.current) {
      const targetZ = spaceZ * 0.10;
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
      nearGroupRef.current.position.z = targetZ;
    }
  });

  return (
    <>
      {/* Far Stars (L1, 4000 pts, parallax 0.02) */}
      <group ref={farGroupRef} renderOrder={-63}>
        <points geometry={geometries[0]} material={sharedMaterial} />
      </group>

      {/* Mid Stars (L1, 1500 pts, parallax 0.05) */}
      <group ref={midGroupRef} renderOrder={-62}>
        <points geometry={geometries[1]} material={sharedMaterial} />
      </group>

      {/* Near Stars (L1, 400 pts, parallax 0.10) */}
      <group ref={nearGroupRef} renderOrder={-61}>
        <points geometry={geometries[2]} material={sharedMaterial} />
      </group>
    </>
  );
}
