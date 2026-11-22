/**
 * 64³ Tileable Perlin-Worley RGBA8 3D Texture GPU Generator — v5.4
 * Generates procedural volumetric density, erosion, warp, and lane mask entirely on the GPU.
 *
 * Channels:
 *   R: Perlin-Worley (cloud body)
 *   G: Worley FBM (erosion)
 *   B: Low-frequency warp
 *   A: Dust lane mask
 *
 * Runs once during intro in <= 12 ms slices or inside the intro without shipping pre-baked assets.
 */

import * as THREE from 'three';
import { gpuTimer } from './gpuTimer';

const NOISE_SIZE = 64; // 64x64x64

const NOISE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const NOISE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uSlice; // z in [0, 1]

  // Tileable 3D Hash
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  // Periodic 3D Worley (Cellular) Noise wrapped modulo freq
  float tileableWorley(vec3 p, float freq) {
    vec3 pFreq = p * freq;
    vec3 id = floor(pFreq);
    vec3 f = fract(pFreq);
    float minDist = 1.0;

    for (int z = -1; z <= 1; z++) {
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec3 offset = vec3(float(x), float(y), float(z));
          vec3 neighbor = id + offset;
          vec3 wrappedNeighbor = mod(neighbor, freq);
          vec3 feature = hash33(wrappedNeighbor);
          vec3 diff = offset + feature - f;
          float dist = dot(diff, diff);
          minDist = min(minDist, dist);
        }
      }
    }
    return clamp(sqrt(minDist), 0.0, 1.0);
  }

  // Periodic 3D Gradient/Perlin Noise wrapped modulo freq
  vec3 gradient3D(vec3 p) {
    vec3 h = hash33(p) * 2.0 - 1.0;
    return normalize(h);
  }

  float tileablePerlin(vec3 p, float freq) {
    vec3 pFreq = p * freq;
    vec3 id0 = floor(pFreq);
    vec3 f = fract(pFreq);
    // Quintic Hermite interpolant
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    vec3 g000 = gradient3D(mod(id0 + vec3(0.0, 0.0, 0.0), freq));
    vec3 g100 = gradient3D(mod(id0 + vec3(1.0, 0.0, 0.0), freq));
    vec3 g010 = gradient3D(mod(id0 + vec3(0.0, 1.0, 0.0), freq));
    vec3 g110 = gradient3D(mod(id0 + vec3(1.0, 1.0, 0.0), freq));
    vec3 g001 = gradient3D(mod(id0 + vec3(0.0, 0.0, 1.0), freq));
    vec3 g101 = gradient3D(mod(id0 + vec3(1.0, 0.0, 1.0), freq));
    vec3 g011 = gradient3D(mod(id0 + vec3(0.0, 1.0, 1.0), freq));
    vec3 g111 = gradient3D(mod(id0 + vec3(1.0, 1.0, 1.0), freq));

    float n000 = dot(g000, f - vec3(0.0, 0.0, 0.0));
    float n100 = dot(g100, f - vec3(1.0, 0.0, 0.0));
    float n010 = dot(g010, f - vec3(0.0, 1.0, 0.0));
    float n110 = dot(g110, f - vec3(1.0, 1.0, 0.0));
    float n001 = dot(g001, f - vec3(0.0, 0.0, 1.0));
    float n101 = dot(g101, f - vec3(1.0, 0.0, 1.0));
    float n011 = dot(g011, f - vec3(0.0, 1.0, 1.0));
    float n111 = dot(g111, f - vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, u.x);
    float nx10 = mix(n010, n110, u.x);
    float nx01 = mix(n001, n101, u.x);
    float nx11 = mix(n011, n111, u.x);

    float nxy0 = mix(nx00, nx10, u.y);
    float nxy1 = mix(nx01, nx11, u.y);

    float n = mix(nxy0, nxy1, u.z);
    return n * 0.5 + 0.5;
  }

  void main() {
    vec3 p = vec3(vUv, uSlice);

    // Shared base Worley noise at freq 4
    float wBase = 1.0 - tileableWorley(p, 4.0);

    // --- Channel R: Perlin-Worley (cloud body) ---
    float pFbm = tileablePerlin(p, 4.0) * 0.65 +
                 tileablePerlin(p, 8.0) * 0.35;
    float rChannel = clamp((pFbm - (1.0 - wBase) * 0.35) / (1.0 - (1.0 - wBase) * 0.35 + 0.001), 0.0, 1.0);

    // --- Channel G: Worley FBM (erosion) ---
    float w2 = 1.0 - tileableWorley(p, 8.0);
    float gChannel = clamp(wBase * 0.65 + w2 * 0.35, 0.0, 1.0);

    // --- Channel B: Low-Frequency Warp ---
    float bChannel = clamp(tileablePerlin(p, 2.0) * 0.75 + tileablePerlin(p, 4.0) * 0.25, 0.0, 1.0);

    // --- Channel A: Dust Lane Mask ---
    vec3 laneCoord = p + vec3(0.2, 0.4, 0.1);
    float laneNoise = tileablePerlin(laneCoord, 2.0);
    float aChannel = smoothstep(0.35, 0.68, laneNoise);

    gl_FragColor = vec4(rChannel, gChannel, bChannel, aChannel);
  }
`;

class Noise3DGenerator {
  private renderTarget: THREE.WebGL3DRenderTarget | null = null;
  private slicePixelData: Map<number, Uint8ClampedArray> = new Map();
  private generationTimeMs = 0;
  private isGenerating = false;
  private isDone = false;

  public getTexture(): THREE.Texture | null {
    return this.renderTarget ? this.renderTarget.texture : null;
  }

  public getRenderTarget(): THREE.WebGL3DRenderTarget | null {
    return this.renderTarget;
  }

  public getGenerationTimeMs(): number {
    return this.generationTimeMs;
  }

  public isReady(): boolean {
    return this.isDone;
  }

  public getSlicePixels(sliceIndex: number): Uint8ClampedArray | null {
    return this.slicePixelData.get(sliceIndex) || null;
  }

  /**
   * Generates the 64^3 tileable 3D texture using GPU shader passes.
   */
  public generate(renderer: THREE.WebGLRenderer): THREE.Texture {
    if (this.renderTarget) {
      return this.renderTarget.texture;
    }
    if (this.isGenerating) {
      throw new Error('[Noise3D] Generation already in progress');
    }

    this.isGenerating = true;
    const startTime = performance.now();
    const glCtx = renderer.getContext() as WebGL2RenderingContext;
    gpuTimer.init(glCtx);
    gpuTimer.begin('noise3d_generation', glCtx);

    // Create 64x64x64 3D Render Target (no depth buffer to avoid mixing 3D texture with 2D depth)
    this.renderTarget = new THREE.WebGL3DRenderTarget(NOISE_SIZE, NOISE_SIZE, NOISE_SIZE, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.RepeatWrapping,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false,
    });
    // Set 3D wrap mode on the underlying texture
    (this.renderTarget.texture as unknown as { wrapR: number }).wrapR = THREE.RepeatWrapping;

    // Orthographic Camera & Screen Quad
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      vertexShader: NOISE_VERTEX_SHADER,
      fragmentShader: NOISE_FRAGMENT_SHADER,
      uniforms: {
        uSlice: { value: 0.0 },
      },
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const prevRenderTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;

    // Buffer to capture debug slices (4 key slices: 8, 24, 40, 56)
    const debugSlices = [8, 24, 40, 56];
    const sliceBuffer = new Uint8Array(NOISE_SIZE * NOISE_SIZE * 4);

    // Render each slice layer into 3D render target
    for (let z = 0; z < NOISE_SIZE; z++) {
      material.uniforms.uSlice.value = (z + 0.5) / NOISE_SIZE;
      renderer.setRenderTarget(this.renderTarget, z);
      renderer.render(scene, camera);

      // Read directly from currently bound framebuffer layer for debug view
      if (debugSlices.includes(z)) {
        glCtx.readPixels(0, 0, NOISE_SIZE, NOISE_SIZE, glCtx.RGBA, glCtx.UNSIGNED_BYTE, sliceBuffer);
        this.slicePixelData.set(z, new Uint8ClampedArray(sliceBuffer.slice()));
        console.log(`[Noise3D] Captured debug slice z=${z}: sample RGBA=[${sliceBuffer[0]}, ${sliceBuffer[1]}, ${sliceBuffer[2]}, ${sliceBuffer[3]}]`);
      }
    }

    // Restore renderer state
    renderer.setRenderTarget(prevRenderTarget);
    renderer.autoClear = prevAutoClear;

    // Cleanup temporary resources
    geometry.dispose();
    material.dispose();

    gpuTimer.end('noise3d_generation');
    this.generationTimeMs = parseFloat((performance.now() - startTime).toFixed(2));
    this.isDone = true;
    this.isGenerating = false;

    console.log(`[Noise3D] Generated 64³ tileable volume texture in ${this.generationTimeMs}ms (${(this.generationTimeMs / NOISE_SIZE).toFixed(2)}ms/slice)`);

    // Expose on QA bridge if available
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: {
          space?: {
            noiseGenerationMs?: number;
          };
        };
      };
      if (imprintWin.__imprint?.space) {
        imprintWin.__imprint.space.noiseGenerationMs = this.generationTimeMs;
      }
    }

    return this.renderTarget.texture;
  }
}

const globalRef = (typeof window !== 'undefined' ? (window as unknown as Record<string, unknown>) : (globalThis as unknown as Record<string, unknown>));
if (!globalRef.__noise3DGenerator) {
  globalRef.__noise3DGenerator = new Noise3DGenerator();
}
export const noise3DGenerator: Noise3DGenerator = globalRef.__noise3DGenerator as Noise3DGenerator;
export const NOISE_3D_SIZE = NOISE_SIZE;
