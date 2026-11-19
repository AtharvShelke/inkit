'use client';

import  { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { View, PerformanceMonitor } from '@react-three/drei';
import { CanvasFrameClear } from './CanvasFrameClear';
import {
  canRender3D,
  subscribeSceneVisibility,
  getSceneVisibilitySnapshot,
} from './sceneVisibility';

export default function SceneCanvas() {
  const [mounted] = useState<boolean>(() => canRender3D());
  const [dpr, setDpr] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    const maxDpr = window.innerWidth < 1024 ? 1.25 : 1.5;
    return Math.min(window.devicePixelRatio || 1, maxDpr);
  });

  const isVisible = useSyncExternalStore(
    subscribeSceneVisibility,
    getSceneVisibilitySnapshot,
    () => false
  );

  // Update DPR on resize (cap: 1.5 desktop, 1.25 mobile)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateDpr = () => {
      const maxDpr = window.innerWidth < 1024 ? 1.25 : 1.5;
      setDpr(Math.min(window.devicePixelRatio || 1, maxDpr));
    };

    window.addEventListener('resize', updateDpr, { passive: true });
    return () => window.removeEventListener('resize', updateDpr);
  }, []);

  const handleDecline = useCallback(() => {
    setDpr(1.0);
  }, []);

  const pathname = usePathname();

  // If on homepage ('/'), the Imprint experience renders its own dedicated single canvas
  // If 3D is disabled (reduced motion, saveData, no WebGL) or not yet idle-mounted, render 0 canvas
  if (pathname === '/' || !mounted || !canRender3D()) {
    return null;
  }

  return (
    <div
      id="scene-canvas-container"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      style={{ pointerEvents: 'none' }}
    >
      <Canvas
        aria-hidden="true"
        dpr={dpr}
        frameloop={isVisible ? 'always' : 'never'}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        gl={{
          powerPreference: 'high-performance',
          antialias: true,
          stencil: false,
          alpha: true,
          premultipliedAlpha: true,
          preserveDrawingBuffer: false,
          depth: true,
          outputColorSpace: THREE.SRGBColorSpace,
          toneMapping: THREE.AgXToneMapping,
          toneMappingExposure: 1,
        }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          const debugWindow = window as unknown as { __SCREENSHOT?: string; __sceneCanvasDebug?: Record<string, unknown> };
          const screenshotMode = debugWindow.__SCREENSHOT === '1' || process.env.NEXT_PUBLIC_SCREENSHOT === '1';

          if (screenshotMode) {
            let pixelSampling = false;
            let nextPixelSample = 0;
            let lastPixelSample: Record<string, unknown> | null = null;
            const pixelSamples: Record<string, unknown>[] = [];
            const previous = debugWindow.__sceneCanvasDebug ?? {};
            debugWindow.__sceneCanvasDebug = {
              ...previous,
              getRendererState: () => ({
                autoClear: gl.autoClear,
                clearColor: `#${gl.getClearColor(new THREE.Color()).getHexString()}`,
                clearAlpha: gl.getClearAlpha(),
                contextAttributes: gl.getContext().getContextAttributes(),
                toneMapping: gl.toneMapping,
                sceneBackground: scene.background,
                renderCalls: gl.info.render.calls,
              }),
              startPixelSampling: () => { pixelSampling = true; nextPixelSample = 0; },
              stopPixelSampling: () => { pixelSampling = false; },
              getLastPixelSample: () => lastPixelSample,
              getPixelSamples: () => pixelSamples,
            };

            const render = gl.render.bind(gl);
            gl.render = (scene, camera) => {
              if (gl.getScissorTest()) gl.clear(true, true, true);
              const result = render(scene, camera);
              if (pixelSampling && performance.now() >= nextPixelSample) {
                nextPixelSample = performance.now() + 750;
                const canvas = gl.domElement;
                const pixels = new Uint8Array(canvas.width * canvas.height * 4);
                const context = gl.getContext();
                context.readPixels(0, 0, canvas.width, canvas.height, context.RGBA, context.UNSIGNED_BYTE, pixels);
                const scaleX = canvas.width / canvas.clientWidth;
                const scaleY = canvas.height / canvas.clientHeight;
                const views = ['#hero-visual', '#scene-architecture', '#consultation']
                  .map((selector) => document.querySelector(selector)?.getBoundingClientRect())
                  .filter((rect): rect is DOMRect => !!rect && rect.width > 0 && rect.height > 0)
                  .map((rect) => ({
                    left: Math.floor(rect.left * scaleX) - 1,
                    right: Math.ceil(rect.right * scaleX) + 1,
                    top: Math.floor(rect.top * scaleY) - 1,
                    bottom: Math.ceil(rect.bottom * scaleY) + 1,
                  }));
                let inside = 0;
                let outside = 0;
                let teal = 0;
                let black = 0;
                let corePixels = 0;
                let coreTeal = 0;
                let coreBlack = 0;
                const outsidePoints: { x: number; y: number }[] = [];
                const hero = views[0];
                const anchorEl = document.querySelector('#hero-core-anchor');
                const anchorRect = anchorEl?.getBoundingClientRect();
                const heroCoreBox = anchorRect && anchorRect.width > 0
                  ? {
                      left: Math.floor(anchorRect.left * scaleX),
                      right: Math.ceil(anchorRect.right * scaleX),
                      top: Math.floor(anchorRect.top * scaleY),
                      bottom: Math.ceil(anchorRect.bottom * scaleY),
                    }
                  : hero;
                for (let y = 0; y < canvas.height; y++) {
                  for (let x = 0; x < canvas.width; x++) {
                    const i = (y * canvas.width + x) * 4;
                    if (pixels[i + 3] === 0) continue;
                    const pixelX = x + 0.5;
                    const pixelY = y + 0.5;
                    const inView = views.some((rect) => pixelX >= rect.left && pixelX < rect.right && pixelY >= canvas.height - rect.bottom && pixelY < canvas.height - rect.top);
                    if (inView) inside += 1; else { outside += 1; if (outsidePoints.length < 8) outsidePoints.push({ x, y }); }
                    const isTeal = pixels[i + 1] > pixels[i] * 1.15 && pixels[i + 1] > pixels[i + 2] * 0.72 && pixels[i + 1] > 45;
                    if (isTeal) teal += 1;
                    if (pixels[i] <= 10 && pixels[i + 1] <= 10 && pixels[i + 2] <= 10) black += 1;
                    if (heroCoreBox && x >= (heroCoreBox.left + heroCoreBox.right) / 2 - 0.12 * (heroCoreBox.right - heroCoreBox.left) && x <= (heroCoreBox.left + heroCoreBox.right) / 2 + 0.12 * (heroCoreBox.right - heroCoreBox.left) && y >= canvas.height - ((heroCoreBox.top + heroCoreBox.bottom) / 2 + 0.12 * (heroCoreBox.bottom - heroCoreBox.top)) && y <= canvas.height - ((heroCoreBox.top + heroCoreBox.bottom) / 2 - 0.12 * (heroCoreBox.bottom - heroCoreBox.top))) {
                      // Ignore sub-50% antialiased edges: premultiplied RGB there
                      // trends toward the transparent black clear color, not ink.
                      if (pixels[i + 3] >= 128) {
                        corePixels += 1;
                        if (isTeal) coreTeal += 1;
                        if (pixels[i] <= 10 && pixels[i + 1] <= 10 && pixels[i + 2] <= 10) coreBlack += 1;
                      }
                    }
                  }
                }
                const sample = { inside, outside, teal, black, corePixels, coreTeal, coreBlack, outsidePoints, width: canvas.width, height: canvas.height };
                lastPixelSample = sample;
                pixelSamples.push(sample);
              }
              return result;
            };
          }
        }}
        className="w-full h-full block pointer-events-none"
        style={{ pointerEvents: 'none' }}
      >
        <CanvasFrameClear />
        <PerformanceMonitor onDecline={handleDecline} />
        <View.Port />
      </Canvas>
    </div>
  );
}
