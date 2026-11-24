'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  SPACE_RGB_UNIFORMS,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { qualityManager } from './quality';

// -----------------------------------------------------------------------------
// Shaders for Distant Volumetric Cosmic Dust & Nebular Clouds
// -----------------------------------------------------------------------------

const COSMIC_VOLUME_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  out vec3 vWorldPos;
  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const COSMIC_VOLUME_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec2 vUv;
  in vec3 vWorldPos;
  out vec4 fragColor;

  uniform float uTime;
  uniform float uScroll;
  uniform float uDriftX;
  uniform float uLayerIndex;     // 0: Deep, 1: Mid, 2: Near
  uniform float uDensityGain;
  uniform float uScrollSpeed;
  uniform vec2 uResolution;
  uniform float uAspect;

  uniform vec3 uColVoid;
  uniform vec3 uColDarkDust;
  uniform vec3 uColMidDust;
  uniform vec3 uColLitDust;
  uniform vec3 uColStarlight;

  // 2D Hash function
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  // 2D Simplex / Gradient Noise
  float noise2D(vec2 p) {
    const float K1 = 0.366025404; // (sqrt(3)-1)/2;
    const float K2 = 0.211324865; // (3-sqrt(3))/6;

    vec2 i = floor(p + (p.x + p.y) * K1);
    vec2 a = p - i + (i.x + i.y) * K2;
    float m = step(a.y, a.x);
    vec2 o = vec2(m, 1.0 - m);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;

    vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
    vec3 n = h * h * h * h * vec3(dot(a, hash2(i + 0.0)), dot(b, hash2(i + o)), dot(c, hash2(i + 1.0)));

    return dot(n, vec3(70.0));
  }

  // 4-octave Fractional Brownian Motion with domain warping
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(cos(0.55), sin(0.55), -sin(0.55), cos(0.55));
    for (int i = 0; i < 4; i++) {
      v += a * noise2D(p);
      p = rot * p * 2.06 + vec2(100.0);
      a *= 0.50;
    }
    return v;
  }

  void main() {
    // Coordinate centering and aspect ratio scaling
    vec2 uv = (vUv - vec2(0.5)) * vec2(uAspect, 1.0);

    // Dynamic travel coordinates: scroll pushes forward through cosmic volume
    vec2 travelOffset = vec2(uDriftX * 0.15, -uScroll * uScrollSpeed);
    vec2 p = uv * (1.8 + uLayerIndex * 0.6) + travelOffset;

    // Slow atmospheric convection swirl (240s full cycle)
    float t = uTime * 0.018;

    // Two-stage Domain Warping for fluid-like interstellar gas tendrils
    // q = fbm(p), r = fbm(p + 4*q)
    vec2 q = vec2(
      fbm(p + vec2(0.0, 0.0) + vec2(t * 0.4, -t * 0.2)),
      fbm(p + vec2(5.2, 1.3) - vec2(t * 0.3, t * 0.3))
    );

    vec2 r = vec2(
      fbm(p + 3.2 * q + vec2(1.7, 9.2) + vec2(t * 0.2, t * 0.5)),
      fbm(p + 3.2 * q + vec2(8.3, 2.8) - vec2(t * 0.4, -t * 0.2))
    );

    // Final turbulent cloud density
    float f = fbm(p + 3.6 * r);
    float cloud = smoothstep(-0.25, 0.68, f);

    // Multi-scale cloud billow profile
    float billow = pow(cloud, 1.4);

    // Radial screen edge vignette to keep frame corners soft
    float distFromCenter = length((vUv - vec2(0.5)) * vec2(uAspect * 0.85, 1.0));
    float edgeFade = smoothstep(1.35, 0.45, distFromCenter);

    // Volumetric density accumulation (no left-side shadow attenuation, ensuring unobstructed background starlight)
    float density = billow * edgeFade * uDensityGain;
    if (density < 0.002) discard;

    // Chromatic color mapping:
    // Core: Deep oceanic teal/navy
    // Body: Rich emerald-teal interstellar dust
    // Rims: Subtle starlight-illuminated cyan gas filaments
    vec3 colDeep = mix(uColVoid, uColDarkDust, smoothstep(0.0, 0.4, billow));
    vec3 colBody = mix(uColMidDust, uColLitDust, smoothstep(0.3, 0.8, billow));
    vec3 colRim  = mix(uColLitDust, uColStarlight, smoothstep(0.7, 1.0, billow));

    vec3 finalCol = mix(colDeep, colBody, smoothstep(0.12, 0.60, billow));
    finalCol = mix(finalCol, colRim, smoothstep(0.62, 0.95, billow) * 0.65);

    // Layer-specific optical depth alpha
    float layerAlphaBase = uLayerIndex == 0.0 ? 0.38 : (uLayerIndex == 1.0 ? 0.28 : 0.20);
    float alpha = clamp(density * layerAlphaBase, 0.0, 1.0);

    // Strict relative luminance guardrail (relative luminance <= 0.035 outside planet)
    // Rec. 709 luminance: 0.2126*R + 0.7152*G + 0.0722*B
    float lum = dot(finalCol * alpha, vec3(0.2126, 0.7152, 0.0722));
    if (lum > 0.035) {
      finalCol *= (0.035 / lum);
    }

    fragColor = vec4(finalCol * alpha, alpha);
  }
`;

// -----------------------------------------------------------------------------
// Component: Multi-Layer Distant Cosmic Volume
// -----------------------------------------------------------------------------

interface VolumeLayerConfig {
  z: number;
  width: number;
  height: number;
  layerIndex: number;
  scrollSpeed: number;
  pointerDepth: number;
  densityGain: number;
}

export function CosmicVolume() {
  const size = useThree((state) => state.size);
  const layersGroupRef = useRef<THREE.Group>(null);

  // 3 depth layers spanning deep space
  const layers: VolumeLayerConfig[] = useMemo(() => [
    {
      z: -56.0,
      width: 195,
      height: 120,
      layerIndex: 0,
      scrollSpeed: 0.12, // Slow majestic drift in deep background
      pointerDepth: 0.10,
      densityGain: 1.15,
    },
    {
      z: -42.0,
      width: 155,
      height: 95,
      layerIndex: 1,
      scrollSpeed: 0.28, // Moderate mid-distance cruise
      pointerDepth: 0.25,
      densityGain: 0.95,
    },
    {
      z: -28.0,
      width: 115,
      height: 72,
      layerIndex: 2,
      scrollSpeed: 0.48, // Responsive foreground interstellar dust tendrils
      pointerDepth: 0.45,
      densityGain: 0.75,
    },
  ], []);

  // Shared shader materials per layer
  const materials = useMemo(() => {
    return layers.map((layer) => {
      return new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: COSMIC_VOLUME_VERTEX_SHADER,
        fragmentShader: COSMIC_VOLUME_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uDriftX: { value: 0 },
          uLayerIndex: { value: layer.layerIndex },
          uDensityGain: { value: layer.densityGain },
          uScrollSpeed: { value: layer.scrollSpeed },
          uResolution: { value: new THREE.Vector2(1920, 1080) },
          uAspect: { value: 1.0 },
          // Brand palette tokens
          uColVoid: { value: new THREE.Vector3(0.015, 0.038, 0.065) }, // Deep oceanic space navy
          uColDarkDust: { value: new THREE.Vector3(0.022, 0.068, 0.072) }, // Dark teal interstellar dust
          uColMidDust: { value: new THREE.Vector3(0.038, 0.135, 0.125) }, // Emerald-teal nebula body
          uColLitDust: { value: new THREE.Vector3(0.065, 0.220, 0.195) }, // Illuminated dust ridge
          uColStarlight: { value: new THREE.Vector3(0.180, 0.620, 0.580) }, // Starlight-lit cyan rim
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
      });
    });
  }, [layers]);

  const meshesRef = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const tier = qualityManager.getActiveTier();
    if (tier === 0 || isForcedColors()) {
      if (layersGroupRef.current) layersGroupRef.current.visible = false;
      return;
    }
    if (layersGroupRef.current) layersGroupRef.current.visible = true;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY } = scrollDirector.state;
    const aspect = size.width / Math.max(1, size.height);
    const vpHeight = typeof window !== 'undefined' ? window.innerHeight : 917;

    materials.forEach((mat, i) => {
      const layer = layers[i];
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uScroll.value = currentScroll;
      mat.uniforms.uDriftX.value = Math.sin(elapsed * 0.02) * 1.5;
      mat.uniforms.uResolution.value.set(size.width, size.height);
      mat.uniforms.uAspect.value = aspect;

      // Pointer parallax per depth layer
      const mesh = meshesRef.current[i];
      if (mesh) {
        // Skip layers on lower tiers: Tier 1 only renders deep layer 0
        if (tier === 1 && layer.layerIndex > 0) {
          mesh.visible = false;
          return;
        }
        if (tier === 2 && layer.layerIndex > 1) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;

        const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
          mouseX || 0,
          mouseY || 0,
          layer.pointerDepth,
          vpHeight
        );

        // Forward cruise along Z: scroll travel brings layer forward subtly
        const targetZ = layer.z + currentScroll * (8.0 + layer.layerIndex * 4.0);

        mesh.position.x = THREE.MathUtils.damp(mesh.position.x, pShiftX, 4.0, delta);
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, pShiftY, 4.0, delta);
        mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 4.0, delta);
      }
    });
  });

  return (
    <group ref={layersGroupRef} renderOrder={-68}>
      {layers.map((layer, i) => (
        <mesh
          key={i}
          ref={(el) => { meshesRef.current[i] = el; }}
          position={[0, 0, layer.z]}
          renderOrder={-68 + i}
          material={materials[i]}
        >
          <planeGeometry args={[layer.width, layer.height]} />
        </mesh>
      ))}
    </group>
  );
}
