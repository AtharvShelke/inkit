'use client';

/**
 * Static Fallback Baker — v5.4 (Tier 0 / Reduced-Motion / No-WebGL)
 * Renders one high-quality nebula frame offscreen once per session at Tier 3 settings,
 * or generates a procedural 2D canvas texture matching the exact palette tokens:
 * --space-void: #02050A, --dust-dark: #04120F, --dust-mid: #0A2A22, --dust-lit: #14473A.
 */

import * as THREE from 'three';
import { SPACE_COLORS } from '@/lib/spaceConfig';

class SpaceBaker {
  private bakedTexture: THREE.Texture | null = null;

  /**
   * Generates a procedural 2D canvas texture matching the deep space palette
   * for zero-GPU / Tier 0 / reduced-motion rendering.
   */
  public generateProcedural2DTexture(width: number = 512, height: number = 512): THREE.CanvasTexture {
    if (this.bakedTexture) {
      return this.bakedTexture as THREE.CanvasTexture;
    }

    if (typeof document === 'undefined') {
      const dummy = new THREE.DataTexture(new Uint8Array([2, 5, 10, 255]), 1, 1, THREE.RGBAFormat);
      dummy.needsUpdate = true;
      return dummy as unknown as THREE.CanvasTexture;
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      const dummy = new THREE.DataTexture(new Uint8Array([2, 5, 10, 255]), 1, 1, THREE.RGBAFormat);
      dummy.needsUpdate = true;
      return dummy as unknown as THREE.CanvasTexture;
    }

    // 1. Base space-void fill (#02050A)
    ctx.fillStyle = SPACE_COLORS.spaceVoid;
    ctx.fillRect(0, 0, width, height);

    // 2. Deep dust-dark absorbing clouds (#04120F)
    const darkGrad = ctx.createRadialGradient(
      width * 0.42,
      height * 0.48,
      width * 0.1,
      width * 0.50,
      height * 0.50,
      width * 0.70
    );
    darkGrad.addColorStop(0, SPACE_COLORS.dustDark);
    darkGrad.addColorStop(0.65, '#030C0B');
    darkGrad.addColorStop(1, SPACE_COLORS.spaceVoid);
    ctx.fillStyle = darkGrad;
    ctx.fillRect(0, 0, width, height);

    // 3. Volumetric dust-mid body (#0A2A22 at 0.55 alpha)
    const midGrad = ctx.createRadialGradient(
      width * 0.35,
      height * 0.52,
      width * 0.05,
      width * 0.38,
      height * 0.50,
      width * 0.45
    );
    midGrad.addColorStop(0, 'rgba(10, 42, 34, 0.65)');
    midGrad.addColorStop(0.45, 'rgba(10, 42, 34, 0.30)');
    midGrad.addColorStop(1, 'rgba(2, 5, 10, 0.0)');
    ctx.fillStyle = midGrad;
    ctx.fillRect(0, 0, width, height);

    // 4. Subtle in-scatter peak (#14473A at 0.25 alpha) near hero planet quadrant
    const litGrad = ctx.createRadialGradient(
      width * 0.28,
      height * 0.54,
      width * 0.02,
      width * 0.30,
      height * 0.54,
      width * 0.25
    );
    litGrad.addColorStop(0, 'rgba(20, 71, 58, 0.35)');
    litGrad.addColorStop(0.5, 'rgba(20, 71, 58, 0.12)');
    litGrad.addColorStop(1, 'rgba(2, 5, 10, 0.0)');
    ctx.fillStyle = litGrad;
    ctx.fillRect(0, 0, width, height);

    // 5. Diagonal dust-lane band (subtle dark rift)
    ctx.save();
    ctx.translate(width * 0.5, height * 0.5);
    ctx.rotate((55 * Math.PI) / 180);
    const riftGrad = ctx.createLinearGradient(-width * 0.5, 0, width * 0.5, 0);
    riftGrad.addColorStop(0, 'rgba(2, 5, 10, 0.0)');
    riftGrad.addColorStop(0.48, 'rgba(4, 18, 15, 0.4)');
    riftGrad.addColorStop(0.52, 'rgba(2, 5, 10, 0.7)');
    riftGrad.addColorStop(0.56, 'rgba(4, 18, 15, 0.4)');
    riftGrad.addColorStop(1, 'rgba(2, 5, 10, 0.0)');
    ctx.fillStyle = riftGrad;
    ctx.fillRect(-width * 0.5, -height * 0.25, width, height * 0.5);
    ctx.restore();

    // 6. Text-zone background attenuation (dimming density by 95% across text side x >= 0.45)
    const tzGrad = ctx.createLinearGradient(width * 0.25, 0, width * 0.45, 0);
    tzGrad.addColorStop(0, 'rgba(2, 5, 10, 0.0)');
    tzGrad.addColorStop(1, 'rgba(2, 5, 10, 0.95)');
    ctx.fillStyle = tzGrad;
    ctx.fillRect(width * 0.25, 0, width * 0.75, height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    this.bakedTexture = texture;
    return texture;
  }

  /**
   * Retrieves or generates the static session nebula texture
   */
  public getBakedTexture(_gl?: THREE.WebGLRenderer): THREE.Texture {
    if (this.bakedTexture) {
      return this.bakedTexture;
    }
    return this.generateProcedural2DTexture(512, 512);
  }

  public reset() {
    if (this.bakedTexture) {
      this.bakedTexture.dispose();
      this.bakedTexture = null;
    }
  }
}

export const spaceBaker = new SpaceBaker();
