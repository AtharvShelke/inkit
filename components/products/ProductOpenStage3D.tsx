'use client';

import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { View, PerspectiveCamera, Edges } from '@react-three/drei';
import { productScrollRef } from './productScrollStore';

function StageDust() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 19.31) * 43758.5453;
      const s2 = Math.sin(i * 41.73) * 24634.6345;
      const s3 = Math.sin(i * 73.19) * 19532.1234;
      arr[i * 3] = (s1 - Math.floor(s1) - 0.5) * 11;
      arr[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 6;
      arr[i * 3 + 2] = -1.6 - (s3 - Math.floor(s3)) * 2.8;
    }
    return arr;
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const p = productScrollRef.pageProgress;
    pointsRef.current.position.y = (p - 0.5) * 0.9;
    pointsRef.current.rotation.y = p * 0.14;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#65DCD0"
        size={0.032}
        transparent
        opacity={0.22}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SeparatedSlabs({
  cameraRef,
}: {
  cameraRef: React.RefObject<THREE.PerspectiveCamera | null>;
}) {
  const slab0Ref = useRef<THREE.Mesh>(null);
  const slab1Ref = useRef<THREE.Mesh>(null);
  const slab2Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const progress = productScrollRef.openItUpProgress;
    const highlighted =
      productScrollRef.hoveredLayerIndex >= 0
        ? productScrollRef.hoveredLayerIndex
        : productScrollRef.activeLayerIndex;

    // Reverse-exact layer separation driven by scroll progress (0 -> 1)
    const spreadY = 0.72 + progress * 0.78;
    const spreadZ = progress * 0.42;

    if (slab0Ref.current) {
      slab0Ref.current.position.y = spreadY;
      slab0Ref.current.position.z = highlighted === 0 ? 0.28 + spreadZ * 0.25 : -spreadZ * 0.5;
    }
    if (slab1Ref.current) {
      slab1Ref.current.position.y = 0;
      slab1Ref.current.position.z = highlighted === 1 ? 0.34 : 0.05;
    }
    if (slab2Ref.current) {
      slab2Ref.current.position.y = -spreadY;
      slab2Ref.current.position.z = highlighted === 2 ? 0.28 + spreadZ * 0.25 : -spreadZ * 0.5;
    }

    // Camera move driven by openItUpProgress
    if (cameraRef.current) {
      cameraRef.current.position.set(
        -0.35 + progress * 0.7,
        0.25 - progress * 0.4,
        5.6 - progress * 0.45
      );
      cameraRef.current.lookAt(0, 0, 0);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = -0.18 + progress * 0.36;
      groupRef.current.rotation.x = 0.12 - progress * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#DCE8F0" />
      <directionalLight position={[-4.5, 5.5, 6]} intensity={2.4} color="#F4F7FA" />
      <directionalLight position={[4, -2, 3]} intensity={0.45} color="#22A9A2" />

      <group ref={groupRef}>
        <mesh ref={slab0Ref} position={[0, 0.72, 0]}>
          <boxGeometry args={[3.9, 0.68, 0.1]} />
          <meshStandardMaterial
            color="#102432"
            emissive="#081426"
            emissiveIntensity={0.5}
            metalness={0.2}
            roughness={0.36}
          />
          <Edges scale={1} threshold={15} color="#22A9A2" />
        </mesh>

        <mesh ref={slab1Ref} position={[0, 0, 0.05]}>
          <boxGeometry args={[3.9, 0.68, 0.1]} />
          <meshStandardMaterial
            color="#142D38"
            emissive="#0A2A22"
            emissiveIntensity={0.45}
            metalness={0.22}
            roughness={0.3}
          />
          <Edges scale={1} threshold={15} color="#65DCD0" />
        </mesh>

        <mesh ref={slab2Ref} position={[0, -0.72, 0]}>
          <boxGeometry args={[3.9, 0.68, 0.1]} />
          <meshStandardMaterial
            color="#0B1928"
            emissive="#081426"
            emissiveIntensity={0.45}
            metalness={0.2}
            roughness={0.4}
          />
          <Edges scale={1} threshold={15} color="#8797AA" />
        </mesh>
      </group>
    </>
  );
}

export default function ProductOpenStage3D() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  return (
    <View className="absolute inset-0 w-full h-full pointer-events-none">
      <PerspectiveCamera ref={cameraRef} makeDefault position={[-0.35, 0.25, 5.6]} fov={38} />
      <StageDust />
      <SeparatedSlabs cameraRef={cameraRef} />
    </View>
  );
}
