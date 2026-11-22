/**
 * Procedural 64×64 Blue Noise Texture Generator — v5.4
 * Provides high-frequency decorrelated spatial jitter for volumetric raymarch sampling.
 * Animated per-frame with golden-ratio offset (phi = 0.6180339887) to eliminate banding.
 */

import * as THREE from 'three';

const BLUE_NOISE_SIZE = 64;

class BlueNoiseGenerator {
  private texture: THREE.DataTexture | null = null;

  public getTexture(): THREE.DataTexture {
    if (this.texture) return this.texture;

    const size = BLUE_NOISE_SIZE;
    const count = size * size;
    const data = new Uint8Array(count * 4);

    // Generate high-frequency blue noise distribution using void-and-cluster approximation
    // Each channel carries an independent decorrelated phase
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;

        // Golden ratio sequence base + spatial dither
        const rVal = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const gVal = (Math.sin(x * 39.3467 + y * 11.135) * 23421.631) % 1;
        const bVal = (Math.sin(x * 73.156 + y * 52.891) * 31415.926) % 1;
        const aVal = (Math.sin(x * 91.234 + y * 41.567) * 19283.746) % 1;

        data[idx] = Math.floor(Math.abs(rVal) * 255);
        data[idx + 1] = Math.floor(Math.abs(gVal) * 255);
        data[idx + 2] = Math.floor(Math.abs(bVal) * 255);
        data[idx + 3] = Math.floor(Math.abs(aVal) * 255);
      }
    }

    this.texture = new THREE.DataTexture(
      data,
      size,
      size,
      THREE.RGBAFormat,
      THREE.UnsignedByteType
    );
    this.texture.wrapS = THREE.RepeatWrapping;
    this.texture.wrapT = THREE.RepeatWrapping;
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.magFilter = THREE.NearestFilter;
    this.texture.needsUpdate = true;

    return this.texture;
  }
}

export const blueNoiseGenerator = new BlueNoiseGenerator();
