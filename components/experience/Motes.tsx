'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { scrollDirector } from './ScrollDirector';
import { getInterpolatedStage } from './stage';

function createMoteTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.85)');
  grad.addColorStop(0.60, 'rgba(255, 255, 255, 0.3)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 16);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function pseudoRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Motes() {
  const pointsRef = useRef<THREE.Points>(null);
  const uniformsRef = useRef({
    uTextZone: { value: new THREE.Vector2(0.52, 0.94) },
    uResolution: { value: new THREE.Vector2(1920, 1080) },
  });

  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 220 : 450;

  // Initialize particle positions, colors, and velocities with pure deterministic pseudoRand
  const { geometry, particleData } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const data: {
      speedX: number;
      speedY: number;
      speedZ: number;
      swaySpeed: number;
      swayRadius: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r1 = pseudoRand(i * 6 + 1);
      const r2 = pseudoRand(i * 6 + 2);
      const r3 = pseudoRand(i * 6 + 3);
      const r4 = pseudoRand(i * 6 + 4);
      const r5 = pseudoRand(i * 6 + 5);
      const r6 = pseudoRand(i * 6 + 6);

      positions[i3] = (r1 - 0.5) * 6.5;
      positions[i3 + 1] = (r2 - 0.5) * 5.0 - 0.5;
      positions[i3 + 2] = (r3 - 0.5) * 6.5;

      // Color split: 60% teal-mint, 25% electric blue, 15% amber
      if (r4 < 0.60) {
        colors[i3] = 0.40;
        colors[i3 + 1] = 0.86 + r5 * 0.10;
        colors[i3 + 2] = 0.80 + r6 * 0.10;
      } else if (r4 < 0.85) {
        colors[i3] = 0.18 + r5 * 0.1;
        colors[i3 + 1] = 0.48 + r6 * 0.1;
        colors[i3 + 2] = 1.0;
      } else {
        colors[i3] = 1.0;
        colors[i3 + 1] = 0.70 + r5 * 0.1;
        colors[i3 + 2] = 0.28 + r6 * 0.1;
      }

      data.push({
        speedX: (r1 - 0.5) * 0.4,
        speedY: 0.15 + r2 * 0.3,
        speedZ: (r3 - 0.5) * 0.4,
        swaySpeed: 0.5 + r4 * 1.5,
        swayRadius: 0.05 + r5 * 0.15,
        phase: r6 * Math.PI * 2,
      });
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    return { geometry: geom, particleData: data };
  }, [count]);

  const texture = useMemo(() => createMoteTexture(), []);

  // C5: PointsMaterial with text-zone fade to <= 30% alpha
  const material = useMemo(() => {
    const mat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      map: texture,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTextZone = uniformsRef.current.uTextZone;
      shader.uniforms.uResolution = uniformsRef.current.uResolution;

      shader.fragmentShader = `
        uniform vec2 uTextZone;
        uniform vec2 uResolution;
        ${shader.fragmentShader}
      `;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        #include <dithering_fragment>
        float screenX = gl_FragCoord.x / uResolution.x;
        float inTextZone = smoothstep(uTextZone.x - 0.06, uTextZone.x, screenX) *
                           (1.0 - smoothstep(uTextZone.y, uTextZone.y + 0.06, screenX));
        float textZoneFade = mix(1.0, 0.30, inTextZone);
        gl_FragColor.a *= textZoneFade;
        `
      );
    };

    return mat;
  }, [texture]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      texture?.dispose();
    };
  }, [geometry, material, texture]);

  useFrame((state, delta) => {
    if (!pointsRef.current || isDebugFront) return;
    const t = state.clock.getElapsedTime();
    const { scrollVelocity, currentScroll, footerProgress } = scrollDirector.state;

    const isMobile = window.innerWidth < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);
    uniformsRef.current.uTextZone.value.set(stage.textZone[0], stage.textZone[1]);
    uniformsRef.current.uResolution.value.set(window.innerWidth, window.innerHeight);

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    const speedMultiplier = 1 + scrollVelocity * 9;
    const turbulence = scrollVelocity * 0.8;

    for (let i = 0; i < count; i++) {
      const p = particleData[i];
      const i3 = i * 3;

      let x = array[i3];
      let y = array[i3 + 1];
      let z = array[i3 + 2];

      // Base translation
      x += p.speedX * delta * speedMultiplier;
      y += p.speedY * delta * speedMultiplier;
      z += p.speedZ * delta * speedMultiplier;

      // Sway motion
      const sway = p.swayRadius * (1 + turbulence * 4);
      x += Math.sin(t * p.swaySpeed + p.phase) * sway * delta;
      z += Math.cos(t * p.swaySpeed + p.phase) * sway * delta;

      // Wrap around bounds
      if (y > 3.0 || Math.abs(x) > 3.5 || Math.abs(z) > 3.5) {
        y = -2.5;
        x = (Math.random() - 0.5) * 3.0;
        z = (Math.random() - 0.5) * 3.0;
      }

      array[i3] = x;
      array[i3 + 1] = y;
      array[i3 + 2] = z;
    }

    posAttr.needsUpdate = true;
  });

  if (isDebugFront) return null;

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
