'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { SceneRoot } from './SceneRoot';
import { Motes } from './Motes';
import { CameraController } from './CameraController';
import { experienceLifecycle } from './ExperienceLifecycle';
import { scrollDirector } from './ScrollDirector';
import { getInterpolatedStage } from './stage';
import { SpaceController } from './space/SpaceController';
import { DeepSpace } from './space/DeepSpace';
import { NearField } from './space/NearField';

// C3: Dynamic Lights placing specular highlight on the limb AWAY from the text zone
function DynamicLights() {
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

  useFrame(() => {
    if (isDebugFront) return;

    const { currentScroll, footerProgress } = scrollDirector.state;
    const isMobile = window.innerWidth < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    // If text zone is on the right (x0 > 0.40), limb away from text is LEFT (-X)
    // If text zone is on the left (x0 < 0.25), limb away from text is RIGHT (+X)
    let targetKeyX = -5.5;
    let targetRimX = 5.5;

    if (stage.textZone[0] < 0.25) {
      targetKeyX = 5.5;
      targetRimX = -5.5;
    } else if (stage.activeChapterIndex === 5) {
      targetKeyX = 0.0;
      targetRimX = 0.0;
    }

    if (spotLightRef.current) {
      spotLightRef.current.position.x = THREE.MathUtils.lerp(
        spotLightRef.current.position.x,
        targetKeyX,
        0.05
      );
    }
    if (rimLightRef.current) {
      rimLightRef.current.position.x = THREE.MathUtils.lerp(
        rimLightRef.current.position.x,
        targetRimX,
        0.05
      );
    }
  });

  if (isDebugFront) {
    return (
      <>
        <ambientLight color="#ffffff" intensity={1.0} />
        <directionalLight color="#ffffff" intensity={1.5} position={[0, 0, 5]} />
      </>
    );
  }

  return (
    <>
      <ambientLight color="#ffffff" intensity={0.25} />

      {/* Front camera fill light for brilliant 3D logo illumination */}
      <directionalLight color="#9afff5" intensity={1.8} position={[0, 0, 7]} />

      {/* C3: Key spot light intensity 10.0 (was 18.0) */}
      <spotLight
        ref={spotLightRef}
        color="#ffffff"
        intensity={10.0}
        position={[-5.5, 4.5, 4.0]}
        angle={Math.PI / 4}
        penumbra={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1.0}
        shadow-camera-far={15}
        shadow-bias={-0.001}
      />

      {/* C3: Cool mint rim defines silhouette away from key light, intensity 7.0 (was 10.0) */}
      <directionalLight
        ref={rimLightRef}
        color="#bff7f0"
        intensity={7.0}
        position={[5.5, -2.5, -4]}
      />

      {/* Faint warm underside kicker */}
      <directionalLight color="#ffe9cc" intensity={0.5} position={[-2, -4, 2]} />
    </>
  );
}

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
      aria-hidden="true"
      role="presentation"
      tabIndex={-1}
      gl={{
        antialias: true,
        preserveDrawingBuffer: true,
        alpha: false,
        powerPreference: 'high-performance',
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2, // C3: Exposure 2.0 -> 1.2
      }}
      dpr={dpr}
      shadows={{ type: THREE.PCFShadowMap }}
      frameloop={tabVisible ? 'always' : 'never'}
      camera={{
        fov: 38,
        near: 0.5, // C5: camera.near = 0.5
        far: 100,
        position: [0, 0, 7],
      }}
      onCreated={({ gl, scene }) => {
        scene.background = new THREE.Color('#000000');
        scene.fog = new THREE.FogExp2('#000000', 0.012);
        gl.setClearColor(0x000000, 1);
        gl.domElement.id = 'webgl';
        gl.domElement.setAttribute('aria-hidden', 'true');
        gl.domElement.setAttribute('role', 'presentation');
        gl.domElement.tabIndex = -1;
        gl.domElement.style.position = 'fixed';
        gl.domElement.style.top = '0';
        gl.domElement.style.left = '0';
        gl.domElement.style.width = '100vw';
        gl.domElement.style.height = '100vh';
        gl.domElement.style.zIndex = '1';

        // Notify state machine that WebGL shaders, context, and scene are initialized
        experienceLifecycle.notifyAssetsReady();
      }}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}
    >
      <DynamicLights />

      {/* Scene Components */}
      <SpaceController />
      <DeepSpace />
      <SceneRoot />
      <Motes />
      <CameraController />
    </Canvas>
  );
}
