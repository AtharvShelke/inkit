'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { noise3DGenerator } from './noise3d';
import { blueNoiseGenerator } from './blueNoise';
import { gpuTimer } from './gpuTimer';
import { qualityManager } from './quality';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
  isForcedColors,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage, CAMERA_FOV } from '../stage';
import { satelliteWorldPositions } from '../Satellites';
import { idleLifeManager } from './idleLife';
import { spaceBaker } from './bake';

// Fullscreen quad vertex shader for offscreen passes
const QUAD_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Raymarching fragment shader (WebGL2 / GLSL 3.00 es)
const RAYMARCH_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  precision highp sampler3D;

  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler3D uNoise3D;
  uniform sampler2D uBlueNoise;
  uniform float uTime;
  uniform float uFrameCount;
  uniform vec2 uResolution;
  uniform vec3 uCameraPosition;
  uniform mat4 uCameraWorldMatrix;
  uniform float uFov;
  uniform float uAspect;

  uniform float uSpaceZ;
  uniform float uDriftX;
  uniform float uRoll;

  uniform vec3 uPlanetPos;
  uniform float uLightGain;
  uniform float uGreenMix;
  uniform float uDensity;
  uniform vec2 uTextZone;
  uniform int uTier;
  uniform int uSteps;

  uniform vec3 uCursorPos;
  uniform float uCursorIntensity;

  uniform vec3 uSatPos[4];
  uniform vec3 uSatColor[4];

  uniform vec3 uSpaceVoid;
  uniform vec3 uDustDark;
  uniform vec3 uDustMid;
  uniform vec3 uDustLit;
  uniform vec3 uDustLitClamp;

  // Ray-AABB intersection test for volume bounding box
  bool intersectAABB(vec3 ro, vec3 rd, vec3 minB, vec3 maxB, out float tNear, out float tFar) {
    vec3 invD = 1.0 / rd;
    vec3 t0 = (minB - ro) * invD;
    vec3 t1 = (maxB - ro) * invD;
    vec3 tMin = min(t0, t1);
    vec3 tMax = max(t0, t1);
    tNear = max(max(tMin.x, tMin.y), tMin.z);
    tFar = min(min(tMax.x, tMax.y), tMax.z);
    return tFar > max(tNear, 0.0);
  }

  void main() {
    vec2 ndc = vUv * 2.0 - 1.0;
    float tanHalfFov = tan(radians(uFov * 0.5));
    vec3 rayDirView = normalize(vec3(ndc.x * uAspect * tanHalfFov, ndc.y * tanHalfFov, -1.0));
    vec3 rayDir = normalize(mat3(uCameraWorldMatrix) * rayDirView);
    vec3 rayOrigin = uCameraPosition;

    // Volume bounding box in world space behind planet: [-40, 40] x [-24, 24] x [-65, -2]
    vec3 volMin = vec3(-40.0, -24.0, -65.0);
    vec3 volMax = vec3(40.0, 24.0, -2.0);

    float tNear, tFar;
    if (!intersectAABB(rayOrigin, rayDir, volMin, volMax, tNear, tFar)) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    tNear = max(tNear, 0.1);
    float totalDist = tFar - tNear;
    if (totalDist <= 0.0) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    int steps = clamp(uSteps, 8, 32);
    float stepLength = totalDist / float(steps);

    // Blue noise jitter with golden-ratio frame offset to decorrelate spatial banding
    vec2 blueNoiseUv = gl_FragCoord.xy / 64.0;
    float jitter = fract(texture(uBlueNoise, blueNoiseUv).r + uFrameCount * 0.6180339887);
    float t = tNear + jitter * stepLength;

    // Text zone attenuation: 1 - 0.65 * mask with 8% smooth transitions
    float edge = 0.08;
    float maskX = smoothstep(uTextZone.x - edge, uTextZone.x, vUv.x) * (1.0 - smoothstep(uTextZone.y, uTextZone.y + edge, vUv.x));
    float textAttenuation = 1.0 - 0.65 * maskX;

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;

    // Planet light parameters
    vec3 planetColor = mix(vec3(0.133, 0.663, 0.635), vec3(0.396, 0.863, 0.816), clamp(uGreenMix, 0.0, 1.0)) * uLightGain;
    float gHG = 0.35;
    float g2 = gHG * gHG;

    // Slow roll rotation matrix
    float cr = cos(uRoll);
    float sr = sin(uRoll);
    mat2 rollMat = mat2(cr, -sr, sr, cr);

    for (int i = 0; i < 32; i++) {
      if (i >= steps || transmittance < 0.02) break;

      vec3 p = rayOrigin + rayDir * t;

      // Transform sample point into noise coordinates
      vec3 pSample = p;
      pSample.z += uSpaceZ * 0.25;
      pSample.x += uDriftX;
      pSample.xy = rollMat * pSample.xy;

      vec3 uvw = pSample * 0.035;

      // Domain warp from B channel
      vec4 nSample1 = texture(uNoise3D, uvw);
      vec3 warpedUvw = uvw + (nSample1.bbb - 0.5) * 0.18;
      vec4 nSample = texture(uNoise3D, warpedUvw);

      // Cloud density: R channel (Perlin-Worley) eroded by G channel (Worley FBM)
      float rawDensity = max(0.0, nSample.r - (1.0 - nSample.g) * 0.38);
      // Planet spatial exclusion zone: prevents volumetric cloud/haze from covering or wrapping the 3D logo
      float distPlanetXY = length(p.xy - uPlanetPos.xy);
      float planetExclusion = smoothstep(1.5, 3.8, distPlanetXY);
      float density = smoothstep(0.16, 0.74, rawDensity) * nSample.a * uDensity * textAttenuation * planetExclusion;

      if (density > 0.001) {
        // 1. Primary emitter: The Planet
        vec3 toPlanet = uPlanetPos - p;
        float distPlanet = length(toPlanet);
        vec3 dirPlanet = toPlanet / max(0.001, distPlanet);

        float cosTheta = dot(rayDir, dirPlanet);
        float phase = (1.0 - g2) / (4.0 * 3.14159265 * pow(1.0 + g2 - 2.0 * gHG * cosTheta, 1.5));
        float falloff = 1.0 / (1.0 + 0.035 * distPlanet * distPlanet);

        // Self-shadowing
        float lightAtten = 1.0;
        if (uTier == 3) {
          float shadowTau = 0.0;
          float stepL = min(distPlanet, 9.0) / 3.0;
          for (int s = 1; s <= 3; s++) {
            vec3 pL = p + dirPlanet * (float(s) * stepL);
            vec3 uvwL = (pL + vec3(uDriftX, 0.0, uSpaceZ * 0.25)) * 0.035;
            uvwL.xy = rollMat * uvwL.xy;
            vec4 nL = texture(uNoise3D, uvwL);
            float dL = max(0.0, nL.r - (1.0 - nL.g) * 0.38) * nL.a * uDensity;
            shadowTau += dL * stepL * 0.75;
          }
          lightAtten = exp(-shadowTau);
        } else {
          // Tier 2: Density gradient lighting approximation
          lightAtten = clamp(1.0 - density * 0.7, 0.25, 1.0);
        }

        vec3 planetLight = phase * planetColor * falloff * lightAtten;

        // 2. Fixed cool key stars
        vec3 keyStar1Pos = vec3(14.0, 8.0, -30.0);
        float dKey1 = length(keyStar1Pos - p);
        vec3 keyStar1 = vec3(0.86, 0.91, 0.94) * (0.035 / (1.0 + 0.06 * dKey1 * dKey1));

        vec3 keyStar2Pos = vec3(-18.0, -10.0, -45.0);
        float dKey2 = length(keyStar2Pos - p);
        vec3 keyStar2 = vec3(0.86, 0.91, 0.94) * (0.025 / (1.0 + 0.06 * dKey2 * dKey2));

        // 3. Cursor star point light
        float distCursor = length(uCursorPos - p);
        vec3 cursorLight = vec3(0.86, 0.95, 0.92) * (uCursorIntensity / (1.0 + 0.33 * distCursor * distCursor));

        // 4. Satellites' point lights tint nearby dust (<= 4% each)
        vec3 satLight = vec3(0.0);
        for (int s = 0; s < 4; s++) {
          float distSat = length(uSatPos[s] - p);
          float satFalloff = 0.04 / (1.0 + 0.65 * distSat * distSat);
          satLight += uSatColor[s] * satFalloff;
        }

        // Ambient deep space background term
        vec3 ambient = vec3(0.003, 0.007, 0.006);
        vec3 totalLight = planetLight + keyStar1 + keyStar2 + cursorLight + satLight + ambient;

        // In-scatter emission ramp: dust-mid -> dust-lit
        float lightMagnitude = length(totalLight);
        vec3 emission = mix(uDustMid, uDustLit, clamp(lightMagnitude * 4.5, 0.0, 1.0)) * totalLight;

        // Beer-Lambert step accumulation
        vec3 stepScattering = emission * density * stepLength;
        accumColor += transmittance * stepScattering;
        transmittance *= exp(-density * stepLength * 0.65);
      }

      t += stepLength;
    }

    vec3 finalColor = uSpaceVoid + accumColor;

    // Enforce palette clamp and relative luminance limits on in-scatter emission
    accumColor = min(accumColor, uDustLitClamp);
    float lum = dot(accumColor, vec3(0.2126, 0.7152, 0.0722));
    if (lum > 0.06) {
      accumColor *= (0.06 / lum);
    }
    if (maskX > 0.01) {
      float maxLumText = mix(0.06, 0.038, maskX);
      if (lum > maxLumText) {
        accumColor *= (maxLumText / lum);
      }
    }

    fragColor = vec4(accumColor, transmittance);
  }
`;

// Temporal accumulation fragment shader (WebGL2 / GLSL 3.00 es)
const ACCUM_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler2D uCurrentTexture;
  uniform sampler2D uPreviousTexture;
  uniform vec2 uReprojectionOffset;
  uniform float uHistoryWeight;
  uniform float uResetHistory;

  void main() {
    vec4 currentSample = texture(uCurrentTexture, vUv);
    vec2 reprojectedUv = vUv + uReprojectionOffset;

    if (uResetHistory > 0.5 || reprojectedUv.x < 0.0 || reprojectedUv.x > 1.0 || reprojectedUv.y < 0.0 || reprojectedUv.y > 1.0) {
      fragColor = currentSample;
      return;
    }

    vec4 prevSample = texture(uPreviousTexture, reprojectedUv);
    fragColor = mix(currentSample, prevSample, clamp(uHistoryWeight, 0.0, 0.95));
  }
`;

// Bilateral upsampling composite fragment shader (WebGL2 / GLSL 3.00 es)
const COMPOSITE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler2D uAccumTexture;
  uniform vec2 uResolution;

  float getLuminance(vec3 col) {
    return dot(col, vec3(0.2126, 0.7152, 0.0722));
  }

  void main() {
    vec2 texelSize = 1.0 / uResolution;

    // 4-tap bilateral filter
    vec2 offsets[4] = vec2[4](
      vec2(-0.5, -0.5) * texelSize,
      vec2(0.5, -0.5) * texelSize,
      vec2(-0.5, 0.5) * texelSize,
      vec2(0.5, 0.5) * texelSize
    );

    vec4 center = texture(uAccumTexture, vUv);
    float centerLum = getLuminance(center.rgb);

    vec4 sum = center;
    float totalWeight = 1.0;

    for (int i = 0; i < 4; i++) {
      vec4 tap = texture(uAccumTexture, vUv + offsets[i]);
      float tapLum = getLuminance(tap.rgb);
      float diff = abs(tapLum - centerLum);
      float weight = exp(-diff * 20.0);
      sum += tap * weight;
      totalWeight += weight;
    }

    vec4 filtered = sum / totalWeight;

    // High-frequency triangular dither to eliminate low-luminance banding
    float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float dither = (noise - 0.5) / 255.0;
    filtered.rgb += vec3(dither);

    fragColor = vec4(filtered.rgb, filtered.a);
  }
`;

// Composite mesh vertex shader in 3D scene
const COMPOSITE_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Tier 1 fallback: 16 depth-sorted slabs shader
const SLAB_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in vec2 uv;
  out vec2 vUv;
  out vec3 vWorldPosition;
  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SLAB_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  precision highp sampler3D;

  in vec2 vUv;
  in vec3 vWorldPosition;
  out vec4 fragColor;

  uniform sampler3D uNoise3D;
  uniform float uSpaceZ;
  uniform float uDriftX;
  uniform vec3 uPlanetPos;
  uniform float uLightGain;
  uniform float uGreenMix;
  uniform float uDensity;
  uniform vec2 uTextZone;
  uniform vec3 uSatPos[4];
  uniform vec3 uSatColor[4];
  uniform vec3 uDustMid;
  uniform vec3 uDustLit;

  void main() {
    vec3 p = vWorldPosition;
    vec3 uvw = (p + vec3(uDriftX, 0.0, uSpaceZ * 0.25)) * 0.035;

    vec4 nSample = texture(uNoise3D, uvw);
    float rawDensity = max(0.0, nSample.r - (1.0 - nSample.g) * 0.38);

    // Text zone attenuation
    float edge = 0.08;
    float maskX = smoothstep(uTextZone.x - edge, uTextZone.x, vUv.x) * (1.0 - smoothstep(uTextZone.y, uTextZone.y + edge, vUv.x));
    float textAtten = 1.0 - 0.65 * maskX;

    // Planet spatial exclusion zone
    float distPlanetXY = length(p.xy - uPlanetPos.xy);
    float planetExclusion = smoothstep(1.5, 3.8, distPlanetXY);
    float density = smoothstep(0.2, 0.7, rawDensity) * nSample.a * uDensity * textAtten * planetExclusion;
    if (density < 0.005) discard;

    // Lighting from planet
    vec3 toPlanet = uPlanetPos - p;
    float distPlanet = length(toPlanet);
    float falloff = 1.0 / (1.0 + 0.035 * distPlanet * distPlanet);
    vec3 planetCol = mix(vec3(0.133, 0.663, 0.635), vec3(0.396, 0.863, 0.816), uGreenMix) * uLightGain;

    // Satellites' point lights tint nearby dust (<= 4% each)
    vec3 satLight = vec3(0.0);
    for (int s = 0; s < 4; s++) {
      float distSat = length(uSatPos[s] - p);
      float satFalloff = 0.04 / (1.0 + 0.65 * distSat * distSat);
      satLight += uSatColor[s] * satFalloff;
    }

    vec3 color = mix(uDustMid, uDustLit, clamp((falloff + length(satLight) * 2.0) * 2.5, 0.0, 1.0)) * (planetCol * falloff + satLight + vec3(0.003, 0.007, 0.006));

    float alpha = density * 0.08;
    fragColor = vec4(color * alpha, alpha);
  }
`;

export function NebulaVolume() {
  const { gl, size, camera } = useThree();

  // Low-resolution offscreen rendering infrastructure
  const quadSceneRef = useRef<THREE.Scene | null>(null);
  const quadCamRef = useRef<THREE.OrthographicCamera | null>(null);
  const quadMeshRef = useRef<THREE.Mesh | null>(null);

  const raymarchTargetRef = useRef<THREE.WebGLRenderTarget | null>(null);
  const accumTargetARef = useRef<THREE.WebGLRenderTarget | null>(null);
  const accumTargetBRef = useRef<THREE.WebGLRenderTarget | null>(null);
  const isAccumAPreviousRef = useRef(false);

  // Materials
  const raymarchMaterialRef = useRef<THREE.RawShaderMaterial | null>(null);
  const accumMaterialRef = useRef<THREE.RawShaderMaterial | null>(null);
  const compositeMaterialRef = useRef<THREE.RawShaderMaterial | null>(null);
  const compositeMeshRef = useRef<THREE.Mesh>(null);

  // State tracking
  const frameCountRef = useRef(0);
  const lastSpaceZRef = useRef(0);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const idleTimeRef = useRef(0);
  const cursorIntensityRef = useRef(0.06);
  const historyWeightRef = useRef(0.90);
  const lastRaymarchTimeRef = useRef(0);
  const lastChapterIndexRef = useRef(0);
  const resetFramesRef = useRef(0);

  // Dummy 1x1x1 3D texture for initial render safety
  const dummy3DTexture = useMemo(() => {
    const data = new Uint8Array([64, 64, 64, 255]);
    const tex = new THREE.Data3DTexture(data, 1, 1, 1);
    tex.format = THREE.RGBAFormat;
    tex.type = THREE.UnsignedByteType;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Initialize offscreen render targets and passes
  useEffect(() => {
    const quadScene = new THREE.Scene();
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeom = new THREE.PlaneGeometry(2, 2);

    const blueNoiseTex = blueNoiseGenerator.getTexture();

    // Raymarch material
    const raymarchMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: RAYMARCH_FRAGMENT_SHADER,
      uniforms: {
        uNoise3D: { value: dummy3DTexture },
        uBlueNoise: { value: blueNoiseTex },
        uTime: { value: 0 },
        uFrameCount: { value: 0 },
        uResolution: { value: new THREE.Vector2(100, 100) },
        uCameraPosition: { value: new THREE.Vector3(0, 0, 7) },
        uCameraWorldMatrix: { value: new THREE.Matrix4() },
        uFov: { value: CAMERA_FOV },
        uAspect: { value: 1.0 },
        uSpaceZ: { value: 0 },
        uDriftX: { value: 0 },
        uRoll: { value: 0 },
        uPlanetPos: { value: new THREE.Vector3(0, 0, 0) },
        uLightGain: { value: 1.0 },
        uGreenMix: { value: 0.60 },
        uDensity: { value: 0.55 },
        uTextZone: { value: new THREE.Vector2(0.52, 0.94) },
        uTier: { value: 3 },
        uSteps: { value: 32 },
        uCursorPos: { value: new THREE.Vector3(0, 0, -5) },
        uCursorIntensity: { value: 0.06 },
        uSatPos: {
          value: [
            new THREE.Vector3(),
            new THREE.Vector3(),
            new THREE.Vector3(),
            new THREE.Vector3(),
          ],
        },
        uSatColor: {
          value: [
            new THREE.Vector3(0.18, 0.58, 0.65), // CX: Teal-cyan
            new THREE.Vector3(0.14, 0.68, 0.60), // Core ERP: Emerald-teal
            new THREE.Vector3(0.20, 0.55, 0.62), // People: Deep teal
            new THREE.Vector3(0.28, 0.64, 0.48), // Data/AI: Mint-teal
          ],
        },
        uSpaceVoid: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.spaceVoid) },
        uDustDark: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustDark) },
        uDustMid: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustMid) },
        uDustLit: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustLit) },
        uDustLitClamp: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustLitClamp) },
      },
      depthTest: false,
      depthWrite: false,
    });

    // Accumulation material
    const accumMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: ACCUM_FRAGMENT_SHADER,
      uniforms: {
        uCurrentTexture: { value: null },
        uPreviousTexture: { value: null },
        uReprojectionOffset: { value: new THREE.Vector2(0, 0) },
        uHistoryWeight: { value: 0.90 },
        uResetHistory: { value: 1.0 },
      },
      depthTest: false,
      depthWrite: false,
    });

    // Bilateral upsampling composite material with radiative transfer blending
    const compositeMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: COMPOSITE_VERTEX_SHADER,
      fragmentShader: COMPOSITE_FRAGMENT_SHADER,
      uniforms: {
        uAccumTexture: { value: null },
        uResolution: { value: new THREE.Vector2(1920, 1080) },
      },
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.SrcAlphaFactor,
      blendEquation: THREE.AddEquation,
    });

    const quadMesh = new THREE.Mesh(quadGeom, raymarchMaterial);
    quadScene.add(quadMesh);

    quadSceneRef.current = quadScene;
    quadCamRef.current = quadCam;
    quadMeshRef.current = quadMesh;
    raymarchMaterialRef.current = raymarchMaterial;
    accumMaterialRef.current = accumMaterial;
    compositeMaterialRef.current = compositeMaterial;

    return () => {
      quadGeom.dispose();
      raymarchMaterial.dispose();
      accumMaterial.dispose();
      compositeMaterial.dispose();
      raymarchTargetRef.current?.dispose();
      accumTargetARef.current?.dispose();
      accumTargetBRef.current?.dispose();
    };
  }, [dummy3DTexture]);

  // Adjust offscreen render targets when size or quality tier scale changes
  useEffect(() => {
    const tier = qualityManager.getActiveTier();
    const isMobile = qualityManager.isMobile();
    const spec = qualityManager.getTierSpec(tier);

    let scale = spec.scale;
    if (isMobile && tier === 2) {
      scale = 0.35;
    }

    const targetW = Math.max(64, Math.floor(size.width * scale));
    const targetH = Math.max(64, Math.floor(size.height * scale));

    const options: THREE.RenderTargetOptions = {
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    };

    raymarchTargetRef.current?.dispose();
    accumTargetARef.current?.dispose();
    accumTargetBRef.current?.dispose();

    raymarchTargetRef.current = new THREE.WebGLRenderTarget(targetW, targetH, options);
    accumTargetARef.current = new THREE.WebGLRenderTarget(targetW, targetH, options);
    accumTargetBRef.current = new THREE.WebGLRenderTarget(targetW, targetH, options);

    resetFramesRef.current = 2;
  }, [size.width, size.height]);

  // Tier 1 slabs: 16 depth-sorted view-aligned slabs
  const slabs = useMemo(() => {
    const list: { z: number; width: number; height: number }[] = [];
    const count = 16;
    const zStart = -60;
    const zEnd = -6;
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const aspect = size.width / Math.max(1, size.height);

    for (let i = 0; i < count; i++) {
      const z = zStart + (i / (count - 1)) * (zEnd - zStart);
      const dist = 7 - z; // Camera at z = 7
      const h = 2 * dist * Math.tan(fovRad / 2) * 1.15;
      const w = h * aspect * 1.15;
      list.push({ z, width: w, height: h });
    }
    return list;
  }, [size.width, size.height]);

  const slabMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SLAB_VERTEX_SHADER,
      fragmentShader: SLAB_FRAGMENT_SHADER,
      uniforms: {
        uNoise3D: { value: dummy3DTexture },
        uSpaceZ: { value: 0 },
        uDriftX: { value: 0 },
        uPlanetPos: { value: new THREE.Vector3(0, 0, 0) },
        uLightGain: { value: 1.0 },
        uGreenMix: { value: 0.60 },
        uDensity: { value: 0.55 },
        uTextZone: { value: new THREE.Vector2(0.52, 0.94) },
        uSatPos: {
          value: [
            new THREE.Vector3(),
            new THREE.Vector3(),
            new THREE.Vector3(),
            new THREE.Vector3(),
          ],
        },
        uSatColor: {
          value: [
            new THREE.Vector3(0.18, 0.58, 0.65), // CX: Teal-cyan
            new THREE.Vector3(0.14, 0.68, 0.60), // Core ERP: Emerald-teal
            new THREE.Vector3(0.20, 0.55, 0.62), // People: Deep teal
            new THREE.Vector3(0.28, 0.64, 0.48), // Data/AI: Mint-teal
          ],
        },
        uDustMid: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustMid) },
        uDustLit: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.dustLit) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, [dummy3DTexture]);

  useFrame((state, delta) => {
    const tier = qualityManager.getActiveTier();
    const isMobile = qualityManager.isMobile();
    const spec = qualityManager.getTierSpec(tier);

    const { currentScroll, scrollVelocity, mouseX, mouseY, footerProgress } = scrollDirector.state;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    const elapsed = state.clock.getElapsedTime();
    const spaceZ = SPACE_TRAVEL * currentScroll;
    const driftX = Math.sin(elapsed * 0.02) * 1.5;
    const roll = Math.sin(currentScroll * Math.PI * 2) * (4 * Math.PI / 180);

    // Planet world position
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const H = 2 * 7 * Math.tan(fovRad / 2);
    const aspect = size.width / Math.max(1, size.height);
    const W = H * aspect;
    const planetX = (stage.cx - 0.5) * W;
    const planetY = (0.5 - stage.cy) * H;
    const planetPos = new THREE.Vector3(planetX, planetY, 0.0);

    // Cursor star tracking & 4s idle fade
    const mouseDist = Math.hypot(mouseX - lastMousePosRef.current.x, mouseY - lastMousePosRef.current.y);
    if (mouseDist > 0.001) {
      idleTimeRef.current = 0;
      lastMousePosRef.current = { x: mouseX, y: mouseY };
    } else {
      idleTimeRef.current += delta;
    }

    const isIdle = idleTimeRef.current > 4.0;
    cursorIntensityRef.current = THREE.MathUtils.damp(
      cursorIntensityRef.current,
      isIdle ? 0.0 : 0.06,
      3.0,
      delta
    );

    // Cursor world position projected at z = -8
    const tanHalf = Math.tan(fovRad / 2);
    const cursorDist = 7 - (-8);
    const cursorWorldX = mouseX * (cursorDist * tanHalf * aspect);
    const cursorWorldY = mouseY * (cursorDist * tanHalf);
    const cursorPos = new THREE.Vector3(cursorWorldX, cursorWorldY, -8.0);

    // Check if chapter glide just started -> reset history
    if (stage.activeChapterIndex !== lastChapterIndexRef.current) {
      lastChapterIndexRef.current = stage.activeChapterIndex;
      resetFramesRef.current = 2;
    }

    // Connect active 3D noise texture once generated
    const noiseTex = noise3DGenerator.getTexture() || dummy3DTexture;

    // Check idle pulse and high-contrast forced colors
    const idleState = idleLifeManager.update();
    const effectiveLightGain = stage.space.lightGain * (1.0 + idleState.pulseIntensity);
    const forcedColorsActive = isForcedColors();
    const effectiveDensity = forcedColorsActive ? 0.0 : stage.space.density;

    // Handle Tier 1 Fallback Slabs
    if (tier === 1) {
      slabMaterial.uniforms.uNoise3D.value = noiseTex;
      slabMaterial.uniforms.uSpaceZ.value = spaceZ;
      slabMaterial.uniforms.uDriftX.value = driftX;
      slabMaterial.uniforms.uPlanetPos.value.copy(planetPos);
      slabMaterial.uniforms.uLightGain.value = effectiveLightGain;
      slabMaterial.uniforms.uGreenMix.value = stage.space.greenMix;
      slabMaterial.uniforms.uDensity.value = effectiveDensity;
      slabMaterial.uniforms.uTextZone.value.set(stage.textZone[0], stage.textZone[1]);

      for (let s = 0; s < 4; s++) {
        if (satelliteWorldPositions[s]) {
          slabMaterial.uniforms.uSatPos.value[s].copy(satelliteWorldPositions[s]);
        }
      }
      return;
    }

    if (tier === 0) return; // Tier 0 static mode

    // Tier 2 & Tier 3: Offscreen Raymarching + Accumulation Pass
    const raymarchTarget = raymarchTargetRef.current;
    const accumTargetA = accumTargetARef.current;
    const accumTargetB = accumTargetBRef.current;
    const quadScene = quadSceneRef.current;
    const quadCam = quadCamRef.current;
    const quadMesh = quadMeshRef.current;
    const raymarchMat = raymarchMaterialRef.current;
    const accumMat = accumMaterialRef.current;
    const compositeMat = compositeMaterialRef.current;

    if (!raymarchTarget || !accumTargetA || !accumTargetB || !quadScene || !quadCam || !quadMesh || !raymarchMat || !accumMat || !compositeMat) {
      return;
    }

    // Apply pointer parallax to composite quad
    if (compositeMeshRef.current) {
      const { x: targetShiftX, y: targetShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L3_NEBULA,
        size.height
      );
      compositeMeshRef.current.position.x = THREE.MathUtils.damp(
        compositeMeshRef.current.position.x,
        targetShiftX,
        5.0,
        delta
      );
      compositeMeshRef.current.position.y = THREE.MathUtils.damp(
        compositeMeshRef.current.position.y,
        targetShiftY,
        5.0,
        delta
      );
    }

    // Determine update rate: 30 Hz when resting, full-rate during scroll
    const isRapid = Math.abs(scrollVelocity) > 0.0001;
    const timeSinceLastRaymarch = elapsed - lastRaymarchTimeRef.current;
    const shouldRaymarch = isRapid || timeSinceLastRaymarch >= 1 / 30;

    if (shouldRaymarch) {
      lastRaymarchTimeRef.current = elapsed;
      frameCountRef.current++;

      // Update raymarch uniforms
      raymarchMat.uniforms.uNoise3D.value = noiseTex;
      raymarchMat.uniforms.uTime.value = elapsed;
      raymarchMat.uniforms.uFrameCount.value = frameCountRef.current;
      raymarchMat.uniforms.uResolution.value.set(raymarchTarget.width, raymarchTarget.height);
      raymarchMat.uniforms.uCameraPosition.value.copy(camera.position);
      raymarchMat.uniforms.uCameraWorldMatrix.value.copy(camera.matrixWorld);
      raymarchMat.uniforms.uFov.value = camera instanceof THREE.PerspectiveCamera ? camera.fov : CAMERA_FOV;
      raymarchMat.uniforms.uAspect.value = aspect;
      raymarchMat.uniforms.uSpaceZ.value = spaceZ;
      raymarchMat.uniforms.uDriftX.value = driftX;
      raymarchMat.uniforms.uRoll.value = roll;
      raymarchMat.uniforms.uPlanetPos.value.copy(planetPos);
      raymarchMat.uniforms.uLightGain.value = effectiveLightGain;
      raymarchMat.uniforms.uGreenMix.value = stage.space.greenMix;
      raymarchMat.uniforms.uDensity.value = effectiveDensity;
      raymarchMat.uniforms.uTextZone.value.set(stage.textZone[0], stage.textZone[1]);
      raymarchMat.uniforms.uTier.value = tier;
      raymarchMat.uniforms.uSteps.value = isMobile && tier === 2 ? 14 : spec.steps;
      raymarchMat.uniforms.uCursorPos.value.copy(cursorPos);
      raymarchMat.uniforms.uCursorIntensity.value = cursorIntensityRef.current;

      for (let s = 0; s < 4; s++) {
        if (satelliteWorldPositions[s]) {
          raymarchMat.uniforms.uSatPos.value[s].copy(satelliteWorldPositions[s]);
        }
      }

      const glCtx = gl.getContext() as WebGL2RenderingContext;
      const prevRenderTarget = gl.getRenderTarget();

      // Begin GPU timer measurement for nebula
      gpuTimer.begin('nebula', glCtx);

      // Pass 1: Raymarch to low-res target
      quadMesh.material = raymarchMat;
      gl.setRenderTarget(raymarchTarget);
      gl.render(quadScene, quadCam);

      // Pass 2: Temporal Accumulation
      const currentAccum = isAccumAPreviousRef.current ? accumTargetB : accumTargetA;
      const previousAccum = isAccumAPreviousRef.current ? accumTargetA : accumTargetB;

      // History weight: 0.90 at rest, drops to 0.50 on rapid scroll
      const targetHistory = isRapid ? 0.50 : 0.90;
      historyWeightRef.current = THREE.MathUtils.damp(historyWeightRef.current, targetHistory, 8.0, delta);

      // Reprojection offset from space travel along Z
      const deltaZ = spaceZ - lastSpaceZRef.current;
      accumMat.uniforms.uCurrentTexture.value = raymarchTarget.texture;
      accumMat.uniforms.uPreviousTexture.value = previousAccum.texture;
      accumMat.uniforms.uReprojectionOffset.value.set(0.0, deltaZ * 0.001);
      accumMat.uniforms.uHistoryWeight.value = historyWeightRef.current;
      accumMat.uniforms.uResetHistory.value = resetFramesRef.current > 0 ? 1.0 : 0.0;

      if (resetFramesRef.current > 0) {
        resetFramesRef.current--;
      }

      quadMesh.material = accumMat;
      gl.setRenderTarget(currentAccum);
      gl.render(quadScene, quadCam);

      // End GPU timer measurement
      gpuTimer.end('nebula');

      // Restore WebGL state
      gl.setRenderTarget(prevRenderTarget);

      // Swap ping-pong targets
      isAccumAPreviousRef.current = !isAccumAPreviousRef.current;
      lastSpaceZRef.current = spaceZ;

      // Bind latest accumulated texture to composite material
      compositeMat.uniforms.uAccumTexture.value = currentAccum.texture;
      compositeMat.uniforms.uResolution.value.set(size.width, size.height);
    }
  });

  const activeTier = qualityManager.getActiveTier();

  // Tier 1: Render 16 depth-sorted view-aligned slabs
  if (activeTier === 1) {
    return (
      <group renderOrder={-50}>
        {slabs.map((slab, i) => (
          <mesh
            key={i}
            position={[0, 0, slab.z]}
            material={slabMaterial}
            renderOrder={-50 + i}
          >
            <planeGeometry args={[slab.width, slab.height]} />
          </mesh>
        ))}
      </group>
    );
  }

  // Tier 0: Static fallback (renders one baked frame once per session at Tier 3 settings)
  if (activeTier === 0) {
    const bakedTex = spaceBaker.getBakedTexture(gl);
    return (
      <mesh position={[0, 0, -25]} renderOrder={-50}>
        <planeGeometry args={[160, 90]} />
        <meshBasicMaterial map={bakedTex} depthWrite={false} />
      </mesh>
    );
  }

  // Tier 2 & Tier 3: Bilateral Upsampling Composite Quad behind SceneRoot
  return (
    <mesh
      ref={compositeMeshRef}
      position={[0, 0, -25]}
      renderOrder={-50}
      material={compositeMaterialRef.current || undefined}
    >
      <planeGeometry args={[160, 90]} />
    </mesh>
  );
}
