'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame, useThree } from '@react-three/fiber';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { scrollDirector, CHAPTER_STARTS } from './ScrollDirector';
import { getInterpolatedStage } from './stage';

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
        depth: 0.42,
        bevelEnabled: true,
        bevelSegments: 6,
        steps: 1,
        bevelSize: 0.14,
        bevelThickness: 0.18,
        curveSegments: 36,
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

    // Invert triangle winding after Y-axis flip so front normals face forward towards camera (+Z)
    if (geom.index) {
      const idxAttr = geom.index;
      for (let i = 0; i < idxAttr.count; i += 3) {
        const tmp = idxAttr.getX(i + 1);
        idxAttr.setX(i + 1, idxAttr.getX(i + 2));
        idxAttr.setX(i + 2, tmp);
      }
    }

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
    const crestFactors = new Float32Array(vertexCount);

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
        normDist = Math.min(1.0, minDist / 0.048);
        const arch = Math.pow(Math.sin(normDist * Math.PI * 0.5), 0.85);
        crownElevation = arch * 0.40 * heightMultiplier;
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

    // Pass 2: interpolate vertex color from deep obsidian-emerald groove -> brushed teal -> signature brand teal -> crisp mint-silver crest
    const rangeZ = Math.max(0.1, maxZ - minZ);
    const darkGroove = new THREE.Color('#042422'); // Deep obsidian-emerald for sculpted crevice contrast
    const midEmerald = new THREE.Color('#0F6E68'); // Rich brushed teal body
    const brightMint = new THREE.Color('#22A9A2'); // Signature brand teal
    const crestGlow  = new THREE.Color('#84FFF3'); // Crisp luminous mint-silver crest

    for (let i = 0; i < vertexCount; i++) {
      const tZ = (computedZ[i] - minZ) / rangeZ;
      const tCombined = tZ * 0.62 + computedNormDist[i] * 0.38;
      crestFactors[i] = tCombined;

      const c = new THREE.Color();
      if (tCombined < 0.30) {
        c.copy(darkGroove).lerp(midEmerald, tCombined / 0.30);
      } else if (tCombined < 0.72) {
        c.copy(midEmerald).lerp(brightMint, (tCombined - 0.30) / 0.42);
      } else {
        c.copy(brightMint).lerp(crestGlow, (tCombined - 0.72) / 0.28);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('aCrestFactor', new THREE.BufferAttribute(crestFactors, 1));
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

// Procedural studio softbox environment map for crisp metallic & clearcoat reflections
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture | null {
  if (typeof window === 'undefined') return null;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#020608');

  const panelGeom = new THREE.PlaneGeometry(1, 1);
  const panels: {
    color: string;
    intensity: number;
    pos: [number, number, number];
    scale: [number, number, number];
  }[] = [
    // Primary overhead-left studio softbox for crisp specular catchlights
    { color: '#ffffff', intensity: 6.5, pos: [-4.5, 5.5, 4.0], scale: [6.0, 2.2, 1] },
    // Secondary high-right rim strip
    { color: '#a8fff6', intensity: 4.5, pos: [5.5, 2.5, -3.5], scale: [2.0, 7.0, 1] },
    // Deep teal side bounce
    { color: '#22a9a2', intensity: 2.8, pos: [-6.0, -1.5, -2.5], scale: [3.5, 6.0, 1] },
    // Subtle warm-ivory lower kicker for tonal separation
    { color: '#ffe6c7', intensity: 1.4, pos: [3.0, -5.5, 3.5], scale: [5.0, 1.8, 1] },
    // Overhead zenith strip
    { color: '#e6fffc', intensity: 3.5, pos: [0, 7.0, 0], scale: [8.0, 2.5, 1] },
  ];

  const createdMaterials: THREE.MeshBasicMaterial[] = [];
  panels.forEach((p) => {
    const c = new THREE.Color(p.color).multiplyScalar(p.intensity);
    const mat = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
    createdMaterials.push(mat);
    const mesh = new THREE.Mesh(panelGeom, mat);
    mesh.position.set(...p.pos);
    mesh.scale.set(...p.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  });

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  panelGeom.dispose();
  createdMaterials.forEach((m) => m.dispose());
  pmrem.dispose();

  return renderTarget.texture;
}

// Procedural soft radial aura texture for the planet's subtle atmospheric glow
function createPlanetGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0.0, 'rgba(126, 255, 243, 0.34)');
  grad.addColorStop(0.35, 'rgba(34, 169, 162, 0.16)');
  grad.addColorStop(0.7, 'rgba(15, 110, 104, 0.045)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface PlanetProps {
  yaw?: number;
  pitch?: number;
}

export function Planet({ yaw = 0, pitch = 0 }: PlanetProps) {
  const { gl } = useThree();
  const pivotRef = useRef<THREE.Group>(null);
  const innerGroupRef = useRef<THREE.Group>(null);
  const sphereMeshRef = useRef<THREE.Mesh>(null);
  const ridgeMeshRef = useRef<THREE.Mesh>(null);
  const glowSpriteRef = useRef<THREE.Sprite>(null);
  const easedScrollRef = useRef(0);
  const uniformsRef = useRef<{
    uTime: { value: number };
    uPulseAmp: { value: number };
  }>({
    uTime: { value: 0 },
    uPulseAmp: { value: 0.6 },
  });

  // Planet Drag, Hover & Ripple State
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

  // Check if debug planetfront orthographic mode is active
  const isDebugFront = typeof window !== 'undefined' && window.location.search.includes('debug=planetfront');

  // 1. Sphere Body Material (Fully transparent interactive hit shell, zero visual obstruction)
  const sphereMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    });
  }, []);

  // 2. Volumetric Sculpted Fingerprint Core Geometry (Centered at 0, 0, 0)
  const ridgeGeometry = useMemo(() => createFingerprintCoreGeometry(), []);

  // 2b. Procedural Studio Environment Map for crisp metallic & clearcoat reflections
  const studioEnvMap = useMemo(() => createStudioEnvMap(gl), [gl]);

  // 2c. Soft atmospheric radial glow sprite behind the sculpted core
  const glowTexture = useMemo(() => createPlanetGlowTexture(), []);
  const glowMaterial = useMemo(() => {
    return new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color('#54F0E4'),
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
  }, [glowTexture]);

  // 3. Ridge Material: Precision-machined anodized titanium + optical clearcoat + subtle biometric crest glow
  const ridgeMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1FA8A0'),
      vertexColors: true,
      metalness: 0.82,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.42,
      iridescenceIOR: 1.45,
      iridescenceThicknessMinimum: 180,
      iridescenceThicknessMaximum: 420,
      sheen: 0.0,
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#D8FFF9'),
      envMap: studioEnvMap,
      envMapIntensity: 2.1,
      emissive: new THREE.Color('#22A9A2'),
      emissiveIntensity: 0.78,
      side: THREE.DoubleSide,
      transparent: false,
      depthWrite: true,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniformsRef.current.uTime;
      shader.uniforms.uPulseAmp = uniformsRef.current.uPulseAmp;

      // Add varying for local geometry position, crest factor & ridge index
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        attribute float aCrestFactor;
        attribute float aRidgeIndex;
        varying vec3 vLocalPosition;
        varying float vCrestFactor;
        varying float vRidgeIndex;
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vLocalPosition = position.xyz;
        vCrestFactor = aCrestFactor;
        vRidgeIndex = aRidgeIndex;
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uTime;
        uniform float uPulseAmp;
        varying vec3 vLocalPosition;
        varying float vCrestFactor;
        varying float vRidgeIndex;
        `
      );

      // Subtle concentric micro-machined grain in roughness so metallic reflections feel tactile, not CG-flat
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        /* glsl */ `
        #include <roughnessmap_fragment>
        float radialCoord = length(vLocalPosition.xy);
        float microGrain = sin(radialCoord * 140.0 + vLocalPosition.z * 80.0) * 0.032
                         + sin((vLocalPosition.x - vLocalPosition.y) * 95.0) * 0.018;
        float crestPolish = smoothstep(0.45, 0.92, vCrestFactor) * 0.05;
        roughnessFactor = clamp(roughnessFactor + microGrain - crestPolish, 0.07, 0.36);
        `
      );

      // In emissive fragment chunk: keep grooves dark & sculptural; localize subtle biometric glow to crests & Fresnel rim
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>

        #ifdef USE_COLOR
          vec3 baseVertexColor = vColor.rgb;
        #else
          vec3 baseVertexColor = vec3(0.133, 0.663, 0.635);
        #endif

        // --- 1. GEOMETRY-ATTACHED LOCAL COORDINATE DYNAMICS ---
        float localRadius = length(vLocalPosition.xy);
        float localAngle = atan(vLocalPosition.y, vLocalPosition.x);

        // --- 2. ORGANIC BIOMETRIC PULSE & BREATHING CYCLE ---
        float breathPrimary = sin(uTime * 1.74) * 0.5 + 0.5;
        float breathHarmonic = sin(uTime * 3.48 + 0.6) * 0.25;
        float breathingPulse = clamp(breathPrimary + breathHarmonic, 0.0, 1.0);

        // Curvilinear energy ripple traveling outward along the fingerprint loops
        float spiralPhase = localRadius * 7.2 - uTime * 2.2 + sin(localAngle * 2.0) * 0.75;
        float energyWave = pow(sin(spiralPhase) * 0.5 + 0.5, 3.0);

        // Subtle per-ridge phase variation
        float ridgeStagger = sin(vRidgeIndex * 0.42 + uTime * 1.6) * 0.5 + 0.5;

        float combinedPulse = mix(breathingPulse, energyWave, 0.45) * 0.70 + ridgeStagger * 0.15;
        float surfacePulse = 0.55 + combinedPulse * (0.55 * uPulseAmp);

        // --- 3. PRESERVE DEEP SCULPTED GROOVES & LOCALIZED CREST LUMINESCENCE ---
        float effectiveCrest = clamp(max(vCrestFactor, (baseVertexColor.g - 0.32) / 0.65), 0.0, 1.0);

        // Crevices stay near-zero emissive so PBR shadows & metallic reflections define the 3D relief
        float crestMask = smoothstep(0.42, 0.90, effectiveCrest);
        vec3 deepEmeraldFloor = vec3(0.015, 0.11, 0.10);
        vec3 radiantMint = vec3(0.54, 1.0, 0.95);

        vec3 ridgeEmissive = mix(
          deepEmeraldFloor,
          mix(baseVertexColor * 1.05, radiantMint, crestMask * 0.70),
          crestMask
        );

        ridgeEmissive *= surfacePulse;

        // --- 4. CRISP FRESNEL EDGE CATCHLIGHT ---
        float NdotV = abs(dot(normal, normalize(-vViewPosition)));
        float rimFactor = pow(1.0 - clamp(NdotV, 0.0, 1.0), 2.8);
        vec3 controlledRimGlow = radiantMint * (rimFactor * (0.40 + 0.60 * effectiveCrest) * surfacePulse * 0.92);

        // --- 5. REFINED INTERNAL RADIANCE (NEVER WASHES OUT PBR SHADING) ---
        float emissiveScale = max(0.35, length(emissive) * 1.45);
        totalEmissiveRadiance = ridgeEmissive * emissiveScale + controlledRimGlow;
        `
      );
    };

    mat.customProgramCacheKey = () => 'inkit-fingerprint-core-v8';
    return mat;
  }, [studioEnvMap]);

  // Signal planet readiness, handle intro ignition & global drag release
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (ridgeGeometry) {
      (window as unknown as { __planetReady?: boolean }).__planetReady = true;
    }

    const handleIgnite = () => {
      if (ridgeMaterial instanceof THREE.MeshPhysicalMaterial) {
        ridgeMaterial.emissiveIntensity = 1.85;
        uniformsRef.current.uPulseAmp.value = 2.4;

        const startTime = performance.now();
        const duration = 600;
        const decay = () => {
          const now = performance.now();
          const p = Math.min(1.0, (now - startTime) / duration);
          ridgeMaterial.emissiveIntensity = 1.85 - p * (1.85 - 0.78);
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
      drag.dragYaw = Math.max(-0.5, Math.min(0.5, drag.dragYaw + drag.velYaw));
      drag.dragPitch = Math.max(-0.5, Math.min(0.5, drag.dragPitch + drag.velPitch));

      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.idleTimer = 0;
    };

    const handleGlobalPointerUp = () => {
      const drag = dragRef.current;
      if (!drag.isDragging) return;

      drag.isDragging = false;
      drag.lastReleaseTime = performance.now();

      // Click with no drag -> radial ridge ripple wave
      if (!drag.hasMoved) {
        if (ridgeMaterial instanceof THREE.MeshPhysicalMaterial) {
          ridgeMaterial.emissiveIntensity = 1.75;
          uniformsRef.current.uPulseAmp.value = 2.4;
          const startTime = performance.now();
          const decay = () => {
            const now = performance.now();
            const p = Math.min(1.0, (now - startTime) / 800);
            ridgeMaterial.emissiveIntensity = 1.75 - p * (1.75 - 0.78);
            if (p < 1.0) {
              requestAnimationFrame(decay);
            }
          };
          requestAnimationFrame(decay);
        }
      }
    };

    // Touch support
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
      drag.dragYaw = Math.max(-0.5, Math.min(0.5, drag.dragYaw + drag.velYaw));
      drag.dragPitch = Math.max(-0.5, Math.min(0.5, drag.dragPitch + drag.velPitch));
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
      ridgeGeometry?.dispose();
      ridgeMaterial.dispose();
      studioEnvMap?.dispose();
      glowMaterial.dispose();
      glowTexture?.dispose();
    };
  }, [sphereMaterial, sphereGeometry, ridgeGeometry, ridgeMaterial, studioEnvMap, glowMaterial, glowTexture]);

  // Frame update
  useFrame((state, delta) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const elapsed = state.clock.getElapsedTime();
    uniformsRef.current.uTime.value = prefersReducedMotion ? elapsed * 0.2 : elapsed;

    const { currentScroll } = scrollDirector.state;

    // Pulse amplitude modulation based on active chapter
    let pulseAmp = 0.8;
    if (currentScroll >= 0.14 && currentScroll < 0.28) {
      pulseAmp = 1.2;
    } else if (currentScroll >= 0.88) {
      pulseAmp = 1.8;
    }
    uniformsRef.current.uPulseAmp.value = pulseAmp;

    const clampedDelta = Math.max(0.001, Math.min(0.05, delta));

    // Drag rotation & spring-back with frame-rate independent damping
    const drag = dragRef.current;
    if (!drag.isDragging) {
      drag.velYaw *= 0.92;
      drag.velPitch *= 0.92;
      drag.dragYaw = Math.max(-0.5, Math.min(0.5, drag.dragYaw + drag.velYaw));
      drag.dragPitch = Math.max(-0.5, Math.min(0.5, drag.dragPitch + drag.velPitch));

      // Spring back to chapter preset 1.2s after release
      const timeSinceRelease = performance.now() - drag.lastReleaseTime;
      if (timeSinceRelease > 1200 && drag.lastReleaseTime > 0) {
        const springDamp = 1 - Math.exp(-8 * clampedDelta);
        drag.dragYaw = THREE.MathUtils.lerp(drag.dragYaw, 0, springDamp);
        drag.dragPitch = THREE.MathUtils.lerp(drag.dragPitch, 0, springDamp);
        if (Math.abs(drag.dragYaw) < 0.02) drag.dragYaw = 0;
        if (Math.abs(drag.dragPitch) < 0.02) drag.dragPitch = 0;
      }
    }

    const { mouseX, mouseY, footerProgress } = scrollDirector.state;

    // Sync eased scroll with Satellites.tsx (damp = 6.0) for unified, continuous tilt transitions
    easedScrollRef.current = THREE.MathUtils.damp(easedScrollRef.current, currentScroll, 6.0, clampedDelta);
    const easedScroll = easedScrollRef.current;

    const isMobile = state.size.width < 768;
    const stage = getInterpolatedStage(easedScroll, isMobile, footerProgress);
    const footerFade = 1.0 - THREE.MathUtils.smoothstep(footerProgress, 0.0, 0.5);

    // In Chapter 1 (Hero), include subtle wander in the screen offset
    const wanderXFrac =
      stage.activeChapterIndex === 0 && currentScroll < (CHAPTER_STARTS[1] ?? 0.106)
        ? Math.sin(elapsed * 0.25) * 0.02
        : 0;
    const wanderYFrac =
      stage.activeChapterIndex === 0 && currentScroll < (CHAPTER_STARTS[1] ?? 0.106)
        ? Math.cos(elapsed * 0.20) * 0.02
        : 0;

    // Screen offset from center (0.5):
    // When logo is on the right side of the screen (cx > 0.5), turn a bit left (negative yaw).
    // When logo is on the left side of the screen (cx < 0.5), turn a bit right (positive yaw).
    // Like this, the logo is always directed near the center of the screen.
    const screenOffsetX = (stage.cx - 0.5) + wanderXFrac;
    const centerDirectedYaw = -screenOffsetX * 1.30 * footerFade;

    // Vertical framing: when logo is in upper half (cy < 0.5), tilt slightly down (+pitch).
    // When logo is in lower half (cy > 0.5), tilt slightly up (-pitch).
    const screenOffsetY = (0.5 - stage.cy) + wanderYFrac;
    const centerDirectedPitch = screenOffsetY * 0.35 * footerFade;

    // Subtle continuous circular idle motion so the sculpted core never feels static
    const idleYaw = Math.sin(elapsed * 0.45) * 0.045;
    const idlePitch = Math.cos(elapsed * 0.45) * 0.025;

    const targetYaw = centerDirectedYaw + idleYaw + (mouseX || 0) * 0.08 + yaw;
    const targetPitch = centerDirectedPitch + idlePitch + (mouseY || 0) * 0.12 + pitch;

    if (pivotRef.current) {
      pivotRef.current.rotation.y = targetYaw;
      pivotRef.current.rotation.x = targetPitch;
    }

    if (innerGroupRef.current) {
      innerGroupRef.current.rotation.y = drag.dragYaw;
      innerGroupRef.current.rotation.x = drag.dragPitch;
    }

    // Hover +48% emissive boost (subtle luminous response on metallic crests)
    const activeRidgeMat = ridgeMeshRef.current?.material;
    if (activeRidgeMat instanceof THREE.MeshPhysicalMaterial) {
      const baseEmissive = 0.78;
      const targetEmissive = drag.isHovered ? baseEmissive * 1.48 : baseEmissive;
      const emissiveDamp = 1 - Math.exp(-10 * clampedDelta);
      activeRidgeMat.emissiveIntensity = THREE.MathUtils.lerp(
        activeRidgeMat.emissiveIntensity,
        targetEmissive,
        emissiveDamp
      );
    }

    // Subtle breathing atmospheric glow halo behind the planet core
    if (glowSpriteRef.current) {
      const breath = Math.sin(uniformsRef.current.uTime.value * 1.74) * 0.5 + 0.5;
      const targetOpacity = (drag.isHovered ? 0.68 : 0.48) + breath * 0.14;
      const spriteMat = glowSpriteRef.current.material;
      spriteMat.opacity = THREE.MathUtils.lerp(
        spriteMat.opacity,
        targetOpacity,
        1 - Math.exp(-8 * clampedDelta)
      );
      const s = 3.15 + breath * 0.18;
      glowSpriteRef.current.scale.set(s, s, 1);
    }

    // Idle attract on Ch1 after 8s idle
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
      (window as unknown as { __ridgeMesh?: unknown; __ridgeMat?: unknown; __gl?: unknown; __camera?: unknown; __scene?: unknown }).__ridgeMesh = ridgeMeshRef.current;
      (window as unknown as { __ridgeMesh?: unknown; __ridgeMat?: unknown; __gl?: unknown; __camera?: unknown; __scene?: unknown }).__ridgeMat = ridgeMaterial;
      (window as unknown as { __ridgeMesh?: unknown; __ridgeMat?: unknown; __gl?: unknown; __camera?: unknown; __scene?: unknown }).__gl = state.gl;
      (window as unknown as { __ridgeMesh?: unknown; __ridgeMat?: unknown; __gl?: unknown; __camera?: unknown; __scene?: unknown }).__camera = state.camera;
      (window as unknown as { __ridgeMesh?: unknown; __ridgeMat?: unknown; __gl?: unknown; __camera?: unknown; __scene?: unknown }).__scene = state.scene;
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
        {/* Sculptural 3-point key, rim & subtle fill lighting to carve metallic relief and crevice shadows */}
        <directionalLight color="#F0FFFD" intensity={3.2} position={[-3.0, 3.5, 4.0]} />
        <directionalLight color="#42D9CC" intensity={2.8} position={[3.5, -1.5, -3.5]} />
        <pointLight color="#7EFFF3" intensity={2.5} distance={8} decay={1.5} position={[0.5, 0.5, 3.2]} />

        {/* Soft atmospheric radial glow behind the sculpted core */}
        <sprite
          ref={glowSpriteRef}
          material={glowMaterial}
          position={[0, 0, -0.25]}
          scale={[3.2, 3.2, 1]}
          renderOrder={50}
        />

        {/* Planet Body (Fully Transparent Hit & Drag Shell) */}
        <mesh
          ref={sphereMeshRef}
          geometry={sphereGeometry}
          material={sphereMaterial}
          onPointerDown={handlePointerDownMesh}
          onPointerOver={handlePointerOverMesh}
          onPointerOut={handlePointerOutMesh}
        />

        {/* 16-Ridge Sculpted Fingerprint Mesh (Clean volumetric 3D core) */}
        {ridgeGeometry && (
          <mesh
            ref={ridgeMeshRef}
            geometry={ridgeGeometry}
            material={ridgeMaterial}
            renderOrder={100}
            onPointerDown={handlePointerDownMesh}
            onPointerOver={handlePointerOverMesh}
            onPointerOut={handlePointerOutMesh}
          />
        )}
      </group>
    </group>
  );
}
