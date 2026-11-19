'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame } from '@react-three/fiber';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { scrollDirector } from './ScrollDirector';

// Procedural subtle lat/long hairline texture for the back hemisphere
function createLatLongTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#07161d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(34, 169, 162, 0.08)';
  ctx.lineWidth = 1;

  // Latitudes (horizontal lines)
  const latCount = 18;
  for (let i = 1; i < latCount; i++) {
    const y = (i / latCount) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Longitudes (vertical lines)
  const lonCount = 36;
  for (let i = 0; i < lonCount; i++) {
    const x = (i / lonCount) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Generate the 16 extruded ridges spherically wrapped onto the front hemisphere
function createFingerprintReliefGeometry(radius: number): THREE.BufferGeometry | null {
  if (typeof window === 'undefined') return null;

  const geometries: THREE.BufferGeometry[] = [];
  const svgLoader = new SVGLoader();

  // Bounding box in SVG coordinate space: center is (23, 21.5)
  const centerSvgX = 23;
  const centerSvgY = 21.5;
  const scale2D = (radius * 0.90) / 21.0; // Fit comfortably within radius on front hemisphere

  FINGERPRINT_RIDGES.forEach((ridge, ridgeIndex) => {
    try {
      const parsed = svgLoader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ridge.d}"/></svg>`);
      const path = parsed.paths[0];
      if (!path) return;

      const shapes = path.toShapes();
      if (shapes.length === 0) return;

      const extrudeGeom = new THREE.ExtrudeGeometry(shapes, {
        depth: 0.36,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.02,
        bevelThickness: 0.02,
        curveSegments: 10,
        steps: 1,
      });

      // Project vertices spherically onto front hemisphere of sphere radius R
      const posAttr = extrudeGeom.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const xSvg = posAttr.getX(i);
        const ySvg = posAttr.getY(i);
        const zExtrude = posAttr.getZ(i);

        // Center and scale in XY plane
        let xNorm = (xSvg - centerSvgX) * scale2D;
        let yNorm = -(ySvg - centerSvgY) * scale2D; // Invert SVG Y

        const r2D = Math.sqrt(xNorm * xNorm + yNorm * yNorm);
        const maxR = radius * 0.94;
        if (r2D > maxR) {
          const factor = maxR / r2D;
          xNorm *= factor;
          yNorm *= factor;
        }

        const clampedR = Math.min(radius * 0.95, Math.sqrt(xNorm * xNorm + yNorm * yNorm));
        const zSphere = Math.sqrt(Math.max(0.01, radius * radius - clampedR * clampedR));

        // Sphere normal at (xNorm, yNorm, zSphere)
        const nx = xNorm / radius;
        const ny = yNorm / radius;
        const nz = zSphere / radius;

        // Protrude along normal by scaled extrusion depth
        const elevation = zExtrude * 0.18;
        const finalX = nx * (radius + elevation);
        const finalY = ny * (radius + elevation);
        const finalZ = nz * (radius + elevation);

        posAttr.setXYZ(i, finalX, finalY, finalZ);
      }

      // Add aRidgeIndex attribute for the 6.0s outward emissive wave
      const ridgeIndices = new Float32Array(count);
      ridgeIndices.fill(ridgeIndex);
      extrudeGeom.setAttribute('aRidgeIndex', new THREE.BufferAttribute(ridgeIndices, 1));

      geometries.push(extrudeGeom);
    } catch {
      // ignore path parse errors if any
    }
  });

  if (geometries.length === 0) return null;

  const merged = BufferGeometryUtils.mergeGeometries(geometries, false);
  merged.computeVertexNormals();
  return merged;
}

export function Planet() {
  const pivotRef = useRef<THREE.Group>(null);
  const innerGroupRef = useRef<THREE.Group>(null);
  const sphereMeshRef = useRef<THREE.Mesh>(null);
  const ridgeMeshRef = useRef<THREE.Mesh>(null);
  const uniformsRef = useRef<{
    uTime: { value: number };
    uPulseAmp: { value: number };
  }>({
    uTime: { value: 0 },
    uPulseAmp: { value: 0.6 },
  });

  const radius = 1.25;

  // 1. Subtle Procedural Lat/Long Texture
  const latLongTexture = useMemo(() => createLatLongTexture(), []);

  // 2. Sphere Body Material (Ceramic-Glass)
  const sphereMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#07161d'),
      roughness: 0.28,
      metalness: 0.10,
      clearcoat: 0.65,
      clearcoatRoughness: 0.15,
      transmission: 0.15,
      map: latLongTexture,
      transparent: true,
      opacity: 0.98,
    });
  }, [latLongTexture]);

  // 3. Merged Fingerprint Relief Geometry
  const ridgeGeometry = useMemo(() => createFingerprintReliefGeometry(radius), [radius]);

  // 4. Ridge Material with GPU Core Pulse Wave
  const ridgeMaterial = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#22A9A2'),
      emissive: new THREE.Color('#12B8AD'),
      roughness: 0.35,
      metalness: 0.2,
      emissiveIntensity: 0.5,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniformsRef.current.uTime;
      shader.uniforms.uPulseAmp = uniformsRef.current.uPulseAmp;

      shader.vertexShader = `
        uniform float uTime;
        attribute float aRidgeIndex;
        varying float vRidgePulse;
        ${shader.vertexShader}
      `;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float ridgePhase = aRidgeIndex * (6.2831853 / 16.0);
        vRidgePulse = 0.5 + 0.5 * sin(uTime * (6.2831853 / 6.0) - ridgePhase);
        `
      );

      shader.fragmentShader = `
        varying float vRidgePulse;
        uniform float uPulseAmp;
        ${shader.fragmentShader}
      `;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        totalEmissiveRadiance += emissive * (vRidgePulse * uPulseAmp);
        `
      );
    };

    return mat;
  }, []);

  // 5. Scale / Centre logic: wrap in Group pivot, max dimension = 2.35, pivot.position.y = -0.4
  useEffect(() => {
    if (!innerGroupRef.current) return;
    const box = new THREE.Box3().setFromObject(innerGroupRef.current);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const scale = 2.35 / maxDim;
      innerGroupRef.current.scale.setScalar(scale);
      const center = new THREE.Vector3();
      box.getCenter(center);
      innerGroupRef.current.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    }
  }, [ridgeGeometry]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      latLongTexture?.dispose();
      sphereMaterial.dispose();
      ridgeGeometry?.dispose();
      ridgeMaterial.dispose();
    };
  }, [latLongTexture, sphereMaterial, ridgeGeometry, ridgeMaterial]);

  // Frame update
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    uniformsRef.current.uTime.value = elapsed;

    const { currentScroll, mouseX, mouseY } = scrollDirector.state;

    // Pulse amplitude modulation based on active chapter
    // Chapter 2: [0.16, 0.27] -> ridge pulse intensifies
    // Chapter 7: [0.94, 1.05] -> core ignites
    let pulseAmp = 0.6;
    if (currentScroll >= 0.16 && currentScroll <= 0.27) {
      pulseAmp = 1.4;
    } else if (currentScroll >= 0.94) {
      pulseAmp = 2.2;
    }
    uniformsRef.current.uPulseAmp.value = pulseAmp;

    // Planet dimming in chapter 3 (capabilities)
    if (sphereMeshRef.current) {
      const isChapter3 = currentScroll >= 0.31 && currentScroll <= 0.58;
      const targetOpacity = isChapter3 ? 0.8 : 1.0;
      const mat = sphereMeshRef.current.material as THREE.MeshPhysicalMaterial;
      if (mat) {
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.05);
      }
    }

    if (pivotRef.current) {
      // Subtle mouse tilt on the planet anchor
      pivotRef.current.rotation.y = mouseX * 0.18;
      pivotRef.current.rotation.x = mouseY * 0.12;
    }

    // Planet axial rotation: spins on its axis as you scroll + continuous idle spin
    if (innerGroupRef.current) {
      const scrollRotation = currentScroll * Math.PI * 3.2;
      const idleRotation = elapsed * 0.06;
      innerGroupRef.current.rotation.y = idleRotation + scrollRotation;
    }
  });

  return (
    <group ref={pivotRef} position={[0, -0.4, 0]}>
      <group ref={innerGroupRef}>
        {/* Sphere Body (Ceramic-Glass) */}
        <mesh
          ref={sphereMeshRef}
          geometry={new THREE.SphereGeometry(radius, 64, 64)}
          material={sphereMaterial}
          castShadow
          receiveShadow
        />

        {/* 16-Ridge Fingerprint Relief Merged Mesh */}
        {ridgeGeometry && (
          <mesh
            ref={ridgeMeshRef}
            geometry={ridgeGeometry}
            material={ridgeMaterial}
            castShadow
            receiveShadow
          />
        )}
      </group>
    </group>
  );
}
