'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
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

// Realistic Astrophotography Distant Spiral Galaxy Fragment Shader
// Samples real NASA/Hubble spiral galaxy imagery with smooth edge feathering,
// slow celestial rotation, subtle starlight pulsing, and custom celestial haze tinting
const GALAXY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler2D uGalaxyMap;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uTintCore;
  uniform vec3 uTintArms;

  void main() {
    // Center coordinates [-0.5, 0.5]
    vec2 p = vUv - vec2(0.5);

    // Subtle stately galaxy rotation over time
    float angle = uTime * 0.008;
    float cosA = cos(angle);
    float sinA = sin(angle);
    vec2 rotP = vec2(
      p.x * cosA - p.y * sinA,
      p.x * sinA + p.y * cosA
    );

    // Map back to UV space [0.0, 1.0]
    vec2 texUv = rotP + vec2(0.5);

    // Safe discard outside texture bounds
    if (texUv.x < 0.0 || texUv.x > 1.0 || texUv.y < 0.0 || texUv.y > 1.0) {
      discard;
    }

    vec4 tex = texture(uGalaxyMap, texUv);

    // Smooth circular radial edge falloff mask to ensure zero visible quad boundaries
    float r = length(p);
    float edgeMask = smoothstep(0.49, 0.28, r);

    // Astrophotography glow & haze grading
    // Core intensity extraction
    float lum = dot(tex.rgb, vec3(0.2126, 0.7152, 0.0722));
    
    // Core starlight tint & arm gas coloration
    vec3 tintedColor = mix(tex.rgb, uTintCore, smoothstep(0.4, 0.8, lum) * 0.45);
    tintedColor = mix(tintedColor, uTintArms, (1.0 - smoothstep(0.1, 0.6, lum)) * 0.25);

    // Soft celestial glow pulse
    float pulse = 1.0 + 0.04 * sin(uTime * 0.8);

    // Soft haze alpha: combines natural texture transparency with radial falloff & opacity control
    float alpha = clamp(tex.a * edgeMask * uOpacity * pulse, 0.0, 1.0);

    if (alpha <= 0.002) discard;

    // Luminance guardrail to preserve text contrast
    float finalLum = dot(tintedColor * alpha, vec3(0.2126, 0.7152, 0.0722));
    if (finalLum > 0.065) {
      tintedColor *= (0.065 / finalLum);
    }

    fragColor = vec4(tintedColor * alpha, alpha);
  }
`;

export function DistantGalaxy() {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = useThree((state) => state.size);

  const texture = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const loader = new THREE.TextureLoader();
    const tex = loader.load('/brand/galaxy.webp');
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }, []);

  const material = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GALAXY_VERTEX_SHADER,
      fragmentShader: GALAXY_FRAGMENT_SHADER,
      uniforms: {
        uGalaxyMap: { value: texture },
        uTime: { value: 0 },
        uOpacity: { value: 0.92 },
        uTintCore: { value: new THREE.Vector3(1.0, 0.95, 0.86) }, // Warm luminous galactic core
        uTintArms: { value: new THREE.Vector3(0.25, 0.85, 0.80) }, // Signature brand mint-cyan arm dust
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, [texture]);

  useEffect(() => {
    return () => {
      texture?.dispose();
      material?.dispose();
    };
  }, [texture, material]);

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
      {/* 54x50 unit celestial disc plane */}
      <planeGeometry args={[54, 50]} />
    </mesh>
  );
}
