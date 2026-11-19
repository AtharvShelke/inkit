'use client';

import React, { useState, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { WaveBackdrop } from './WaveBackdrop';
import { Planet } from './Planet';
import { Satellites } from './Satellites';
import { Motes } from './Motes';
import { CameraController } from './CameraController';

export function ExperienceCanvas() {
  const [dpr, setDpr] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    const maxDpr = window.innerWidth < 1024 ? 1.25 : 1.5;
    return Math.min(window.devicePixelRatio || 1, maxDpr);
  });

  const [tabVisible, setTabVisible] = useState(true);

  // Update DPR on window resize
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateDpr = () => {
      const maxDpr = window.innerWidth < 1024 ? 1.25 : 1.5;
      setDpr(Math.min(window.devicePixelRatio || 1, maxDpr));
    };

    const handleVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };

    window.addEventListener('resize', updateDpr, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', updateDpr);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <Canvas
      id="webgl-container"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 2.0,
      }}
      dpr={dpr}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      frameloop={tabVisible ? 'always' : 'never'}
      camera={{
        fov: 50,
        near: 0.1,
        far: 100,
        position: [0, 0.2, 3.0],
      }}
      onCreated={({ gl, scene }) => {
        scene.background = new THREE.Color('#000000');
        scene.fog = new THREE.FogExp2('#000000', 0.012);
        gl.setClearColor(0x000000, 1);
        gl.domElement.id = 'webgl';
        gl.domElement.style.position = 'fixed';
        gl.domElement.style.top = '0';
        gl.domElement.style.left = '0';
        gl.domElement.style.width = '100vw';
        gl.domElement.style.height = '100vh';
        gl.domElement.style.zIndex = '1';
      }}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}
    >
      {/* Lights per §7.5 */}
      <ambientLight color="#ffffff" intensity={0.10} />

      <spotLight
        color="#ffffff"
        intensity={18.0}
        position={[4, 6, 3]}
        angle={Math.PI / 4}
        penumbra={0.9}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1.0}
        shadow-camera-far={15}
        shadow-bias={-0.001}
      />

      {/* Cool mint rim defines the silhouette */}
      <directionalLight color="#bff7f0" intensity={10.0} position={[-5, 3, -4]} />

      {/* Faint warm kicker from below */}
      <directionalLight color="#ffe9cc" intensity={0.8} position={[-2, -4, 2]} />

      {/* Counter-rim amber reflection from upper-right-back */}
      <directionalLight color="#FFB547" intensity={2.0} position={[5, 4, -5]} />

      {/* Scene Components */}
      <WaveBackdrop />
      <Planet />
      <Satellites />
      <Motes />
      <CameraController />
    </Canvas>
  );
}
