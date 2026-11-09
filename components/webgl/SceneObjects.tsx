'use client';

import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { FluidFieldMaterial } from './shaders/FluidFieldMaterial';
import { webGLState } from './WebGLStore';

// 1. Full-screen fluid flow field background
export function FluidPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<FluidFieldMaterial>(null);
  const { size } = useThree();

  const material = useMemo(() => new FluidFieldMaterial(), []);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    mat.uniforms.uTime.value += delta;
    mat.uniforms.uResolution.value.set(size.width, size.height);
    
    // Smooth mouse lerp
    mat.uniforms.uMouse.value.x += (webGLState.mouse.targetX - mat.uniforms.uMouse.value.x) * 0.08;
    mat.uniforms.uMouse.value.y += (webGLState.mouse.targetY - mat.uniforms.uMouse.value.y) * 0.08;
    mat.uniforms.uVelocity.value.set(webGLState.mouse.vx, webGLState.mouse.vy);
    mat.uniforms.uScrollProgress.value = webGLState.scroll.progress;

    // Map activeSection to numerical index
    let sectionIdx = 0;
    const sec = webGLState.scroll.activeSection;
    if (sec === 'hero') sectionIdx = 0;
    else if (sec === 'about') sectionIdx = 1;
    else if (sec === 'architecture') sectionIdx = 1.5;
    else if (sec === 'services') sectionIdx = 2;
    else if (sec === 'process') sectionIdx = 3;
    else if (sec === 'industries') sectionIdx = 4;
    else if (sec === 'cases') sectionIdx = 5;
    else if (sec === 'consultation' || sec === 'cta') sectionIdx = 6;
    else if (sec === 'footer') sectionIdx = 7;
    else sectionIdx = 1;

    // Smooth section transition
    mat.uniforms.uSection.value += (sectionIdx - mat.uniforms.uSection.value) * 0.05;
    mat.uniforms.uReducedMotion.value = webGLState.reducedMotion ? 1.0 : 0.0;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} ref={materialRef} attach="material" />
    </mesh>
  );
}

// 2. Hero 3D Clean Core Cluster (Interactive Focal Object)
export function HeroEngineCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.LineSegments>(null);
  const ring2Ref = useRef<THREE.LineSegments>(null);
  const ring3Ref = useRef<THREE.LineSegments>(null);

  // Satellite node positions
  const satellites = useMemo(() => {
    return [
      { pos: new THREE.Vector3(1.8, 0.6, 0.4), color: '#00a397', size: 0.12, label: 'BTP Extensibility' },
      { pos: new THREE.Vector3(-1.6, 1.0, -0.5), color: '#1976d2', size: 0.14, label: 'SAP Joule AI' },
      { pos: new THREE.Vector3(1.2, -1.2, 0.8), color: '#41704c', size: 0.11, label: 'ISO 27001 ISMS' },
      { pos: new THREE.Vector3(-1.4, -0.8, 0.6), color: '#d97706', size: 0.13, label: 'Event Mesh' },
      { pos: new THREE.Vector3(0.3, 1.7, -0.7), color: '#00857b', size: 0.10, label: 'Clean Core ERP' },
    ];
  }, []);

  // Geometry for rings
  const ringGeom = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const points: THREE.Vector3[] = [];
    const segments = 64;
    const radius = 2.0;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
    }
    geom.setFromPoints(points);
    return geom;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    // Visibility based on scroll (most prominent in hero & services)
    const sec = webGLState.scroll.activeSection;
    const targetScale = (sec === 'hero' || sec === 'services' || sec === 'architecture' || sec === 'consultation' || sec === 'cta') ? 1.0 : 0.35;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);

    // Mouse tilt & gentle hovering
    const mouseX = webGLState.mouse.x;
    const mouseY = webGLState.mouse.y;
    groupRef.current.rotation.y += delta * 0.25 + (mouseX * 0.8 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += delta * 0.1 + (-mouseY * 0.5 - groupRef.current.rotation.x) * 0.05;
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;

    // Inner core pulse
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.5;
      innerCoreRef.current.rotation.z += delta * 0.3;
      const s = 1.0 + Math.sin(t * 2.5) * 0.05;
      innerCoreRef.current.scale.set(s, s, s);
    }

    // Concentric ring orbits
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = 0.5 + Math.sin(t * 0.5) * 0.2;
      ring1Ref.current.rotation.y += delta * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -0.4 + Math.cos(t * 0.4) * 0.2;
      ring2Ref.current.rotation.y -= delta * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -0.7;
      ring3Ref.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[2.2, 0.1, -1.5]}>
      {/* Central Solid Clean Core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.75, 2]} />
        <meshPhysicalMaterial
          color="#00a397"
          roughness={0.15}
          metalness={0.2}
          transmission={0.65}
          ior={1.45}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Wireframe Architectural Lattice Shell */}
      <mesh>
        <octahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#00857b" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Concentric Orbital Rings */}
      <primitive object={new THREE.Line(ringGeom, new THREE.LineBasicMaterial({ color: '#00a397', transparent: true, opacity: 0.35 }))} ref={ring1Ref} />
      <primitive object={new THREE.Line(ringGeom, new THREE.LineBasicMaterial({ color: '#1976d2', transparent: true, opacity: 0.25 }))} ref={ring2Ref} scale={1.25} />
      <primitive object={new THREE.Line(ringGeom, new THREE.LineBasicMaterial({ color: '#d97706', transparent: true, opacity: 0.2 }))} ref={ring3Ref} scale={1.55} />

      {/* Satellite Subsystems */}
      {satellites.map((sat, i) => (
        <group key={i} position={sat.pos}>
          <mesh>
            <sphereGeometry args={[sat.size, 16, 16]} />
            <meshStandardMaterial
              color={sat.color}
              emissive={sat.color}
              emissiveIntensity={0.6}
              roughness={0.2}
            />
          </mesh>
          {/* Subtle glow halo */}
          <mesh>
            <sphereGeometry args={[sat.size * 1.5, 12, 12]} />
            <meshBasicMaterial color={sat.color} transparent opacity={0.15} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 3. Persistent 3D World Scene
export function PersistentWorldScene() {
  const sceneRootRef = useRef<THREE.Group>(null);

  useFrame(() => {
    // Scroll-driven group parallax
    if (sceneRootRef.current) {
      const scrollY = webGLState.scroll.scrollY;
      sceneRootRef.current.position.y = scrollY * 0.0006;
    }
  });

  return (
    <group ref={sceneRootRef}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 7]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-5, -5, -2]} intensity={0.4} color="#00a397" />
      
      {/* Responsive fluid shader plane */}
      <FluidPlane />

      {/* Hero & Ecosystem Focal 3D Cluster */}
      <HeroEngineCluster />
    </group>
  );
}
