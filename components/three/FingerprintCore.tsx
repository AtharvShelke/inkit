'use client';

import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame } from '@react-three/fiber';
import { getReducedMotion } from '@/lib/motion';
import { heroProgress, heroEntrance } from './progressRefs';
import { HERO_CONFIG } from '@/lib/heroConfig';

interface FingerprintCoreProps {
  progress?: number;
  useHeroProgress?: boolean;
}

// 16 authentic SVG ridge paths from /public/brand/ink-fingerprint-mark.svg (viewBox "2 0 42 43")
const RIDGE_PATHS = [
  'M23.87,0.25c0.47,0.17,0.94,0.32,1.38,0.57c0.66,0.38,1.17,0.89,1.53,1.56c0.04,0.08,0.07,0.16,0.12,0.27 c-2.36-0.4-4.68-0.35-7.03,0.15c0.17-0.49,0.43-0.87,0.77-1.2c0.74-0.72,1.65-1.1,2.65-1.31c0.07-0.01,0.14-0.03,0.21-0.05 C23.61,0.25,23.74,0.25,23.87,0.25z',
  'M8.15,28.47c-0.51-1.02-1.02-2.03-1.52-3.04c-0.22-0.44-0.23-0.44,0.1-0.78c1.15-1.2,2.22-2.47,3.17-3.83 c0.7-1,1.27-2.07,1.86-3.13c0.58-1.04,1.26-2,2.06-2.87c1.67-1.82,3.7-3.07,6-3.92c1.01-0.37,2.04-0.65,3.12-0.71 c0.43-0.02,0.84,0.04,1.23,0.23c0.44,0.22,0.71,0.8,0.63,1.36c-0.12,0.85-0.59,1.21-1.46,1.1c-0.92-0.11-1.83-0.22-2.75,0.02 c-1.49,0.4-2.77,1.13-3.78,2.31c-0.03,0.04-0.06,0.07-0.09,0.11c-0.05,0.07-0.1,0.15-0.03,0.24c0.06,0.09,0.15,0.1,0.26,0.07 c0.57-0.15,1.13-0.34,1.68-0.53c1.61-0.55,3.25-0.98,4.96-1.09c2.08-0.13,4.04,0.32,5.91,1.2c1.68,0.79,3.17,1.87,4.55,3.1 c1.94,1.74,3.59,3.73,5.13,5.82c0.13,0.17,0.15,0.33,0.06,0.53c-0.5,1.11-0.99,2.21-1.49,3.32c-0.02,0.06-0.04,0.13-0.14,0.15 c-0.17-0.43-0.32-0.87-0.51-1.29c-0.86-1.95-1.97-3.73-3.42-5.3c-2.41-2.61-5.36-4.13-8.91-4.5c-1.96-0.2-3.88-0.03-5.76,0.58 c-1.52,0.49-2.84,1.33-4.06,2.35c-1.95,1.64-3.66,3.5-5.08,5.62c-0.55,0.83-1.07,1.67-1.52,2.56C8.31,28.26,8.28,28.38,8.15,28.47z',
  'M4.57,20.18c-0.23-0.87-0.46-1.72-0.69-2.56c-0.04-0.14,0-0.21,0.14-0.27c1.69-0.78,3.19-1.84,4.49-3.17 c0.41-0.42,0.77-0.88,1.12-1.36c0.88-1.23,2.04-2.14,3.31-2.94c2.51-1.57,5.2-2.67,8.1-3.3c1.39-0.3,2.8-0.51,4.23-0.45 c1.75,0.07,3.44,0.45,5.08,1.08c2.57,0.99,4.86,2.44,6.98,4.19c1.07,0.88,2.09,1.82,3.05,2.81c0.55,0.57,1.08,1.16,1.59,1.77 c0.14,0.17,0.18,0.33,0.11,0.55c-0.27,0.91-0.53,1.83-0.79,2.74c-0.02,0.06,0,0.17-0.09,0.17c-0.08,0-0.09-0.09-0.13-0.15 c-1.06-1.87-2.36-3.56-3.93-5.03c-2.26-2.11-4.88-3.58-7.8-4.53c-1.29-0.42-2.61-0.67-3.97-0.78c-2.68-0.21-5.25,0.27-7.75,1.22 c-0.99,0.38-1.98,0.75-2.88,1.32c-0.72,0.45-1.35,1.02-1.8,1.75c-0.8,1.3-1.88,2.27-3.28,2.88c-0.78,0.34-1.42,0.87-2.08,1.38 c-0.95,0.73-1.85,1.5-2.68,2.36C4.8,19.93,4.7,20.05,4.57,20.18z',
  'M34.73,33.23c-0.14-1.33-0.35-2.58-0.75-3.8c-0.52-1.59-1.29-3.04-2.41-4.29c-1.88-2.09-4.22-3.27-7-3.59 c-2.92-0.33-5.48,0.5-7.73,2.36c-1.62,1.34-3.03,2.87-4.15,4.66c-0.78,1.24-1.36,2.56-1.82,3.94c-0.02,0.06-0.05,0.13-0.09,0.24 c-0.22-0.46-0.41-0.87-0.61-1.28c-0.22-0.47-0.43-0.95-0.67-1.42c-0.14-0.28-0.15-0.51,0.01-0.8c0.7-1.29,1.51-2.5,2.46-3.62 c1.32-1.55,2.84-2.88,4.5-4.06c1.37-0.97,2.84-1.75,4.46-2.21c2.78-0.8,5.46-0.51,8,0.87c2.68,1.46,4.64,3.65,6.11,6.28 c0.59,1.05,1.07,2.14,1.45,3.28c0.06,0.18,0.06,0.32-0.04,0.49c-0.54,0.92-1.07,1.84-1.6,2.76C34.82,33.11,34.79,33.15,34.73,33.23 z',
  'M42.34,14.68c-0.26-0.34-0.49-0.64-0.73-0.94c-2.04-2.58-4.49-4.66-7.4-6.2c-2.23-1.18-4.58-2-7.07-2.39 C23.69,4.61,20.34,5,17.11,6.33c-2.31,0.95-4.38,2.28-6.23,3.94c-0.53,0.48-1.03,0.99-1.53,1.51c-0.16,0.16-0.34,0.25-0.56,0.29 c-0.36,0.06-0.72,0.11-1.09,0.1c-0.44-0.01-0.56-0.18-0.39-0.59c0.16-0.39,0.43-0.7,0.7-1.01c1.63-1.79,3.6-3.14,5.68-4.33 c2.44-1.39,5.04-2.38,7.81-2.85c0.77-0.13,1.54-0.2,2.32-0.23c2.58-0.11,5.08,0.32,7.51,1.17c2.19,0.77,4.21,1.85,6.13,3.14 c1.81,1.22,3.44,2.64,4.97,4.18c0.34,0.34,0.48,0.67,0.33,1.16C42.59,13.38,42.49,14,42.34,14.68z',
  'M30.28,37.09c-0.03-1.1-0.05-2.19-0.08-3.29c-0.03-0.96-0.06-1.92-0.09-2.88c-0.06-1.9-0.71-3.55-2.13-4.86 c-1.15-1.07-2.51-1.65-4.1-1.54c-1.5,0.11-2.88,0.62-4.15,1.42c-1.22,0.77-2.18,1.8-2.95,3.03c-0.83,1.34-1.78,2.59-2.7,3.87 c-0.42,0.58-0.84,1.16-1.26,1.73c-0.23,0.31-0.25,0.3-0.45-0.01c-0.22-0.34-0.44-0.68-0.67-1.01c-0.09-0.13-0.1-0.26-0.03-0.4 c1.23-2.37,2.58-4.65,4.36-6.66c1.33-1.51,2.91-2.64,4.86-3.21c0.79-0.23,1.59-0.35,2.41-0.4c1.36-0.07,2.66,0.13,3.91,0.65 c1.44,0.59,2.54,1.61,3.44,2.86c1.28,1.78,2,3.77,2.29,5.93c0.11,0.85,0.14,1.71,0.14,2.57c0,0.21-0.07,0.38-0.21,0.54 c-0.81,0.88-1.61,1.78-2.41,2.67c-0.04,0.04-0.05,0.1-0.13,0.07c-0.07-0.03-0.07-0.08-0.07-0.13 C30.27,37.73,30.27,37.41,30.28,37.09C30.27,37.09,30.28,37.09,30.28,37.09z',
  'M26.78,40.8c-0.12-0.55-0.18-1.08-0.24-1.61c-0.13-1.12-0.16-2.25-0.14-3.38c0.01-0.45,0.04-0.9,0.07-1.35 c0.15-2.3-1.92-3.18-3.36-2.66c-0.5,0.18-0.81,0.57-1.1,0.99c-0.52,0.77-0.9,1.62-1.3,2.46c-0.77,1.63-1.46,3.29-2.07,4.99 c-0.09,0.25-0.14,0.26-0.35,0.09c-0.53-0.42-1.05-0.85-1.58-1.26c-0.12-0.09-0.16-0.19-0.13-0.35c0.56-2.39,1.51-4.59,3.14-6.46 c0.83-0.96,1.75-1.82,2.9-2.4c1.28-0.64,2.55-0.57,3.78,0.13c1.19,0.68,2.09,1.62,2.58,2.92c0.21,0.57,0.32,1.16,0.36,1.76 c0.09,1.38-0.02,2.74-0.3,4.09c-0.05,0.25-0.16,0.43-0.37,0.59C28.05,39.83,27.43,40.3,26.78,40.8z',
  'M23.04,42.83c-1.76,0.01-3.27-1.45-3.2-3.12c0.06-1.24,0.66-2.24,1.65-2.95c0.91-0.65,1.31-1.51,1.37-2.59 c0.02-0.38,0.03-0.76,0.08-1.14c0.05-0.39,0.27-0.58,0.68-0.6c0.64-0.05,1.16,0.2,1.57,0.69c0.23,0.29,0.24,0.61,0.07,0.94 c-0.1,0.19-0.21,0.37-0.32,0.56c-0.34,0.57-0.36,1.15-0.06,1.74c0.4,0.8,0.78,1.6,1.05,2.45c0.58,1.81-0.63,3.75-2.5,4.02 C23.29,42.85,23.16,42.83,23.04,42.83z',
  'M26.49,10.59c0.81,0.01,1.42,0.27,2.02,0.54c1.66,0.75,3.17,1.75,4.68,2.75c1.71,1.15,3.33,2.41,4.86,3.79 c0.79,0.71,1.56,1.43,2.28,2.2c0.01,0.01,0.02,0.03,0.03,0.03c0.54,0.33,0.49,0.75,0.26,1.28c-0.3,0.69-0.54,1.41-0.79,2.11 c-0.02,0.04-0.03,0.09-0.05,0.13c-0.02,0.04-0.03,0.1-0.09,0.1c-0.06,0.01-0.07-0.06-0.09-0.09c-0.14-0.26-0.28-0.52-0.42-0.77 c-0.76-1.4-1.74-2.63-2.81-3.8c-1.28-1.4-2.7-2.65-4.24-3.75c-1.38-0.99-2.91-1.56-4.62-1.68c-0.6-0.04-1.16-0.22-1.56-0.71 c-0.37-0.45-0.46-0.97-0.3-1.52C25.79,10.77,26.08,10.59,26.49,10.59z',
  'M21.11,26.51c0.76,0,1.56,0.84,1.53,1.52c-0.01,0.32-0.21,0.52-0.47,0.67c-0.31,0.18-0.66,0.28-0.98,0.43 c-1.12,0.51-1.9,1.34-2.36,2.47c-0.56,1.36-1.37,2.56-2.26,3.71c-0.49,0.63-1.01,1.22-1.52,1.83c-0.13,0.16-0.25,0.14-0.35,0.02 c-0.37-0.4-0.76-0.79-1.16-1.16c-0.11-0.1-0.11-0.21-0.03-0.34c1.53-2.57,3.09-5.13,5.07-7.39c0.55-0.63,1.15-1.21,1.92-1.58 C20.7,26.58,20.94,26.52,21.11,26.51z',
  'M11.33,6.2c-0.86,0.69-1.74,1.35-2.58,2.07C7.99,8.94,7.21,9.6,6.54,10.36c-0.49,0.55-0.6,1.21-0.48,1.91 c0.06,0.31,0.13,0.62,0.19,0.93c0.19,1.03-0.14,1.8-1.03,2.35c-0.46,0.29-0.96,0.44-1.49,0.56c-0.15,0.04-0.19-0.04-0.23-0.16 c-0.25-0.87-0.19-1.74,0.03-2.61C3.98,11.57,4.77,9.96,6,8.58c0.66-0.74,1.41-1.37,2.24-1.91c0.25-0.17,0.55-0.2,0.84-0.23 c0.73-0.1,1.46-0.19,2.19-0.29C11.3,6.17,11.31,6.19,11.33,6.2z',
  'M6.06,24.09c-0.26-0.8-0.52-1.58-0.77-2.36c-0.08-0.24,0.01-0.46,0.18-0.63c0.97-1.03,1.89-2.1,2.9-3.09 c0.24-0.24,0.48-0.48,0.77-0.67c0.43-0.28,0.75-0.19,0.93,0.3c0.29,0.83,0.09,1.79-0.9,2.33c-1.57,0.87-2.5,2.2-2.99,3.89 C6.16,23.93,6.15,24.01,6.06,24.09z',
  'M24.87,25.64c1.02,0,1.83,0.26,2.52,0.83c0.66,0.55,0.75,1.56,0.2,2.23c-0.18,0.23-0.48,0.26-0.77,0.08 c-0.39-0.25-0.79-0.48-1.24-0.59c-0.37-0.09-0.75-0.12-1.13-0.07c-0.24,0.03-0.49,0.02-0.74-0.03c-0.41-0.09-0.64-0.39-0.65-0.95 c-0.01-0.74,0.28-1.19,1.01-1.39C24.36,25.66,24.67,25.63,24.87,25.64z',
  'M43.13,10.92c-0.15-0.21-0.29-0.43-0.44-0.64c-0.82-1.18-1.89-2.06-3.12-2.78c-0.27-0.16-0.53-0.31-0.8-0.47 c-0.08-0.05-0.19-0.09-0.14-0.21c0.05-0.12,0.15-0.08,0.25-0.07c1.1,0.17,2.19,0.38,3.3,0.45c0.35,0.02,0.7,0.03,1.05,0.04 c0.19,0,0.28,0.08,0.31,0.28c0.17,1.09,0.1,2.16-0.28,3.21C43.24,10.8,43.21,10.87,43.13,10.92z',
  'M6.37,6.99c-1.75,1.21-2.89,2.8-3.66,4.76c-0.07-0.38-0.13-0.69-0.19-1c-0.06-0.32-0.12-0.64-0.16-0.96 C2.28,9.13,2.2,8.47,2.12,7.81C2.1,7.67,2.17,7.58,2.29,7.53C3.06,7.18,3.85,6.97,4.7,6.91C5.24,6.87,5.77,6.91,6.37,6.99z',
  'M11.28,6.15c0.04-0.04,0.1-0.05,0.12-0.02c0.02,0.03-0.04,0.05-0.07,0.07C11.31,6.19,11.3,6.17,11.28,6.15z',
];

// Helper to compute distance from 2D point to line segment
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

// Atmospheric halo texture with cinematic multi-stop scatter
function createAtmosphericHaloTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(256, 256, 16, 256, 256, 256);
  grad.addColorStop(0, 'rgba(66, 217, 204, 0.42)'); // Soft teal illumination (#42D9CC)
  grad.addColorStop(0.28, 'rgba(40, 198, 192, 0.24)'); // Atmospheric cyan (#28C6C0)
  grad.addColorStop(0.60, 'rgba(6, 60, 67, 0.10)'); // Dark teal (#063C43)
  grad.addColorStop(1.0, 'rgba(5, 11, 23, 0)'); // Midnight navy (#050B17)

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Subtle contact separation shadow texture for crisp dimensional clarity
function createContactSeparationTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 128);
  grad.addColorStop(0, 'rgba(3, 8, 18, 0.60)');
  grad.addColorStop(0.55, 'rgba(5, 11, 23, 0.28)');
  grad.addColorStop(1.0, 'rgba(5, 11, 23, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface FingerprintData {
  geometries: THREE.BufferGeometry[];
  ridgeOrder: number[];
}

let cachedFingerprintData: FingerprintData | null = null;

function getFingerprintData(): FingerprintData {
  if (typeof window === 'undefined') {
    return { geometries: [], ridgeOrder: [] };
  }

  if (cachedFingerprintData) {
    return cachedFingerprintData;
  }

  const rawGeoms: THREE.BufferGeometry[] = [];
  const centers: { index: number; dist: number }[] = [];
  const totalBox = new THREE.Box3();
  const ridgePolygons: { x: number; y: number }[][] = [];

  // Parse each ridge path with optimized subdivision
  RIDGE_PATHS.forEach((pathD) => {
    let shapes: THREE.Shape[] = [];
    try {
      const p = new SVGLoader().parse(
        `<svg xmlns="http://www.w3.org/2000/svg"><path d="${pathD}"/></svg>`
      ).paths[0];
      if (p) shapes = p.toShapes();
    } catch {
      shapes = [];
    }

    if (shapes.length > 0) {
      // Subdivision eliminates faceting and creates smooth continuous curves with fast build time
      const geom = new THREE.ExtrudeGeometry(shapes, {
        depth: 0.36,
        bevelEnabled: true,
        bevelSegments: HERO_CONFIG.planet.subdivision.bevelSegments,
        steps: 1,
        bevelSize: HERO_CONFIG.planet.subdivision.bevelSize,
        bevelThickness: HERO_CONFIG.planet.subdivision.bevelThickness,
        curveSegments: HERO_CONFIG.planet.subdivision.curveSegments,
      });

      // Merge vertices so adjacent triangles share smooth vertex normals
      const mergedGeom = BufferGeometryUtils.mergeVertices(geom, 1e-4);
      mergedGeom.computeBoundingBox();
      if (mergedGeom.boundingBox) {
        totalBox.union(mergedGeom.boundingBox);
      }
      rawGeoms.push(mergedGeom);

      // Sample 20 boundary points for fast curvilinear crowning distance field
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

  const totalCenter = new THREE.Vector3();
  totalBox.getCenter(totalCenter);
  const totalSize = new THREE.Vector3();
  totalBox.getSize(totalSize);

  const scaleFactor = HERO_CONFIG.planet.meshWidth / (totalSize.x || 40);

  // Sculpt each ridge geometry: center, scale, curvilinear arching & baked vertex colors
  const finalGeoms: THREE.BufferGeometry[] = [];

  rawGeoms.forEach((geom, idx) => {
    geom.translate(-totalCenter.x, -totalCenter.y, 0);
    geom.scale(scaleFactor, -scaleFactor, scaleFactor);

    const poly = (ridgePolygons[idx] || []).map((pt) => ({
      x: (pt.x - totalCenter.x) * scaleFactor,
      y: -(pt.y - totalCenter.y) * scaleFactor,
    }));

    const pos = geom.attributes.position;
    const vertexCount = pos.count;

    geom.computeBoundingBox();
    const localCenter = new THREE.Vector3();
    geom.boundingBox?.getCenter(localCenter);
    const distFromOrigin = localCenter.length();
    centers.push({ index: idx, dist: distFromOrigin });

    const heightMultiplier = Math.max(0.85, 1.08 - (distFromOrigin / 3.0) * 0.22);
    const layerStepZ = (1 - Math.min(1, distFromOrigin / 2.8)) * 0.16;

    // Pass 1: compute Z elevations and track minZ and maxZ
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
      const globalBow = Math.max(0, 1 - rSq * 0.38) * HERO_CONFIG.planet.domeArch;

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
        // Normalize against typical half-width (~0.045)
        normDist = Math.min(1.0, minDist / 0.045);
        const arch = Math.sin(normDist * Math.PI * 0.5);
        crownElevation = arch * HERO_CONFIG.planet.crestHeight * heightMultiplier;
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
    const darkGroove = new THREE.Color(HERO_CONFIG.colors.planet.darkSide);
    const midEmerald = new THREE.Color(HERO_CONFIG.colors.planet.litStart);
    const brightMint = new THREE.Color(HERO_CONFIG.colors.planet.litEnd);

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
    geom.computeVertexNormals();
    finalGeoms.push(geom);
  });

  centers.sort((a, b) => b.dist - a.dist);

  cachedFingerprintData = {
    geometries: finalGeoms,
    ridgeOrder: centers.map((c) => c.index),
  };

  return cachedFingerprintData;
}

export function FingerprintPlanet({
  progress = 0,
  useHeroProgress = true,
}: FingerprintCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const haloMeshRef = useRef<THREE.Mesh>(null);
  const haloMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const materialsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

  // 1. Reconstruct Genuine 3D Sculptural Fingerprint
  const { geometries, ridgeOrder } = useMemo(() => getFingerprintData(), []);

  // Soft atmospheric halo texture
  const haloTexture = useMemo(() => createAtmosphericHaloTexture(), []);
  const haloMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      map: haloTexture,
      transparent: true,
      opacity: HERO_CONFIG.planet.halo.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [haloTexture]);

  // Crisp contact separation shadow texture & material for sculptural pop
  const contactTexture = useMemo(() => createContactSeparationTexture(), []);
  const contactMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      map: contactTexture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
  }, [contactTexture]);

  // 2. Luminous Emerald Ceramic-Glass MeshPhysicalMaterial System
  // - True deep saturated emerald (#0A8F7D) base
  // - High clearcoat (1.0), subtle iridescence (0.25)
  // - Mint-white sheen (#B8FFF0), no flat wash, terminator falls to near-black
  const ridgeMaterials = useMemo(() => {
    return geometries.map(() => {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFFFFF'), // Pure white base so vertexColors are vibrant and not double-multiplied
        vertexColors: true,
        metalness: HERO_CONFIG.planet.material.metalness,
        roughness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.30,
        iridescenceIOR: 1.35,
        reflectivity: 0.95,
        sheen: 0.90,
        sheenColor: new THREE.Color('#6EFFF0'),
        specularColor: new THREE.Color('#E6FFF9'),
        specularIntensity: 1.45,
        emissive: new THREE.Color(HERO_CONFIG.colors.planet.litStart),
        emissiveIntensity: 0.16,
      });
    });
  }, [geometries]);

  useEffect(() => () => {
    ridgeMaterials.forEach((m) => m.dispose());
    haloMaterial.dispose();
    haloTexture?.dispose();
    contactMaterial.dispose();
    contactTexture?.dispose();
  }, [ridgeMaterials, haloMaterial, haloTexture, contactMaterial, contactTexture]);

  useEffect(() => {
    materialsRef.current = ridgeMaterials;
    haloMaterialRef.current = haloMaterial;
  }, [ridgeMaterials, haloMaterial]);

  // Frame animation: organic floating, tilting, breathing & traveling emissive wave
  useFrame((state) => {
    if (!groupRef.current) return;
    const isReduced = getReducedMotion();
    const t = state.clock.getElapsedTime();
    const breathPeriod = HERO_CONFIG.planet.breathing.cyclePeriodSec;
    const pulseFactor = HERO_CONFIG.planet.breathing.scalePulsePercent / 100;
    const breathScale = isReduced ? 1 : 1 + Math.sin(t * (Math.PI * 2 / breathPeriod)) * pulseFactor;

    const emergence = isReduced ? 1.0 : (heroEntrance?.fingerprintEmergence ?? 1.0);
    const fpScale = isReduced ? 1.0 : (heroEntrance?.fingerprintScale ?? 1.0);

    // Subtle atmospheric halo breathing
    if (haloMaterialRef.current && !isReduced) {
      haloMaterialRef.current.opacity = (0.24 + Math.sin(t * 0.7) * 0.06) * emergence;
    }

    // Faint teal emissive pulse traveling along the ridges every ~6s (0 -> 0.25 -> 0)
    if (!isReduced) {
      const pulseCycle = HERO_CONFIG.motion.cycles.ridgePulseSec;
      const pulseProgress = (t % pulseCycle) / pulseCycle;
      const count = ridgeOrder.length;

      ridgeOrder.forEach((ridgeIdx, rank) => {
        const mat = materialsRef.current[ridgeIdx];
        if (!mat) return;
        const normalizedInner = rank / Math.max(1, count - 1);
        const dist = Math.abs(normalizedInner - pulseProgress);
        const wave = Math.exp(-((dist * 5.0) ** 2)) * HERO_CONFIG.planet.material.emissiveIntensityPulse;
        mat.emissiveIntensity = HERO_CONFIG.planet.material.emissiveIntensityIdle + wave * emergence;
      });
    }

    const curProgress =
      useHeroProgress && progress === 0
        ? (heroProgress?.current || 0)
        : (progress || 0);
    const scrollRotY = (curProgress * 22 * Math.PI) / 180;
    const scrollScale = 1 + curProgress * 0.08;

    if (!isReduced) {
      const tiltAmp = (HERO_CONFIG.planet.breathing.tiltAmplitudeDeg * Math.PI) / 180;
      groupRef.current.position.y = -0.05 + Math.sin(t * 0.55) * 0.035;
      groupRef.current.position.x = -0.15 + Math.cos(t * 0.42) * 0.025;
      groupRef.current.rotation.y = 0.14 + Math.sin(t * 0.36) * tiltAmp + scrollRotY;
      groupRef.current.rotation.x = 0.24 + Math.cos(t * 0.30) * (tiltAmp * 0.7);
      groupRef.current.rotation.z = -0.04 + Math.sin(t * 0.40) * (tiltAmp * 0.3);
    } else {
      groupRef.current.position.set(-0.15, -0.05, 0);
      groupRef.current.rotation.y = 0.14 + scrollRotY;
      groupRef.current.rotation.x = 0.24;
      groupRef.current.rotation.z = -0.04;
    }

    groupRef.current.scale.setScalar(breathScale * scrollScale * fpScale * HERO_CONFIG.planet.scaleMultiplier);
  });

  return (
    <group
      ref={groupRef}
      position={[-0.15, -0.05, 0]}
      rotation={[0.24, 0.14, -0.04]}
    >
      {/* Soft atmospheric halo plane behind the core (scoped inside scene zone) */}
      <mesh
        ref={haloMeshRef}
        position={[0, 0, -0.25]}
        material={haloMaterial}
      >
        <planeGeometry args={[7.2, 7.2]} />
      </mesh>

      {/* Crisp contact separation plane behind the ridges for depth clarity */}
      <mesh
        position={[0, 0, -0.05]}
        material={contactMaterial}
      >
        <planeGeometry args={[5.2, 5.2]} />
      </mesh>

      {/* 16 Raised Sculptural Fingerprint Ridges with silky smooth subdivision & vertex normals */}
      {geometries.map((geom, idx) => (
        <mesh
          key={`ridge-${idx}`}
          geometry={geom}
          material={ridgeMaterials[idx]}
          position={[0, 0, 0.05]}
        />
      ))}
    </group>
  );
}
