'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { WebGLRenderer } from 'three';
import { getSceneVisibilitySnapshot, subscribeSceneVisibility } from './sceneVisibility';

function clearFullCanvas(gl: WebGLRenderer, width: number, height: number) {
  gl.setScissorTest(false);
  gl.setViewport(0, 0, width, height);
  gl.setClearColor(0x000000, 0);
  gl.clear(true, true, true);
}

/** Runs at R3F's default priority (0), before Drei View's positive render priorities. */
export function CanvasFrameClear() {
  const { gl, size } = useThree();
  const isVisible = useSyncExternalStore(subscribeSceneVisibility, getSceneVisibilitySnapshot, () => false);

  useFrame(() => clearFullCanvas(gl, size.width, size.height), 0);

  useEffect(() => {
    if (isVisible) return;
    clearFullCanvas(gl, size.width, size.height);
    const debug = window as unknown as { __SCREENSHOT?: string; __sceneCanvasDebug?: Record<string, unknown> };
    if (debug.__SCREENSHOT === '1' || process.env.NEXT_PUBLIC_SCREENSHOT === '1') {
      const canvas = gl.domElement;
      const context = gl.getContext();
      const pixels = new Uint8Array(canvas.width * canvas.height * 4);
      context.readPixels(0, 0, canvas.width, canvas.height, context.RGBA, context.UNSIGNED_BYTE, pixels);
      let nonTransparentPixels = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 0) nonTransparentPixels += 1;
      debug.__sceneCanvasDebug = {
        ...debug.__sceneCanvasDebug,
        lastHiddenClear: { nonTransparentPixels },
      };
    }
  }, [gl, isVisible, size.height, size.width]);

  return null;
}
