'use client';

import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { View, PerspectiveCamera, Edges } from '@react-three/drei';
import { MOTION } from '@/lib/motion';
import { productScrollRef } from './productScrollStore';

function DustLayer() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution in [-6, 6] x [-3.5, 3.5] x [-4.5, -1.2]
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 19532.1234;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      arr[i * 3] = (r1 - 0.5) * 12;
      arr[i * 3 + 1] = (r2 - 0.5) * 7;
      arr[i * 3 + 2] = -1.4 - r3 * 3.2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = productScrollRef.pageProgress;
    pointsRef.current.rotation.y = Math.sin(t * 0.08) * 0.04 + scrollP * 0.12;
    pointsRef.current.position.y = Math.cos(t * 0.12) * 0.08 + (scrollP - 0.5) * 0.7;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#65DCD0"
        size={0.035}
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function LitSlabs({ productId }: { productId: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const loadStartRef = useRef<number | null>(null);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    if (loadStartRef.current === null) {
      loadStartRef.current = state.clock.elapsedTime;
    }

    // Orchestrated load sequence < 1.6s (1.1s grand duration from lib/motion.ts)
    const elapsed = state.clock.elapsedTime - loadStartRef.current;
    const duration = MOTION.durations.grand;
    const rawT = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - rawT, 3);

    // Max 4 degrees (0.0698 rad) pointer tilt on desktop
    const maxTilt = (4 * Math.PI) / 180;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
    const targetRotY = isDesktop ? pointerRef.current.x * maxTilt : 0;
    const targetRotX = isDesktop ? -pointerRef.current.y * maxTilt * 0.75 : 0;

    // Initial rotation settles from -0.22 rad into pointer-responsive resting pose
    const introRotY = (1 - eased) * -0.22;
    const introRotX = (1 - eased) * 0.14;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      introRotY + targetRotY,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      introRotX + targetRotX,
      0.08
    );

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(0.6, 2.4, eased);
    }
  });

  const isSapBlox = productId === 'sapblox';

  return (
    <>
      <ambientLight intensity={0.42} color="#DCE8F0" />
      {/* Consistent upper-left key light */}
      <directionalLight
        ref={keyLightRef}
        position={[-4.5, 5.5, 6]}
        intensity={2.4}
        color="#F4F7FA"
      />
      <directionalLight
        position={[4, -2, 3]}
        intensity={0.45}
        color="#22A9A2"
      />

      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Top Slab: SAP Source System */}
        <mesh position={[0, 1.05, -0.15]}>
          <boxGeometry args={[3.4, 0.68, 0.1]} />
          <meshStandardMaterial
            color="#102432"
            emissive="#081426"
            emissiveIntensity={0.5}
            metalness={0.2}
            roughness={0.38}
          />
          <Edges
            scale={1}
            threshold={15}
            color={isSapBlox ? '#8797AA' : '#8797AA'}
          />
        </mesh>

        {/* Middle Slab: Core Product BTP Layer (Teal-accented edge) */}
        <mesh position={[0, 0, 0.12]}>
          <boxGeometry args={[3.75, 0.82, 0.12]} />
          <meshStandardMaterial
            color="#142D38"
            emissive="#0A2A22"
            emissiveIntensity={0.45}
            metalness={0.22}
            roughness={0.3}
          />
          <Edges scale={1} threshold={15} color="#22A9A2" />
        </mesh>

        {/* Bottom Slab: Target Ledger or Channel */}
        <mesh position={[0, -1.05, -0.15]}>
          <boxGeometry args={[3.4, 0.68, 0.1]} />
          <meshStandardMaterial
            color="#0B1928"
            emissive="#081426"
            emissiveIntensity={0.45}
            metalness={0.2}
            roughness={0.4}
          />
          <Edges scale={1} threshold={15} color="#65DCD0" />
        </mesh>
      </group>
    </>
  );
}

export default function ProductStage3D({ productId }: { productId: string }) {
  return (
    <View className="absolute inset-0 w-full h-full pointer-events-none">
      <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={38} />
      <DustLayer />
      <LitSlabs productId={productId} />
    </View>
  );
}
