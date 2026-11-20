'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame } from '@react-three/fiber';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { scrollDirector } from './ScrollDirector';

// Helper to compute distance from 2D point to line segment for curvilinear crowning
function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy;
  if (l2 < 1e-8) {
    const ex = px - ax;
    const ey = py - ay;
    return Math.sqrt(ex * ex + ey * ey);
  }
  let t = ((px - ax) * dx + (py - ay) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  const qx = px - projX;
  const qy = py - projY;
  return Math.sqrt(qx * qx + qy * qy);
}

// 16-Ridge Sculpted Fingerprint Core placed at center (0, 0, 0)
// Authentic volumetric 3D extrusion, curvilinear crest crowning, organic convex dome & vertex colors
function createFingerprintCoreGeometry(): THREE.BufferGeometry | null {
  if (typeof window === 'undefined') return null;

  const rawGeoms: THREE.BufferGeometry[] = [];
  const totalBox = new THREE.Box3();
  const ridgePolygons: { x: number; y: number }[][] = [];
  const svgLoader = new SVGLoader();

  // 1. Extrude each ridge path with smooth subdivision and merged vertices
  FINGERPRINT_RIDGES.forEach((ridge) => {
    let shapes: THREE.Shape[] = [];
    try {
      const p = svgLoader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ridge.d}"/></svg>`).paths[0];
      if (p) shapes = p.toShapes();
    } catch {
      shapes = [];
    }

    if (shapes.length > 0) {
      const geom = new THREE.ExtrudeGeometry(shapes, {
        depth: 0.36,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.12,
        bevelThickness: 0.14,
        curveSegments: 24,
      });

      const mergedGeom = BufferGeometryUtils.mergeVertices(geom, 1e-4);
      mergedGeom.computeBoundingBox();
      if (mergedGeom.boundingBox) {
        totalBox.union(mergedGeom.boundingBox);
      }
      rawGeoms.push(mergedGeom);

      try {
        const pts = shapes[0].getPoints(20);
        ridgePolygons.push(pts.map((pt) => ({ x: pt.x, y: pt.y })));
      } catch {
        ridgePolygons.push([]);
      }
    } else {
      ridgePolygons.push([]);
    }
  });

  if (rawGeoms.length === 0) return null;

  const totalCenter = new THREE.Vector3();
  totalBox.getCenter(totalCenter);
  const totalSize = new THREE.Vector3();
  totalBox.getSize(totalSize);

  // Mesh width 4.8 in reference space
  const baseScaleFactor = 4.8 / (totalSize.x || 40);

  // 2. Sculpt each ridge geometry: center, scale, curvilinear arching & baked vertex colors
  const finalGeoms: THREE.BufferGeometry[] = [];

  rawGeoms.forEach((geom, idx) => {
    geom.translate(-totalCenter.x, -totalCenter.y, 0);
    geom.scale(baseScaleFactor, -baseScaleFactor, baseScaleFactor);

    const poly = (ridgePolygons[idx] || []).map((pt) => ({
      x: (pt.x - totalCenter.x) * baseScaleFactor,
      y: -(pt.y - totalCenter.y) * baseScaleFactor,
    }));

    const pos = geom.attributes.position;
    const vertexCount = pos.count;

    geom.computeBoundingBox();
    const localCenter = new THREE.Vector3();
    geom.boundingBox?.getCenter(localCenter);
    const distFromOrigin = localCenter.length();

    const heightMultiplier = Math.max(0.85, 1.08 - (distFromOrigin / 3.0) * 0.22);
    const layerStepZ = (1 - Math.min(1, distFromOrigin / 2.8)) * 0.16;

    let minZ = 999;
    let maxZ = -999;
    const colors = new Float32Array(vertexCount * 3);
    const computedZ = new Float32Array(vertexCount);
    const computedNormDist = new Float32Array(vertexCount);

    for (let i = 0; i < vertexCount; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      // Global Organic Convex Dome
      const rSq = (x / 2.5) ** 2 + (y / 2.8) ** 2;
      const globalBow = Math.max(0, 1 - rSq * 0.38) * 0.72;

      // Curvilinear Ridge Crest Crowning
      let crownElevation = 0;
      let normDist = 0.5;
      if (poly.length > 2 && z > 0.04) {
        let minDist = 999;
        const len = poly.length;
        for (let s = 0; s < len; s++) {
          const next = (s + 1) % len;
          const d = distToSegment(x, y, poly[s].x, poly[s].y, poly[next].x, poly[next].y);
          if (d < minDist) {
            minDist = d;
            if (minDist < 0.008) break;
          }
        }
        normDist = Math.min(1.0, minDist / 0.045);
        const arch = Math.sin(normDist * Math.PI * 0.5);
        crownElevation = arch * 0.36 * heightMultiplier;
      }

      // Micro-nuance
      const microUndulation = Math.sin(x * 1.5 + y * 1.2) * 0.022;
      const finalZ = (z + globalBow + crownElevation + microUndulation + layerStepZ * 1.2) * heightMultiplier;

      pos.setZ(i, finalZ);
      computedZ[i] = finalZ;
      computedNormDist[i] = normDist;

      if (finalZ < minZ) minZ = finalZ;
      if (finalZ > maxZ) maxZ = finalZ;
    }

    // Pass 2: interpolate vertex color from deep groove -> luminous emerald -> bright mint crest
    const rangeZ = Math.max(0.1, maxZ - minZ);
    const darkGroove = new THREE.Color('#01120F');
    const midEmerald = new THREE.Color('#0FB5A0');
    const brightMint = new THREE.Color('#6EFFF0');

    for (let i = 0; i < vertexCount; i++) {
      const tZ = (computedZ[i] - minZ) / rangeZ;
      const tCombined = tZ * 0.65 + computedNormDist[i] * 0.35;

      const c = new THREE.Color();
      if (tCombined < 0.35) {
        c.copy(darkGroove).lerp(midEmerald, tCombined / 0.35);
      } else {
        const factor = (tCombined - 0.35) / 0.65;
        c.copy(midEmerald).lerp(brightMint, Math.pow(factor, 1.2));
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('aRidgeIndex', new THREE.Float32BufferAttribute(new Float32Array(vertexCount).fill(idx), 1));
    geom.computeVertexNormals();
    finalGeoms.push(geom);
  });

  const merged = BufferGeometryUtils.mergeGeometries(finalGeoms, false);
  if (!merged) return null;

  // Scale to fit comfortably inside transparent planet sphere (radius = 1.25, diameter = 2.5)
  // Scaling from 4.8 down to ~1.65 width
  const fitScale = 1.65 / 4.8;
  merged.scale(fitScale, fitScale, fitScale);

  // Center along Z so the convex core is balanced around origin
  merged.computeBoundingBox();
  if (merged.boundingBox) {
    const centerZ = (merged.boundingBox.min.z + merged.boundingBox.max.z) / 2;
    merged.translate(0, 0, -centerZ);
  }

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

  // 1. Sphere Body Material (Fully transparent interactive hit shell)
  const sphereMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
  }, []);

  // 2. Volumetric Sculpted Fingerprint Core Geometry (Centered at 0, 0, 0)
  const ridgeGeometry = useMemo(() => createFingerprintCoreGeometry(), []);

  // 3. Ridge Material with GPU Core Pulse Wave (Physical ceramic-glass with vertexColors)
  const ridgeMaterial = useMemo(() => {
    if (isDebugFront) {
      return new THREE.MeshBasicMaterial({ color: 0x22A9A2 });
    }

    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      vertexColors: true,
      roughness: 0.24,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.28,
      iridescenceIOR: 1.35,
      sheen: 0.85,
      sheenColor: new THREE.Color('#6EFFF0'),
      specularColor: new THREE.Color('#E6FFF9'),
      specularIntensity: 1.4,
      emissive: new THREE.Color('#12B8AD'),
      emissiveIntensity: 0.35,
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
      sphereMaterial.dispose();
      sphereGeometry.dispose();
      atmosphereGeometry.dispose();
      ridgeGeometry?.dispose();
      ridgeMaterial.dispose();
      atmosphereMaterial.dispose();
    };
  }, [sphereMaterial, sphereGeometry, atmosphereGeometry, ridgeGeometry, ridgeMaterial, atmosphereMaterial]);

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
        {/* Planet Body (Fully Transparent Hit & Drag Shell) */}
        <mesh
          ref={sphereMeshRef}
          geometry={sphereGeometry}
          material={sphereMaterial}
          onPointerDown={handlePointerDownMesh}
          onPointerOver={handlePointerOverMesh}
          onPointerOut={handlePointerOutMesh}
        />

        {/* 16-Ridge Sculpted Fingerprint Mesh (Volumetric in Center with GPU Pulse) */}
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

        {/* Fresnel Atmosphere Shell (Subtle glowing limb defining the transparent orb) */}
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
