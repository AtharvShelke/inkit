'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { scrollDirector } from './ScrollDirector';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec2 vUv;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uScroll;

float hash(float n) { return fract(sin(n) * 43758.5453123); }

float noise(in vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n = p.x + p.y * 57.0 + 113.0 * p.z;
  return mix(
    mix(mix(hash(n + 0.0), hash(n + 1.0), f.x), mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
    mix(mix(hash(n + 113.0), hash(n + 114.0), f.x), mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y),
    f.z
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
  float aspect = uResolution.x / uResolution.y;
  float time = uTime * 0.08; // extremely slow, calm breathing
  float scroll = uScroll;

  float angle1 = 0.6, angle2 = -0.7, angle3 = 1.2;
  float freq1 = 2.4, freq2 = 3.2, freq3 = 4.0;

  vec2 warpedUv = uv;
  float scrollDeform = scroll * 5.0;
  warpedUv.x += sin(uv.y * 2.5 + time * 0.2 + scrollDeform) * 0.35;
  warpedUv.y += cos(uv.x * 2.5 - time * 0.15 - scrollDeform * 0.8) * 0.35;
  warpedUv.x += sin(uv.y * 1.2 - time * 0.1 - scrollDeform * 1.5) * 0.25;
  warpedUv.y += cos(uv.x * 1.2 + time * 0.18 + scrollDeform * 1.2) * 0.25;

  vec2 scrollDrift = vec2(scroll * 0.04, -scroll * 0.02);
  vec2 mouseShift = vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);
  warpedUv += scrollDrift + mouseShift;

  vec2 dir1 = vec2(cos(angle1), sin(angle1));
  vec2 dir2 = vec2(cos(angle2), sin(angle2));
  vec2 dir3 = vec2(cos(angle3), sin(angle3));
  float w1 = sin(dot(warpedUv, dir1) * freq1 + time * 1.0);
  float w2 = cos(dot(warpedUv, dir2) * freq2 - time * 1.4 + w1 * 0.4);
  float w3 = sin(dot(warpedUv, dir3) * freq3 + time * 1.8 + w2 * 0.5);
  float waveField = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;

  float wideSheen = pow(max(0.0, 1.0 - abs(waveField - 0.1)), 2.5);
  float crispSpecular = pow(max(0.0, 1.0 - abs(waveField - 0.15)), 8.0);
  float crest = wideSheen * 0.5 + crispSpecular * 0.9;

  // TOP (scroll 0): Ink teal
  vec3 c0_shadow = vec3(0.0006, 0.0014, 0.0018);
  vec3 c0_wave1  = vec3(0.010, 0.055, 0.062);
  vec3 c0_wave2  = vec3(0.006, 0.032, 0.040);
  vec3 c0_crest  = vec3(0.12, 0.55, 0.53); // ≈ #22A9A2 scaled

  // BOTTOM (scroll 1): deep indigo-navy
  vec3 c1_shadow = vec3(0.0005, 0.0007, 0.0016);
  vec3 c1_wave1  = vec3(0.014, 0.022, 0.062);
  vec3 c1_wave2  = vec3(0.008, 0.013, 0.040);
  vec3 c1_crest  = vec3(0.20, 0.30, 0.62);

  float t = smoothstep(0.0, 1.0, scroll);
  vec3 colShadow = mix(c0_shadow, c1_shadow, t);
  vec3 colWave1  = mix(c0_wave1, c1_wave1, t);
  vec3 colWave2  = mix(c0_wave2, c1_wave2, t);
  vec3 colCrest  = mix(c0_crest, c1_crest, t);

  vec3 color = colShadow;
  color = mix(color, colWave2, smoothstep(-0.6, 0.2, waveField));
  color = mix(color, colWave1, smoothstep(0.0, 0.8, waveField));
  color += colCrest * crest * 1.4;

  float vignette = 1.0 - dot(uv, uv) * 0.12;
  color *= vignette;
  gl_FragColor = vec4(color, 1.0);
}
`;

export function WaveBackdrop() {
  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');
  const meshRef = useRef<THREE.Mesh>(null);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: new THREE.Uniform(new THREE.Vector2(1920, 1080)),
        uMouse: new THREE.Uniform(new THREE.Vector2(0, 0)),
        uScroll: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
  }, []);

  // Attach to camera so plane stays fixed at camera-local z = -8
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    camera.add(mesh);
    return () => {
      camera.remove(mesh);
      material.dispose();
    };
  }, [camera, material]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    if (!mat || !mat.uniforms) return;

    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uMouse.value.set(scrollDirector.state.mouseX, -scrollDirector.state.mouseY);
    mat.uniforms.uScroll.value = scrollDirector.state.currentScroll;
    mat.uniforms.uResolution.value.set(size.width, size.height);
  });

  if (isDebugFront) return null;

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, -8]}
      renderOrder={-10}
      material={material}
    >
      <planeGeometry args={[30, 30]} />
    </mesh>
  );
}
