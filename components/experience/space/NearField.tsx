'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { noise3DGenerator } from './noise3d';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';

import { qualityManager } from './quality';

// Camera-facing wisp vertex shader
const WISP_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  out vec3 vWorldPosition;
  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

// Wisp fragment shader (WebGL2 / GLSL 3.00 es)
const WISP_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  precision highp sampler3D;

  in vec2 vUv;
  in vec3 vWorldPosition;
  out vec4 fragColor;

  uniform sampler3D uNoise3D;
  uniform float uSliceZ;
  uniform float uTime;
  uniform vec3 uDustDark;
  uniform vec3 uDustMid;

  void main() {
    // Elliptical falloff mask for soft ribbon wisp boundary
    vec2 centered = (vUv - 0.5) * vec2(1.0, 1.8);
    float dist = length(centered);
    float edgeMask = smoothstep(0.5, 0.10, dist);

    if (edgeMask <= 0.001) discard;

    // Sample 3D noise texture slice
    vec3 uvw = vec3(vUv * 0.45, uSliceZ + sin(uTime * 0.05) * 0.05);
    vec4 nSample = texture(uNoise3D, uvw);

    // Density: R channel cloud body modulated by edge mask
    float rawDensity = smoothstep(0.18, 0.70, nSample.r) * edgeMask;

    // Strict alpha cap: alpha <= 0.10 per PROMPT.md §3
    // Peak alpha ~ 0.095 guarantees >= 8% dimming of planet rim during crossing
    float alpha = clamp(rawDensity * 0.095, 0.0, 0.10);

    // Dark absorbing dust color with subtle emerald rim tone
    vec3 dustColor = mix(uDustDark, uDustMid, nSample.g * 0.4);

    fragColor = vec4(dustColor, alpha);
  }
`;

interface WispDef {
  baseX: number;
  baseY: number;
  baseZ: number;
  width: number;
  height: number;
  parallaxRatio: number; // 1.4 - 1.8x parallax
  sliceZ: number;
  phase: number;
}

export function NearField() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  // 7 camera-facing wisps in front of planet (z in [3.8, 5.2], camera at z = 7)
  const wisps: WispDef[] = useMemo(() => [
    { baseX: -2.8, baseY: 1.2, baseZ: 4.8, width: 8.5, height: 4.2, parallaxRatio: 1.45, sliceZ: 0.12, phase: 0.0 },
    { baseX: 2.2, baseY: -1.0, baseZ: 4.2, width: 7.8, height: 3.8, parallaxRatio: 1.62, sliceZ: 0.28, phase: 1.2 },
    { baseX: -0.5, baseY: -2.2, baseZ: 5.1, width: 9.0, height: 4.5, parallaxRatio: 1.55, sliceZ: 0.45, phase: 2.4 },
    { baseX: 1.8, baseY: 2.0, baseZ: 4.5, width: 8.0, height: 4.0, parallaxRatio: 1.72, sliceZ: 0.60, phase: 3.6 },
    { baseX: -3.5, baseY: -0.8, baseZ: 3.9, width: 7.2, height: 3.5, parallaxRatio: 1.50, sliceZ: 0.75, phase: 4.8 },
    { baseX: 0.2, baseY: 0.5, baseZ: 4.6, width: 9.5, height: 4.8, parallaxRatio: 1.68, sliceZ: 0.88, phase: 5.5 },
    { baseX: 3.2, baseY: 1.5, baseZ: 5.0, width: 8.2, height: 4.1, parallaxRatio: 1.78, sliceZ: 0.35, phase: 0.8 },
  ], []);

  // Shared material factory for wisps
  const materials = useMemo(() => {
    return wisps.map((wisp) => {
      return new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: WISP_VERTEX_SHADER,
        fragmentShader: WISP_FRAGMENT_SHADER,
        uniforms: {
          uNoise3D: { value: null },
          uSliceZ: { value: wisp.sliceZ },
          uTime: { value: 0 },
          uDustDark: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustDark) },
          uDustMid: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustMid) },
        },
        transparent: true,
        depthTest: true,
        depthWrite: false,
      });
    });
  }, [wisps]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // High contrast mode disables near-field dust wisps
    if (isForcedColors()) {
      groupRef.current.visible = false;
      return;
    }
    groupRef.current.visible = true;

    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY } = scrollDirector.state;
    const spaceZ = SPACE_TRAVEL * currentScroll;
    const vpHeight = typeof window !== 'undefined' ? window.innerHeight : 917;

    const noiseTex = noise3DGenerator.getTexture();

    // Calculate pointer parallax shift for near field (depthFactor 1.00)
    const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
      mouseX || 0,
      mouseY || 0,
      POINTER_PARALLAX_DEPTH.L5_NEAR_FIELD,
      vpHeight
    );

    wisps.forEach((wisp, i) => {
      const mesh = meshRefs.current[i];
      const mat = materials[i];
      if (!mesh || !mat) return;

      if (noiseTex && mat.uniforms.uNoise3D.value !== noiseTex) {
        mat.uniforms.uNoise3D.value = noiseTex;
      }
      mat.uniforms.uTime.value = elapsed;

      // Parallax translation: 1.4 - 1.8x relative to planet frame
      const travel = spaceZ * wisp.parallaxRatio;
      const cycle = Math.sin(travel * 0.35 + wisp.phase);
      const zPos = wisp.baseZ + cycle * 0.55;

      // Ambient drift and pointer parallax with shared damp helper
      const driftX = Math.sin(elapsed * 0.12 + wisp.phase) * 0.4;
      const driftY = Math.cos(elapsed * 0.09 + wisp.phase * 1.3) * 0.3;

      const targetX = wisp.baseX + driftX + pShiftX;
      const targetY = wisp.baseY + driftY + pShiftY;

      mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 5.0, delta);
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 5.0, delta);
      mesh.position.z = zPos;
    });
  });

  // Near-field dust layer removed so it never covers or clouds the 3D logo
  return null;
}
