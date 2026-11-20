'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame } from '@react-three/fiber';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { scrollDirector } from './ScrollDirector';

// C2: Planet body texture with #0a2a2d -> #050b17 vertical gradient,
// 14% alpha lat/long lines, subtle procedural noise, and back-hemisphere city lights
function createPlanetTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // 1. Vertical gradient #0a2a2d -> #050b17
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#0a2a2d');
  grad.addColorStop(0.5, '#07161d');
  grad.addColorStop(1, '#050b17');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Subtle procedural noise
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  const len = data.length;
  for (let i = 0; i < len; i += 4) {
    const n = (Math.random() - 0.5) * 6;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  // 3. Visible lat/long hairlines at 14% alpha
  ctx.strokeStyle = 'rgba(34, 169, 162, 0.14)';
  ctx.lineWidth = 1;

  // Latitudes (horizontal lines, 18 intervals)
  const latCount = 18;
  for (let i = 1; i < latCount; i++) {
    const y = (i / latCount) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Longitudes (vertical lines, 36 intervals)
  const lonCount = 36;
  for (let i = 0; i < lonCount; i++) {
    const x = (i / lonCount) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // 4. Back hemisphere city lights (u in [0.55, 0.95], teal/amber, 1-2px)
  const backMinX = canvas.width * 0.55;
  const backMaxX = canvas.width * 0.95;
  const cityDotsCount = 260;
  for (let i = 0; i < cityDotsCount; i++) {
    // Deterministic pseudo-random distribution
    const r1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const rand1 = r1 - Math.floor(r1);
    const r2 = Math.sin(i * 39.346 + 11.135) * 23421.631;
    const rand2 = r2 - Math.floor(r2);
    const r3 = Math.sin(i * 71.173 + 83.21) * 31415.926;
    const rand3 = r3 - Math.floor(r3);

    const x = backMinX + rand1 * (backMaxX - backMinX);
    const y = canvas.height * 0.18 + rand2 * (canvas.height * 0.64);
    const radius = 1.0 + rand3 * 1.0;

    const isTeal = rand1 < 0.72;
    const dotColor = isTeal ? 'rgba(34, 169, 162, 0.75)' : 'rgba(255, 181, 71, 0.75)';

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = dotColor;
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// C1: Generate the 16 extruded ridges mapped onto ~110° front hemisphere
// with depth 0.07, bevel 0.012, curveSegments 24, degenerate triangles removed
function createFingerprintReliefGeometry(radius: number): THREE.BufferGeometry | null {
  if (typeof window === 'undefined') return null;

  const geometries: THREE.BufferGeometry[] = [];
  const svgLoader = new SVGLoader();

  // Bounding box in SVG coordinate space: center is (23, 21.5), max radius ~31.0
  const centerSvgX = 23.0;
  const centerSvgY = 21.5;
  const rMaxSvg = 31.0;

  // Angular radius: 55° (total 110° front hemisphere cone)
  const thetaMax = (55.0 * Math.PI) / 180.0;
  const discRadius = radius * Math.sin(thetaMax);
  const scale = discRadius / rMaxSvg;

  FINGERPRINT_RIDGES.forEach((ridge, ridgeIndex) => {
    try {
      const parsed = svgLoader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ridge.d}"/></svg>`);
      const path = parsed.paths[0];
      if (!path) return;

      const shapes = path.toShapes();
      if (shapes.length === 0) return;

      const extrudeGeom = new THREE.ExtrudeGeometry(shapes, {
        depth: 0.07,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.012,
        bevelThickness: 0.012,
        curveSegments: 24,
        steps: 1,
      });

      // Project vertices onto front hemisphere
      const posAttr = extrudeGeom.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const xSvg = posAttr.getX(i);
        const ySvg = posAttr.getY(i);
        const zExtrude = posAttr.getZ(i);

        const dx = (xSvg - centerSvgX) * scale;
        const dy = -(ySvg - centerSvgY) * scale; // Invert SVG Y
        const rSq = dx * dx + dy * dy;

        const clampedRSq = Math.min(rSq, radius * radius * 0.9999);
        const dz = Math.sqrt(radius * radius - clampedRSq);

        // h is extrusion height along surface normal
        const nx = dx / radius;
        const ny = dy / radius;
        const nz = dz / radius;

        const h = zExtrude;
        const finalX = dx + nx * h;
        const finalY = dy + ny * h;
        const finalZ = dz + nz * h;

        posAttr.setXYZ(i, finalX, finalY, finalZ);
      }

      // Filter degenerate triangles (area < 1e-9) to eliminate hairline diagonal artefacts
      const vA = new THREE.Vector3();
      const vB = new THREE.Vector3();
      const vC = new THREE.Vector3();
      const e1 = new THREE.Vector3();
      const e2 = new THREE.Vector3();
      const cross = new THREE.Vector3();

      const keptPos: number[] = [];
      const keptRidgeIdx: number[] = [];

      for (let i = 0; i < count; i += 3) {
        vA.fromBufferAttribute(posAttr, i);
        vB.fromBufferAttribute(posAttr, i + 1);
        vC.fromBufferAttribute(posAttr, i + 2);

        e1.subVectors(vB, vA);
        e2.subVectors(vC, vA);
        cross.crossVectors(e1, e2);
        const area = 0.5 * cross.length();

        if (area >= 1e-9) {
          keptPos.push(
            vA.x, vA.y, vA.z,
            vB.x, vB.y, vB.z,
            vC.x, vC.y, vC.z
          );
          keptRidgeIdx.push(ridgeIndex, ridgeIndex, ridgeIndex);
        }
      }

      if (keptPos.length > 0) {
        const cleanGeom = new THREE.BufferGeometry();
        cleanGeom.setAttribute('position', new THREE.Float32BufferAttribute(keptPos, 3));
        cleanGeom.setAttribute('aRidgeIndex', new THREE.Float32BufferAttribute(keptRidgeIdx, 1));
        geometries.push(cleanGeom);
      }
    } catch {
      // ignore path parse errors if any
    }
  });

  if (geometries.length === 0) return null;

  const merged = BufferGeometryUtils.mergeGeometries(geometries, false);
  merged.computeVertexNormals();
  return merged;
}

const _tmpWorldPos = new THREE.Vector3();
const _tmpEdgePos = new THREE.Vector3();
const _tmpOffset = new THREE.Vector3(1.15, 0, 0);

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

  // E6: Planet Drag, Hover & Ripple State
  const dragRef = useRef<{
    isDragging: boolean;
    dragYaw: number;
    dragPitch: number;
    velYaw: number;
    velPitch: number;
    lastX: number;
    lastY: number;
    lastReleaseTime: number;
    hasMoved: boolean;
    isHovered: boolean;
    idleTimer: number;
    attractTriggered: boolean;
  }>({
    isDragging: false,
    dragYaw: 0,
    dragPitch: 0,
    velYaw: 0,
    velPitch: 0,
    lastX: 0,
    lastY: 0,
    lastReleaseTime: 0,
    hasMoved: false,
    isHovered: false,
    idleTimer: 0,
    attractTriggered: false,
  });

  const radius = 1.25;

  // Memoized geometries to prevent per-render garbage collection spikes
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(radius, 64, 64), [radius]);
  const atmosphereGeometry = useMemo(() => new THREE.SphereGeometry(radius * 1.018, 64, 64), [radius]);

  // Check if debug planetfront orthographic mode is active
  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

  // 1. Procedural Planet Body Texture with lat/long hairlines and city lights
  const planetTexture = useMemo(() => createPlanetTexture(), []);

  // 2. Sphere Body Material (Ceramic-Glass with natural key terminator)
  const sphereMaterial = useMemo(() => {
    if (isDebugFront) {
      return new THREE.MeshBasicMaterial({ color: 0x000000 });
    }
    return new THREE.MeshPhysicalMaterial({
      map: planetTexture,
      roughness: 0.45,
      metalness: 0.15,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2,
    });
  }, [planetTexture, isDebugFront]);

  // 3. Merged Fingerprint Relief Geometry (hugging front 110° hemisphere)
  const ridgeGeometry = useMemo(() => createFingerprintReliefGeometry(radius), [radius]);

  // 4. Ridge Material with GPU Core Pulse Wave (Physical clearcoat, capped luminance)
  const ridgeMaterial = useMemo(() => {
    if (isDebugFront) {
      return new THREE.MeshBasicMaterial({ color: 0x22A9A2 });
    }

    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#22A9A2'),
      emissive: new THREE.Color('#12B8AD'),
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.25,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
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
        totalEmissiveRadiance += emissive * (vRidgePulse * uPulseAmp * 0.35);
        `
      );
    };

    return mat;
  }, [isDebugFront]);

  // 5. C2: Fresnel Atmosphere Shell (additive #22A9A2, rim 0.35 at grazing, falloff power 3)
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float rim = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);
          vec3 atmosphereColor = vec3(0.1333, 0.6627, 0.6353); // #22A9A2
          gl_FragColor = vec4(atmosphereColor, rim * 0.35);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    });
  }, []);

  // Signal planet readiness, handle intro ignition & global drag release (§E6)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (ridgeGeometry) {
      (window as unknown as { __planetReady?: boolean }).__planetReady = true;
    }

    const handleIgnite = () => {
      if (ridgeMaterial instanceof THREE.MeshPhysicalMaterial) {
        ridgeMaterial.emissiveIntensity = 1.0;
        uniformsRef.current.uPulseAmp.value = 2.0;

        const startTime = performance.now();
        const duration = 600;
        const decay = () => {
          const now = performance.now();
          const p = Math.min(1.0, (now - startTime) / duration);
          ridgeMaterial.emissiveIntensity = 1.0 - p * (1.0 - 0.35);
          if (p < 1.0) {
            requestAnimationFrame(decay);
          }
        };
        requestAnimationFrame(decay);
      }
    };

    const handleGlobalPointerDown = (e: PointerEvent) => {
      const imprintWin = window as unknown as {
        __imprint?: { planetScreenCircle?: () => { cx: number; cy: number; r: number } };
      };
      const circle = imprintWin.__imprint?.planetScreenCircle?.();
      if (circle) {
        const dist = Math.hypot(e.clientX - circle.cx, e.clientY - circle.cy);
        if (dist <= circle.r) {
          const drag = dragRef.current;
          drag.isDragging = true;
          drag.hasMoved = false;
          drag.lastX = e.clientX;
          drag.lastY = e.clientY;
          drag.velYaw = 0;
          drag.velPitch = 0;
          drag.idleTimer = 0;
        }
      }
    };

    const handleGlobalPointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.isDragging) return;

      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      if (Math.hypot(dx, dy) > 2) {
        drag.hasMoved = true;
      }

      drag.velYaw = dx * 0.005;
      drag.velPitch = dy * 0.005;
      drag.dragYaw += drag.velYaw;
      drag.dragPitch = Math.max(-0.6, Math.min(0.6, drag.dragPitch + drag.velPitch));

      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.idleTimer = 0;
    };

    const handleGlobalPointerUp = () => {
      const drag = dragRef.current;
      if (!drag.isDragging) return;

      drag.isDragging = false;
      drag.lastReleaseTime = performance.now();

      // Click with no drag -> radial ridge ripple wave (§E6)
      if (!drag.hasMoved) {
        if (ridgeMaterial instanceof THREE.MeshPhysicalMaterial) {
          ridgeMaterial.emissiveIntensity = 0.9;
          uniformsRef.current.uPulseAmp.value = 2.4;
          const startTime = performance.now();
          const decay = () => {
            const now = performance.now();
            const p = Math.min(1.0, (now - startTime) / 800);
            ridgeMaterial.emissiveIntensity = 0.9 - p * (0.9 - 0.35);
            if (p < 1.0) {
              requestAnimationFrame(decay);
            }
          };
          requestAnimationFrame(decay);
        }
      }
    };

    // Touch support: drag only starts when touch begins inside planet's projected circle (§E6)
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const imprintWin = window as unknown as {
        __imprint?: { planetScreenCircle?: () => { cx: number; cy: number; r: number } };
      };
      const circle = imprintWin.__imprint?.planetScreenCircle?.();
      if (circle) {
        const dist = Math.hypot(touch.clientX - circle.cx, touch.clientY - circle.cy);
        if (dist <= circle.r) {
          const drag = dragRef.current;
          drag.isDragging = true;
          drag.hasMoved = false;
          drag.lastX = touch.clientX;
          drag.lastY = touch.clientY;
          drag.velYaw = 0;
          drag.velPitch = 0;
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const drag = dragRef.current;
      if (!drag.isDragging || e.touches.length === 0) return;
      const touch = e.touches[0];
      const dx = touch.clientX - drag.lastX;
      const dy = touch.clientY - drag.lastY;
      if (Math.hypot(dx, dy) > 2) {
        drag.hasMoved = true;
      }
      drag.velYaw = dx * 0.005;
      drag.velPitch = dy * 0.005;
      drag.dragYaw += drag.velYaw;
      drag.dragPitch = Math.max(-0.6, Math.min(0.6, drag.dragPitch + drag.velPitch));
      drag.lastX = touch.clientX;
      drag.lastY = touch.clientY;
      drag.idleTimer = 0;
    };

    const handleTouchEnd = () => {
      handleGlobalPointerUp();
    };

    window.addEventListener('inkit-planet-ignite', handleIgnite);
    window.addEventListener('pointerdown', handleGlobalPointerDown);
    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('inkit-planet-ignite', handleIgnite);
      window.removeEventListener('pointerdown', handleGlobalPointerDown);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [ridgeGeometry, ridgeMaterial]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      planetTexture?.dispose();
      sphereMaterial.dispose();
      sphereGeometry.dispose();
      atmosphereGeometry.dispose();
      ridgeGeometry?.dispose();
      ridgeMaterial.dispose();
      atmosphereMaterial.dispose();
    };
  }, [planetTexture, sphereMaterial, sphereGeometry, atmosphereGeometry, ridgeGeometry, ridgeMaterial, atmosphereMaterial]);

  // Frame update
  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    uniformsRef.current.uTime.value = elapsed;

    const { currentScroll } = scrollDirector.state;

    // Pulse amplitude modulation based on active chapter
    let pulseAmp = 0.6;
    if (currentScroll >= 0.14 && currentScroll < 0.28) {
      pulseAmp = 1.0;
    } else if (currentScroll >= 0.92) {
      pulseAmp = 1.6;
    }
    uniformsRef.current.uPulseAmp.value = pulseAmp;

    const clampedDelta = Math.max(0.001, Math.min(0.05, delta));

    // Drag rotation & spring-back (§E6) with frame-rate independent damping
    const drag = dragRef.current;
    if (!drag.isDragging) {
      drag.velYaw *= 0.92;
      drag.velPitch *= 0.92;
      drag.dragYaw += drag.velYaw;
      drag.dragPitch += drag.velPitch;

      // Spring back to chapter preset 1.2s after release (§E6)
      const timeSinceRelease = performance.now() - drag.lastReleaseTime;
      if (timeSinceRelease > 1200 && drag.lastReleaseTime > 0) {
        const springDamp = 1 - Math.exp(-8 * clampedDelta);
        drag.dragYaw = THREE.MathUtils.lerp(drag.dragYaw, 0, springDamp);
        drag.dragPitch = THREE.MathUtils.lerp(drag.dragPitch, 0, springDamp);
        if (Math.abs(drag.dragYaw) < 0.02) drag.dragYaw = 0;
        if (Math.abs(drag.dragPitch) < 0.02) drag.dragPitch = 0;
      }
    }

    if (innerGroupRef.current) {
      innerGroupRef.current.rotation.y = drag.dragYaw;
      innerGroupRef.current.rotation.x = drag.dragPitch;
    }

    // Hover +25% emissive boost (§E6)
    const activeRidgeMat = ridgeMeshRef.current?.material;
    if (activeRidgeMat instanceof THREE.MeshPhysicalMaterial) {
      const baseEmissive = 0.35;
      const targetEmissive = drag.isHovered ? baseEmissive * 1.25 : baseEmissive;
      const emissiveDamp = 1 - Math.exp(-10 * clampedDelta);
      activeRidgeMat.emissiveIntensity = THREE.MathUtils.lerp(
        activeRidgeMat.emissiveIntensity,
        targetEmissive,
        emissiveDamp
      );
    }

    // Idle attract on Ch1 after 8s idle (§E8)
    if (currentScroll < 0.02) {
      drag.idleTimer += delta;
      if (drag.idleTimer >= 8.0 && !drag.attractTriggered) {
        drag.attractTriggered = true;
        uniformsRef.current.uPulseAmp.value = 2.0;
        window.dispatchEvent(new CustomEvent('inkit-satellite-flash'));
      }
    } else {
      drag.idleTimer = 0;
    }

    // Expose planet drag & screen circle to QA bridge
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: {
          planetDrag?: { yaw: number; pitch: number; isDragging: boolean };
          planetScreenCircle?: () => { cx: number; cy: number; r: number };
        };
      };
      if (imprintWin.__imprint) {
        imprintWin.__imprint.planetDrag = {
          yaw: drag.dragYaw,
          pitch: drag.dragPitch,
          isDragging: drag.isDragging,
        };
        if (sphereMeshRef.current) {
          sphereMeshRef.current.getWorldPosition(_tmpWorldPos);
          const projectedX = _tmpWorldPos.x;
          const projectedY = _tmpWorldPos.y;
          const projectedZ = _tmpWorldPos.z;
          const projVec = _tmpWorldPos.project(state.camera);
          const w = state.size.width;
          const h = state.size.height;
          const cx = ((projVec.x + 1) * w) / 2;
          const cy = ((-projVec.y + 1) * h) / 2;
          _tmpEdgePos.set(projectedX + 1.15, projectedY, projectedZ).project(state.camera);
          const edgeX = ((_tmpEdgePos.x + 1) * w) / 2;
          const r = Math.max(10, Math.abs(edgeX - cx));
          imprintWin.__imprint.planetScreenCircle = () => ({ cx, cy, r });
        }
      }
    }
  });

  const handlePointerDownMesh = (e: { stopPropagation?: () => void; clientX?: number; clientY?: number }) => {
    e.stopPropagation?.();
    const drag = dragRef.current;
    drag.isDragging = true;
    drag.hasMoved = false;
    drag.lastX = e.clientX || 0;
    drag.lastY = e.clientY || 0;
    drag.velYaw = 0;
    drag.velPitch = 0;
    drag.idleTimer = 0;
  };

  const handlePointerOverMesh = (e: { stopPropagation?: () => void }) => {
    e.stopPropagation?.();
    dragRef.current.isHovered = true;
    scrollDirector.setCursor('DRAG', true);
  };

  const handlePointerOutMesh = () => {
    dragRef.current.isHovered = false;
    scrollDirector.setCursor('', false);
  };

  return (
    <group ref={pivotRef} position={[0, 0, 0]}>
      <group ref={innerGroupRef}>
        {/* Planet Body */}
        <mesh
          ref={sphereMeshRef}
          geometry={sphereGeometry}
          material={sphereMaterial}
          onPointerDown={handlePointerDownMesh}
          onPointerOver={handlePointerOverMesh}
          onPointerOut={handlePointerOutMesh}
        />

        {/* 16-Ridge Fingerprint Relief Merged Mesh */}
        {ridgeGeometry && (
          <mesh
            ref={ridgeMeshRef}
            geometry={ridgeGeometry}
            material={ridgeMaterial}
            onPointerDown={handlePointerDownMesh}
            onPointerOver={handlePointerOverMesh}
            onPointerOut={handlePointerOutMesh}
          />
        )}

        {/* Fresnel Atmosphere Shell */}
        {!isDebugFront && (
          <mesh
            raycast={() => null}
            geometry={atmosphereGeometry}
            material={atmosphereMaterial}
          />
        )}
      </group>
    </group>
  );
}
