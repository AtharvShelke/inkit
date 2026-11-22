'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { qualityManager } from './quality';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
} from '@/lib/spaceConfig';
import { idleLifeManager } from './idleLife';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage, CAMERA_FOV } from '../stage';

// Pre-allocated scratch variables for zero-allocation useFrame loops
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vProj = new THREE.Vector3();
const _mat = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

// Asteroid rock vertex shader (WebGL2 / GLSL 3.00 es)
const ROCK_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec3 normal;
  in mat4 instanceMatrix;

  out vec3 vWorldNormal;
  out vec3 vWorldPos;
  out vec3 vViewDir;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uCameraPos;

  void main() {
    mat4 worldInstance = modelMatrix * instanceMatrix;
    vec4 worldPos = worldInstance * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;

    mat3 normalMat = mat3(worldInstance);
    vWorldNormal = normalize(normalMat * normal);

    vViewDir = normalize(uCameraPos - vWorldPos);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

// Asteroid rock fragment shader
const ROCK_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec3 vWorldNormal;
  in vec3 vWorldPos;
  in vec3 vViewDir;
  out vec4 fragColor;

  uniform vec3 uPlanetPos;
  uniform float uLightGain;
  uniform float uGreenMix;
  uniform vec3 uKeyStarDir;
  uniform float uTextZoneAtten;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(vViewDir);

    // 1. Base dark basalt rock color (#0b0f10)
    vec3 basalt = vec3(0.043, 0.059, 0.063);

    // 2. Planet illumination (teal rim)
    vec3 toPlanet = uPlanetPos - vWorldPos;
    float distPlanet = length(toPlanet);
    vec3 dirPlanet = toPlanet / max(0.001, distPlanet);

    float nDotLPlanet = max(0.0, dot(N, dirPlanet));
    float planetFalloff = 1.0 / (1.0 + 0.02 * distPlanet * distPlanet);
    vec3 planetColor = mix(vec3(0.133, 0.663, 0.635), vec3(0.396, 0.863, 0.816), uGreenMix) * uLightGain;

    // Subtle emerald rim and specular sheen
    float rim = pow(1.0 - max(0.0, dot(N, V)), 2.4);
    vec3 H = normalize(dirPlanet + V);
    float spec = pow(max(0.0, dot(N, H)), 16.0) * 0.35;
    vec3 planetLight = planetColor * (nDotLPlanet * 0.8 + rim * 0.5 + spec) * planetFalloff;

    // 3. Cool key star diffuse light
    float nDotLKey = max(0.0, dot(N, uKeyStarDir));
    vec3 keyLight = vec3(0.86, 0.91, 0.94) * nDotLKey * 0.22;

    // 4. Tiny nebula ambient term (#04120F)
    vec3 ambient = vec3(0.015, 0.070, 0.058) * 0.25;

    // 5. Exponential depth fade into dust
    float depthFade = exp(-abs(vWorldPos.z) * 0.016);

    vec3 finalColor = (basalt + planetLight + keyLight + ambient) * depthFade * uTextZoneAtten;
    fragColor = vec4(finalColor, 1.0);
  }
`;

// Comet tail vertex shader
const TAIL_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  in float alpha;

  out vec2 vUv;
  out float vAlpha;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;

  void main() {
    vUv = uv;
    vAlpha = alpha;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

// Comet tail fragment shader
const TAIL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in vec2 vUv;
  out vec4 fragColor;
  in float vAlpha;

  uniform vec3 uTailColor;
  uniform float uBaseAlpha;
  uniform float uBoost;
  uniform float uTextZoneAlpha;
  uniform float uTime;
  uniform float uIsIon;

  void main() {
    // Cross-ribbon falloff
    float crossDist = abs(vUv.x - 0.5) * 2.0;
    float crossFalloff = smoothstep(1.0, 0.08, crossDist);

    // Streaky noise scrolling along length for ion tail
    float streak = 1.0;
    if (uIsIon > 0.5) {
      float noise = sin(vUv.y * 35.0 - uTime * 8.0) * cos(vUv.x * 20.0);
      streak = 0.8 + 0.3 * noise;
    }

    float alpha = vAlpha * crossFalloff * streak * uBaseAlpha * uBoost * uTextZoneAlpha;
    if (alpha <= 0.001) discard;

    vec3 color = uTailColor * (1.0 + (uBoost - 1.0) * 0.6);
    fragColor = vec4(color * alpha, alpha);
  }
`;

// Comet head core glow sprite vertex shader
const GLOW_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aSize;
  in float aAlpha;

  out float vAlpha;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uPixelRatio;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = viewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = max(1.0, (aSize * uPixelRatio * 30.0) / dist);
  }
`;

// Comet head core glow sprite fragment shader (<= 3% viewport height)
const GLOW_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in float vAlpha;
  out vec4 fragColor;

  uniform vec3 uGlowColor;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    float core = smoothstep(0.5, 0.05, dist);
    float inner = exp(-dist * 8.0);
    vec3 color = mix(uGlowColor, vec3(1.0), inner * 0.7);
    float alpha = (core * 0.4 + inner * 0.6) * vAlpha;

    fragColor = vec4(color * alpha, alpha);
  }
`;

// Procedural 3D noise for rock vertex displacement
function hash13(p: THREE.Vector3): number {
  const p3 = new THREE.Vector3(
    (p.x * 0.1031) % 1,
    (p.y * 0.1030) % 1,
    (p.z * 0.0973) % 1
  );
  const d = p3.x * (p3.y + 33.33) + p3.y * (p3.z + 33.33) + p3.z * (p3.x + 33.33);
  p3.x += d; p3.y += d; p3.z += d;
  return ((p3.x + p3.y) * p3.z) % 1;
}

function noise3(p: THREE.Vector3): number {
  const ix = Math.floor(p.x), iy = Math.floor(p.y), iz = Math.floor(p.z);
  const fx = p.x - ix, fy = p.y - iy, fz = p.z - iz;
  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);
  const uz = fz * fz * (3.0 - 2.0 * fz);

  const n000 = hash13(_vA.set(ix, iy, iz));
  const n100 = hash13(_vA.set(ix + 1, iy, iz));
  const n010 = hash13(_vA.set(ix, iy + 1, iz));
  const n110 = hash13(_vA.set(ix + 1, iy + 1, iz));
  const n001 = hash13(_vA.set(ix, iy, iz + 1));
  const n101 = hash13(_vA.set(ix + 1, iy, iz + 1));
  const n011 = hash13(_vA.set(ix, iy + 1, iz + 1));
  const n111 = hash13(_vA.set(ix + 1, iy + 1, iz + 1));

  const nx00 = n000 + (n100 - n000) * ux;
  const nx10 = n010 + (n110 - n010) * ux;
  const nx01 = n001 + (n101 - n001) * ux;
  const nx11 = n011 + (n111 - n011) * ux;

  const nxy0 = nx00 + (nx10 - nx00) * uy;
  const nxy1 = nx01 + (nx11 - nx01) * uy;

  return (nxy0 + (nxy1 - nxy0) * uz) * 2.0 - 1.0;
}

// 6 procedurally displaced rock geometries
function createDisplacedRockGeometries(): THREE.BufferGeometry[] {
  const variants: THREE.BufferGeometry[] = [];
  const scales = [
    [1.0, 0.75, 1.25],
    [0.85, 1.2, 0.95],
    [1.15, 0.9, 0.8],
    [1.05, 1.1, 0.7],
    [0.8, 1.25, 1.1],
    [1.2, 0.85, 1.05],
  ];

  for (let k = 0; k < 6; k++) {
    const detail = 2; // All 6 variants use detail = 2 for smooth organic curvature and natural cratering
    const geom = new THREE.IcosahedronGeometry(1.0, detail);
    const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
    const normAttr = geom.getAttribute('normal') as THREE.BufferAttribute;

    const [sx, sy, sz] = scales[k];
    const count = posAttr.count;

    for (let i = 0; i < count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);

      const nx = normAttr.getX(i);
      const ny = normAttr.getY(i);
      const nz = normAttr.getZ(i);

      // 3-octave noise displacement
      const p = new THREE.Vector3(vx * 2.5 + k * 3.7, vy * 2.5, vz * 2.5);
      const n1 = noise3(p);
      p.multiplyScalar(2.0);
      const n2 = noise3(p) * 0.5;
      p.multiplyScalar(2.0);
      const n3 = noise3(p) * 0.25;

      const disp = (n1 + n2 + n3) * 0.22;
      posAttr.setXYZ(
        i,
        (vx + nx * disp) * sx,
        (vy + ny * disp) * sy,
        (vz + nz * disp) * sz
      );
    }

    geom.computeVertexNormals();
    variants.push(geom);
  }
  return variants;
}

interface AsteroidState {
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  rotAxis: THREE.Vector3;
  rotSpeed: number;
  rotAngle: number;
  isNearField: boolean;
  parallax: number;
  velX: number;
  velY: number;
}

interface CometState {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  speed: number;
  progress: number;
  duration: number;
  zDepth: number;
  boostTimer: number;
  headHistory: THREE.Vector3[];
  historyCount: number;
}

const TAIL_SEGMENTS = 24;
const OUTGAS_SEGMENTS = 8;
const MAX_COMET_POOL = 5;
const OUTGAS_ROCK_INDICES = [2, 7, 14, 21, 28]; // 5 outgassing rocks

export function Asteroids() {
  const { camera, size } = useThree();

  const rockGeometries = useMemo(() => createDisplacedRockGeometries(), []);
  const instancedMeshRefs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const cometHeadMeshRef = useRef<THREE.InstancedMesh | null>(null);

  // Pre-allocated comet tail geometries and buffers (24 segments = 50 vertices per tail)
  const tailGeometries = useMemo(() => {
    const list: { ion: THREE.BufferGeometry; dust: THREE.BufferGeometry }[] = [];
    for (let c = 0; c < MAX_COMET_POOL; c++) {
      const vCount = (TAIL_SEGMENTS + 1) * 2;
      const positionsIon = new Float32Array(vCount * 3);
      const uvsIon = new Float32Array(vCount * 2);
      const alphasIon = new Float32Array(vCount);

      const positionsDust = new Float32Array(vCount * 3);
      const uvsDust = new Float32Array(vCount * 2);
      const alphasDust = new Float32Array(vCount);

      const geomIon = new THREE.BufferGeometry();
      geomIon.setAttribute('position', new THREE.BufferAttribute(positionsIon, 3));
      geomIon.setAttribute('uv', new THREE.BufferAttribute(uvsIon, 2));
      geomIon.setAttribute('alpha', new THREE.BufferAttribute(alphasIon, 1));

      const geomDust = new THREE.BufferGeometry();
      geomDust.setAttribute('position', new THREE.BufferAttribute(positionsDust, 3));
      geomDust.setAttribute('uv', new THREE.BufferAttribute(uvsDust, 2));
      geomDust.setAttribute('alpha', new THREE.BufferAttribute(alphasDust, 1));

      const indices: number[] = [];
      for (let s = 0; s < TAIL_SEGMENTS; s++) {
        const i0 = s * 2;
        const i1 = s * 2 + 1;
        const i2 = (s + 1) * 2;
        const i3 = (s + 1) * 2 + 1;
        indices.push(i0, i1, i2);
        indices.push(i1, i3, i2);
      }
      geomIon.setIndex(indices);
      geomDust.setIndex(indices);

      list.push({ ion: geomIon, dust: geomDust });
    }
    return list;
  }, []);

  // Pre-allocated outgassing tails for 5 asteroids (8 segments = 18 vertices each)
  const outgasGeometry = useMemo(() => {
    const totalOutgas = OUTGAS_ROCK_INDICES.length;
    const vCountPerTail = (OUTGAS_SEGMENTS + 1) * 2;
    const totalVertices = totalOutgas * vCountPerTail;

    const positions = new Float32Array(totalVertices * 3);
    const uvs = new Float32Array(totalVertices * 2);
    const alphas = new Float32Array(totalVertices);
    const indices: number[] = [];

    for (let t = 0; t < totalOutgas; t++) {
      const baseV = t * vCountPerTail;
      for (let s = 0; s < OUTGAS_SEGMENTS; s++) {
        const i0 = baseV + s * 2;
        const i1 = baseV + s * 2 + 1;
        const i2 = baseV + (s + 1) * 2;
        const i3 = baseV + (s + 1) * 2 + 1;
        indices.push(i0, i1, i2);
        indices.push(i1, i3, i2);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geom.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    geom.setIndex(indices);
    return geom;
  }, []);

  // Pre-allocated comet head core glow sprite geometry (5 points)
  const glowGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(MAX_COMET_POOL * 3);
    const sizes = new Float32Array(MAX_COMET_POOL);
    const alphas = new Float32Array(MAX_COMET_POOL);

    for (let i = 0; i < MAX_COMET_POOL; i++) {
      positions[i * 3 + 0] = 999;
      positions[i * 3 + 1] = 999;
      positions[i * 3 + 2] = 999;
      sizes[i] = 24.0;
      alphas[i] = 0.0;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    return geom;
  }, []);

  // Shared rock shader material
  const rockMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ROCK_VERTEX_SHADER,
      fragmentShader: ROCK_FRAGMENT_SHADER,
      uniforms: {
        uCameraPos: { value: new THREE.Vector3(0, 0, 7) },
        uPlanetPos: { value: new THREE.Vector3(0, 0, 0) },
        uLightGain: { value: 1.0 },
        uGreenMix: { value: 0.60 },
        uKeyStarDir: { value: new THREE.Vector3(0.5, 0.8, 0.3).normalize() },
        uTextZoneAtten: { value: 1.0 },
      },
      depthTest: true,
      depthWrite: true,
    });
  }, []);

  // Shared tail materials
  const tailIonMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: TAIL_VERTEX_SHADER,
      fragmentShader: TAIL_FRAGMENT_SHADER,
      uniforms: {
        uTailColor: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.tailIon) },
        uBaseAlpha: { value: 0.25 },
        uBoost: { value: 1.0 },
        uTextZoneAlpha: { value: 1.0 },
        uTime: { value: 0 },
        uIsIon: { value: 1.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  const tailDustMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: TAIL_VERTEX_SHADER,
      fragmentShader: TAIL_FRAGMENT_SHADER,
      uniforms: {
        uTailColor: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.tailDust) },
        uBaseAlpha: { value: 0.18 },
        uBoost: { value: 1.0 },
        uTextZoneAlpha: { value: 1.0 },
        uTime: { value: 0 },
        uIsIon: { value: 0.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  const glowMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GLOW_VERTEX_SHADER,
      fragmentShader: GLOW_FRAGMENT_SHADER,
      uniforms: {
        uGlowColor: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.starGreen) },
        uPixelRatio: { value: 1.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  // Pre-allocated comet pool (5 comets maximum)
  const cometsRef = useRef<CometState[]>([]);
  if (cometsRef.current.length === 0) {
    for (let c = 0; c < MAX_COMET_POOL; c++) {
      const history: THREE.Vector3[] = [];
      for (let h = 0; h < TAIL_SEGMENTS + 1; h++) {
        history.push(new THREE.Vector3(999, 999, 999));
      }
      cometsRef.current.push({
        active: false,
        pos: new THREE.Vector3(999, 999, 999),
        vel: new THREE.Vector3(0, 0, 0),
        speed: 1.0,
        progress: 0,
        duration: 8.0,
        zDepth: -15,
        boostTimer: 0,
        headHistory: history,
        historyCount: 0,
      });
    }
  }

  // Pre-allocated asteroid instances state (36 total)
  const asteroidsRef = useRef<AsteroidState[]>([]);
  if (asteroidsRef.current.length === 0) {
    const list: AsteroidState[] = [];
    // 30 mid-field asteroids spread z in [-6.0, -60.0]
    for (let i = 0; i < 30; i++) {
      const seed = i * 17 + 101;
      const angle = (i / 30) * Math.PI * 2 + Math.sin(seed);
      const radX = 9 + (Math.sin(seed * 1.5) * 0.5 + 0.5) * 22;
      const radY = 6 + (Math.cos(seed * 1.8) * 0.5 + 0.5) * 14;
      const z = -6.0 - (i / 29) * 54.0;
      const sizeVal = 0.04 + (Math.sin(seed * 2.3) * 0.5 + 0.5) * 0.22;
      const tumbleSpeed = 0.02 + (Math.cos(seed * 3.1) * 0.5 + 0.5) * 0.12;
      const axis = new THREE.Vector3(
        Math.sin(seed),
        Math.cos(seed * 1.3),
        Math.sin(seed * 2.7)
      ).normalize();

      list.push({
        baseX: Math.cos(angle) * radX,
        baseY: Math.sin(angle) * radY,
        baseZ: z,
        size: sizeVal,
        rotAxis: axis,
        rotSpeed: tumbleSpeed,
        rotAngle: Math.sin(seed) * Math.PI,
        isNearField: false,
        parallax: 0.6 + 0.4 * ((z + 60.0) / 54.0),
        velX: (Math.sin(seed * 4.1) * 0.5) * 0.35,
        velY: (Math.cos(seed * 3.7) * 0.5) * 0.25,
      });
    }

    // 6 near-field (L5) asteroids drifting past peripheral screen edges (z in [-18.0, -4.0])
    // Wide lateral radius (|X| >= 10.0 or |Y| >= 4.0) ensures rocks NEVER block planet or hero content
    for (let i = 0; i < 6; i++) {
      const seed = i * 43 + 701;
      const sideX = i % 2 === 0 ? 1 : -1;
      const x = sideX * (10.5 + (Math.sin(seed) * 0.5 + 0.5) * 4.0);
      const y = (i < 3 ? 1 : -1) * (3.8 + (Math.cos(seed * 1.7) * 0.5 + 0.5) * 3.0);
      const z = -18.0 + (i / 5) * 14.0;
      const sizeVal = 0.08 + (Math.sin(seed * 2.1) * 0.5 + 0.5) * 0.08;
      const axis = new THREE.Vector3(Math.cos(seed), Math.sin(seed * 1.4), 0.5).normalize();

      list.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        size: sizeVal,
        rotAxis: axis,
        rotSpeed: 0.03 + (Math.sin(seed) * 0.5 + 0.5) * 0.05,
        rotAngle: i * 1.2,
        isNearField: true,
        parallax: 1.45 + (i / 5) * 0.35,
        velX: sideX * 0.15,
        velY: (Math.sin(seed * 1.9) * 0.5) * 0.18,
      });
    }
    asteroidsRef.current = list;
  }

  // Chapter tracking for glide spawn trigger
  const lastChapterIndexRef = useRef(0);
  const timeSinceLastSpawnRef = useRef(0);
  const hoveredCometIdxRef = useRef(-1);

  const groupRef = useRef<THREE.Group>(null);

  // Function to spawn a comet conforming to all PROMPT.md §4 & Phase 6 rules
  const spawnComet = (force: boolean = false, isSlow: boolean = false) => {
    const tier = qualityManager.getActiveTier();
    const spec = qualityManager.getTierSpec(tier);
    const maxActive = spec.cometCount;
    if (maxActive <= 0) return;

    // Find first inactive comet slot
    const slot = cometsRef.current.slice(0, maxActive).find((c) => !c.active);
    if (!slot) return;

    // Trajectory generation: diagonal entry from an edge (extra slow for 8s idle life)
    const duration = isSlow ? 15.0 + Math.random() * 3.5 : 7.0 + Math.random() * 4.5;
    const zDepth = -8.0 - Math.random() * 24.0; // Depth z in [-8, -32]

    // Calculate frustum dimensions at depth
    const dist = 7 - zDepth;
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const halfH = dist * Math.tan(fovRad / 2);
    const aspect = size.width / Math.max(1, size.height);
    const halfW = halfH * aspect;

    // Pick entry edge (0 = top-left to bottom-right, 1 = right to left-down)
    const side = Math.random() > 0.5 ? 1 : -1;
    const startX = -side * (halfW + 4.0);
    const startY = halfH * (0.4 + Math.random() * 0.6);
    const endX = side * (halfW + 4.0);
    const endY = -halfH * (0.4 + Math.random() * 0.6);

    // Planet center in world coordinates
    const stage = getInterpolatedStage(scrollDirector.state.currentScroll, size.width < 768);
    const planetX = (stage.cx - 0.5) * (2 * 7 * Math.tan(fovRad / 2) * aspect);
    const planetY = (0.5 - stage.cy) * (2 * 7 * Math.tan(fovRad / 2));
    const planetR = 1.6; // Stage planet world radius approx

    // Rule: Never cross planet closer than 1.2 radii
    _vA.set(startX, startY, 0);
    _vB.set(endX, endY, 0);
    _vC.set(planetX, planetY, 0);
    const lineSeg = _vB.clone().sub(_vA);
    const lenSq = lineSeg.lengthSq();
    const t = Math.max(0, Math.min(1, _vC.clone().sub(_vA).dot(lineSeg) / Math.max(0.001, lenSq)));
    const closestPoint = _vA.clone().add(lineSeg.multiplyScalar(t));
    const distToPlanet = closestPoint.distanceTo(_vC);

    // If trajectory passes closer than 1.2R, shift vertical offset
    let adjustedStartY = startY;
    let adjustedEndY = endY;
    if (distToPlanet < planetR * 1.25) {
      const shift = (planetR * 1.35) * (startY > planetY ? 1.0 : -1.0);
      adjustedStartY += shift;
      adjustedEndY += shift;
    }

    slot.active = true;
    slot.progress = 0;
    slot.duration = duration;
    slot.zDepth = zDepth;
    slot.boostTimer = 0;
    slot.pos.set(startX, adjustedStartY, zDepth);
    slot.vel.set((endX - startX) / duration, (adjustedEndY - adjustedStartY) / duration, 0);
    slot.speed = slot.vel.length();
    slot.historyCount = 0;

    for (let h = 0; h < TAIL_SEGMENTS + 1; h++) {
      slot.headHistory[h].copy(slot.pos);
    }
  };

  // Expose spawnComet and spawnSlowComet on QA bridge
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: {
          space?: {
            spawnComet?: (force?: boolean, isSlow?: boolean) => void;
            spawnSlowComet?: () => void;
            triggerIdleComet?: () => void;
            cometCount?: number;
          };
        };
      };
      if (imprintWin.__imprint?.space) {
        imprintWin.__imprint.space.spawnComet = (force?: boolean, isSlow?: boolean) => spawnComet(force ?? true, isSlow ?? false);
        imprintWin.__imprint.space.spawnSlowComet = () => spawnComet(true, true);
        imprintWin.__imprint.space.triggerIdleComet = () => spawnComet(true, true);
      }
    }
  }, []);

  // Hover and click interaction listener for cursor label 'EXPLORE' & 0.8s tail boost
  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      const tier = qualityManager.getActiveTier();
      const spec = qualityManager.getTierSpec(tier);
      const activeComets = cometsRef.current.slice(0, spec.cometCount).filter((c) => c.active);

      let foundIdx = -1;
      const pxX = e.clientX;
      const pxY = e.clientY;

      for (let i = 0; i < activeComets.length; i++) {
        const c = activeComets[i];
        _vProj.copy(c.pos).project(camera);
        const screenX = (_vProj.x * 0.5 + 0.5) * window.innerWidth;
        const screenY = (-_vProj.y * 0.5 + 0.5) * window.innerHeight;

        const d = Math.hypot(pxX - screenX, pxY - screenY);
        if (d <= 24) {
          foundIdx = i;
          break;
        }
      }

      if (foundIdx !== -1) {
        hoveredCometIdxRef.current = foundIdx;
        scrollDirector.setCursor('EXPLORE', true);
      } else if (hoveredCometIdxRef.current !== -1) {
        hoveredCometIdxRef.current = -1;
        scrollDirector.setCursor('', false);
      }
    };

    const handleClick = () => {
      if (hoveredCometIdxRef.current !== -1) {
        const c = cometsRef.current[hoveredCometIdxRef.current];
        if (c && c.active) {
          c.boostTimer = 0.8; // Brief 0.8s boost
        }
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('click', handleClick);
    };
  }, [camera]);

  useFrame((state, delta) => {
    const tier = qualityManager.getActiveTier();
    if (tier === 0) return; // Tier 0 static: no rocks, no comets

    const spec = qualityManager.getTierSpec(tier);
    const { currentScroll, mouseX, mouseY, footerProgress } = scrollDirector.state;
    const isMobile = size.width < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    // Idle life check: after 8s idle, trigger one extra slow comet (once per session)
    const idleUpdate = idleLifeManager.update();
    if (idleUpdate.triggerSlowComet) {
      spawnComet(true, true);
    }

    // Pointer parallax shift for asteroids/comets (depthFactor 0.80) with shared damp helper
    if (groupRef.current) {
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L4_ASTEROIDS,
        size.height
      );
      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, pShiftX, 5.0, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, pShiftY, 5.0, delta);
    }

    const elapsed = state.clock.getElapsedTime();
    const spaceZ = SPACE_TRAVEL * currentScroll;
    const driftX = Math.sin(elapsed * 0.02) * 1.5;

    // Update rock shader uniforms
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const H = 2 * 7 * Math.tan(fovRad / 2);
    const aspect = size.width / Math.max(1, size.height);
    const W = H * aspect;
    const planetX = (stage.cx - 0.5) * W;
    const planetY = (0.5 - stage.cy) * H;

    rockMaterial.uniforms.uCameraPos.value.copy(camera.position);
    rockMaterial.uniforms.uPlanetPos.value.set(planetX, planetY, 0.0);
    rockMaterial.uniforms.uLightGain.value = stage.space.lightGain;
    rockMaterial.uniforms.uGreenMix.value = stage.space.greenMix;

    // 1. Update Asteroids instanced matrices
    const maxRocks = isMobile ? Math.min(18, spec.asteroidCount) : spec.asteroidCount;
    const rocksPerVariant = Math.ceil(maxRocks / 6);

    // Keep world positions for outgassing tails
    const outgasPositions: THREE.Vector3[] = [];

    for (let k = 0; k < 6; k++) {
      const mesh = instancedMeshRefs.current[k];
      if (!mesh) continue;

      let instanceIdx = 0;
      for (let r = 0; r < rocksPerVariant; r++) {
        const globalIdx = k * rocksPerVariant + r;
        if (globalIdx >= maxRocks) break;

        const ast = asteroidsRef.current[globalIdx];
        if (!ast) continue;

        // Tumble rotation
        ast.rotAngle += ast.rotSpeed * delta;
        _quat.setFromAxisAngle(ast.rotAxis, ast.rotAngle);

        // Continuous smooth forward traversal across full depth span (72.5 units)
        const Z_MIN = -64.0;
        const DEPTH_SPAN = 72.5;

        const rawZ = ast.baseZ + spaceZ * ast.parallax;
        const z = Z_MIN + (((rawZ - Z_MIN) % DEPTH_SPAN + DEPTH_SPAN) % DEPTH_SPAN);

        // Smooth continuous drift without snapping
        let x = ast.baseX + driftX * 0.35 + ast.velX + Math.sin(elapsed * 0.08 + globalIdx * 1.3) * 0.35;
        let y = ast.baseY + ast.velY + Math.cos(elapsed * 0.07 + globalIdx * 1.1) * 0.25;

        if (ast.isNearField) {
          x += -(mouseX || 0) * 0.22;
          y += (mouseY || 0) * 0.16;
        } else {
          x += -(mouseX || 0) * 0.10;
          y += (mouseY || 0) * 0.06;
        }

        // Taper scale as rock nears/passes camera plane (z > 5.5 to 8.5) or deep fog (z < -56.0)
        let rockScale = ast.size;
        if (z > 5.5) {
          rockScale *= Math.max(0.0, 1.0 - (z - 5.5) / 2.5);
        } else if (z < -56.0) {
          rockScale *= Math.max(0.1, (z - Z_MIN) / 8.0);
        }

        _vA.set(x, y, z);
        if (OUTGAS_ROCK_INDICES.includes(globalIdx)) {
          outgasPositions.push(_vA.clone());
        }

        _scale.setScalar(rockScale);
        _mat.compose(_vA, _quat, _scale);
        mesh.setMatrixAt(instanceIdx, _mat);
        instanceIdx++;
      }

      mesh.count = instanceIdx;
      mesh.instanceMatrix.needsUpdate = true;
    }

    // 2. Update Outgassing tails on 5 asteroids
    const outgasPosAttr = outgasGeometry.getAttribute('position') as THREE.BufferAttribute;
    const outgasUvAttr = outgasGeometry.getAttribute('uv') as THREE.BufferAttribute;
    const outgasAlphaAttr = outgasGeometry.getAttribute('alpha') as THREE.BufferAttribute;
    const starDir = _vC.set(-0.7, 0.7, 0.2).normalize();
    const vCountPerTail = (OUTGAS_SEGMENTS + 1) * 2;

    outgasPositions.forEach((rockPos, tIdx) => {
      const baseV = tIdx * vCountPerTail;
      const tailLen = 1.1;
      const tailW = 0.07;
      _vA.subVectors(camera.position, rockPos).normalize();

      for (let s = 0; s <= OUTGAS_SEGMENTS; s++) {
        const frac = s / OUTGAS_SEGMENTS;
        const v0 = baseV + s * 2;
        const v1 = baseV + s * 2 + 1;

        const pCenter = _vB.copy(rockPos).addScaledVector(starDir, frac * tailLen);
        const cross = _vProj.crossVectors(starDir, _vA).normalize().multiplyScalar(tailW * (1.0 + frac * 1.5));

        outgasPosAttr.setXYZ(v0, pCenter.x - cross.x, pCenter.y - cross.y, pCenter.z - cross.z);
        outgasPosAttr.setXYZ(v1, pCenter.x + cross.x, pCenter.y + cross.y, pCenter.z + cross.z);
        outgasUvAttr.setXY(v0, 0.0, frac);
        outgasUvAttr.setXY(v1, 1.0, frac);
        outgasAlphaAttr.setX(v0, (1.0 - frac * frac) * 0.55);
        outgasAlphaAttr.setX(v1, (1.0 - frac * frac) * 0.55);
      }
    });

    outgasPosAttr.needsUpdate = true;
    outgasUvAttr.needsUpdate = true;
    outgasAlphaAttr.needsUpdate = true;
    outgasGeometry.setDrawRange(0, outgasPositions.length * OUTGAS_SEGMENTS * 6);

    // 3. Comet Spawning: Poisson process + chapter glide trigger
    timeSinceLastSpawnRef.current += delta;
    const cometsPerSec = stage.space.cometsPerMin / 60.0;
    const spawnChance = cometsPerSec * delta;

    if (stage.activeChapterIndex !== lastChapterIndexRef.current) {
      lastChapterIndexRef.current = stage.activeChapterIndex;
      spawnComet(true);
    } else if (Math.random() < spawnChance && timeSinceLastSpawnRef.current > 4.0) {
      timeSinceLastSpawnRef.current = 0;
      spawnComet(false);
    }

    // 4. Update Comets, Heads, Core Glow & Tail Ribbons
    let activeCometCount = 0;
    const maxActiveComets = spec.cometCount;

    tailIonMaterial.uniforms.uTime.value = elapsed;
    tailDustMaterial.uniforms.uTime.value = elapsed;
    glowMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2.0);

    const glowPosAttr = glowGeometry.getAttribute('position') as THREE.BufferAttribute;
    const glowAlphaAttr = glowGeometry.getAttribute('aAlpha') as THREE.BufferAttribute;
    const glowSizeAttr = glowGeometry.getAttribute('aSize') as THREE.BufferAttribute;

    const cometHeadMesh = cometHeadMeshRef.current;

    for (let c = 0; c < maxActiveComets; c++) {
      const comet = cometsRef.current[c];
      const geomPair = tailGeometries[c];
      if (!comet || !geomPair) continue;

      if (!comet.active) {
        geomPair.ion.setDrawRange(0, 0);
        geomPair.dust.setDrawRange(0, 0);
        glowAlphaAttr.setX(c, 0.0);
        glowPosAttr.setXYZ(c, 999, 999, 999);
        if (cometHeadMesh) {
          _mat.makeScale(0, 0, 0);
          cometHeadMesh.setMatrixAt(c, _mat);
        }
        continue;
      }

      activeCometCount++;
      comet.progress += delta / comet.duration;
      if (comet.progress >= 1.0) {
        comet.active = false;
        continue;
      }

      // Step comet position along velocity
      comet.pos.addScaledVector(comet.vel, delta);
      if (comet.boostTimer > 0) {
        comet.boostTimer = Math.max(0, comet.boostTimer - delta);
      }

      // Shift ring buffer of past positions
      for (let h = TAIL_SEGMENTS; h > 0; h--) {
        comet.headHistory[h].copy(comet.headHistory[h - 1]);
      }
      comet.headHistory[0].copy(comet.pos);
      comet.historyCount = Math.min(TAIL_SEGMENTS + 1, comet.historyCount + 1);

      // Check text-zone attenuation: alpha drops to 12% in text zone
      _vProj.copy(comet.pos).project(camera);
      const screenUvX = _vProj.x * 0.5 + 0.5;
      const inTextZone = screenUvX >= stage.textZone[0] && screenUvX <= stage.textZone[1];
      const textZoneAlpha = inTextZone ? 0.12 : 1.0;
      const boostVal = comet.boostTimer > 0 ? 1.9 : 1.0;

      // Update comet head rock instance
      if (cometHeadMesh) {
        _vA.copy(comet.pos);
        _scale.setScalar(0.14);
        _quat.set(0, 0, 0, 1);
        _mat.compose(_vA, _quat, _scale);
        cometHeadMesh.setMatrixAt(c, _mat);
      }

      // Update comet head core glow sprite
      glowPosAttr.setXYZ(c, comet.pos.x, comet.pos.y, comet.pos.z);
      glowAlphaAttr.setX(c, textZoneAlpha * (comet.boostTimer > 0 ? 1.4 : 1.0));
      glowSizeAttr.setX(c, comet.boostTimer > 0 ? 32.0 : 22.0);

      // Update Ion Tail Ribbon (thin, straight, length 5-8 units)
      const ionPosAttr = geomPair.ion.getAttribute('position') as THREE.BufferAttribute;
      const ionUvAttr = geomPair.ion.getAttribute('uv') as THREE.BufferAttribute;
      const ionAlphaAttr = geomPair.ion.getAttribute('alpha') as THREE.BufferAttribute;

      const dustPosAttr = geomPair.dust.getAttribute('position') as THREE.BufferAttribute;
      const dustUvAttr = geomPair.dust.getAttribute('uv') as THREE.BufferAttribute;
      const dustAlphaAttr = geomPair.dust.getAttribute('alpha') as THREE.BufferAttribute;

      const ionLength = 6.8;
      const ionWidth = 0.09;
      const dustLength = ionLength * 0.60;
      const dustWidth = 0.22;

      _vA.subVectors(camera.position, comet.pos).normalize();

      for (let s = 0; s <= TAIL_SEGMENTS; s++) {
        const frac = s / TAIL_SEGMENTS;
        const vIdx0 = s * 2;
        const vIdx1 = s * 2 + 1;

        // Ion tail: straight ribbon pointing away from starDir
        const pIonCenter = _vB.copy(comet.pos).addScaledVector(starDir, frac * ionLength);
        const crossIon = _vProj.crossVectors(starDir, _vA).normalize().multiplyScalar(ionWidth * (1.0 + frac * 0.8));

        ionPosAttr.setXYZ(vIdx0, pIonCenter.x - crossIon.x, pIonCenter.y - crossIon.y, pIonCenter.z - crossIon.z);
        ionPosAttr.setXYZ(vIdx1, pIonCenter.x + crossIon.x, pIonCenter.y + crossIon.y, pIonCenter.z + crossIon.z);
        ionUvAttr.setXY(vIdx0, 0.0, frac);
        ionUvAttr.setXY(vIdx1, 1.0, frac);
        ionAlphaAttr.setX(vIdx0, (1.0 - frac * frac) * textZoneAlpha * boostVal);
        ionAlphaAttr.setX(vIdx1, (1.0 - frac * frac) * textZoneAlpha * boostVal);

        // Dust tail: curved ribbon following past history with quadratic Bezier curvature
        const histIdx = Math.min(s, comet.historyCount - 1);
        const pDustCenter = _vB.copy(comet.headHistory[histIdx]);
        pDustCenter.addScaledVector(comet.vel, -frac * 0.35);

        const tangent = s === 0 ? starDir : _vProj.subVectors(comet.headHistory[Math.max(0, s - 1)], comet.headHistory[s]).normalize();
        const crossDust = _vProj.crossVectors(tangent, _vA).normalize().multiplyScalar(dustWidth * (1.0 + frac * 1.8));

        dustPosAttr.setXYZ(vIdx0, pDustCenter.x - crossDust.x, pDustCenter.y - crossDust.y, pDustCenter.z - crossDust.z);
        dustPosAttr.setXYZ(vIdx1, pDustCenter.x + crossDust.x, pDustCenter.y + crossDust.y, pDustCenter.z + crossDust.z);
        dustUvAttr.setXY(vIdx0, 0.0, frac);
        dustUvAttr.setXY(vIdx1, 1.0, frac);
        dustAlphaAttr.setX(vIdx0, Math.pow(1.0 - frac, 1.5) * textZoneAlpha * boostVal);
        dustAlphaAttr.setX(vIdx1, Math.pow(1.0 - frac, 1.5) * textZoneAlpha * boostVal);
      }

      ionPosAttr.needsUpdate = true;
      ionUvAttr.needsUpdate = true;
      ionAlphaAttr.needsUpdate = true;
      geomPair.ion.setDrawRange(0, TAIL_SEGMENTS * 6);

      dustPosAttr.needsUpdate = true;
      dustUvAttr.needsUpdate = true;
      dustAlphaAttr.needsUpdate = true;
      geomPair.dust.setDrawRange(0, TAIL_SEGMENTS * 6);
    }

    if (cometHeadMesh) {
      cometHeadMesh.count = maxActiveComets;
      cometHeadMesh.instanceMatrix.needsUpdate = true;
    }

    glowPosAttr.needsUpdate = true;
    glowAlphaAttr.needsUpdate = true;
    glowSizeAttr.needsUpdate = true;

    // Update active comet count on QA bridge
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: { space?: { cometCount?: number } };
      };
      if (imprintWin.__imprint?.space) {
        imprintWin.__imprint.space.cometCount = activeCometCount;
      }
    }
  });

  const tier = qualityManager.getActiveTier();
  if (tier === 0) return null;

  return (
    <group ref={groupRef} renderOrder={-40}>
      {/* 6 Instanced Rocks (36 rocks total across 6 geometries) */}
      {rockGeometries.map((geom, k) => (
        <instancedMesh
          key={k}
          ref={(el) => {
            instancedMeshRefs.current[k] = el;
          }}
          args={[geom, rockMaterial, 12]}
          renderOrder={-40}
        />
      ))}

      {/* Comet Head Rock Instances (5 maximum) */}
      <instancedMesh
        ref={cometHeadMeshRef}
        args={[rockGeometries[0], rockMaterial, MAX_COMET_POOL]}
        renderOrder={-36}
      />

      {/* Comet Head Core Glow Sprites (<= 3% viewport height) */}
      <points geometry={glowGeometry} material={glowMaterial} renderOrder={-34} />

      {/* Comet Tails (5 maximum, Ion and Dust ribbons) */}
      {tailGeometries.map((pair, c) => (
        <group key={`tail-${c}`} renderOrder={-35}>
          <mesh geometry={pair.ion} material={tailIonMaterial} />
          <mesh geometry={pair.dust} material={tailDustMaterial} />
        </group>
      ))}

      {/* Outgassing Tails on 5 Asteroids */}
      <mesh geometry={outgasGeometry} material={tailDustMaterial} renderOrder={-38} />
    </group>
  );
}
