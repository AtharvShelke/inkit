'use client';

import { getReducedMotion } from '@/lib/motion';

// Hero view is visible by default on initial page load (top of viewport)
const visibleViews = new Set<string>(['hero']);
let isDocumentHidden = typeof document !== 'undefined' ? document.hidden : false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
  updateDebugHook();
}

function updateDebugHook() {
  if (typeof window !== 'undefined') {
    const debugWindow = window as unknown as { __SCREENSHOT?: string; __sceneCanvasDebug?: Record<string, unknown> };
    if (debugWindow.__SCREENSHOT !== '1' && process.env.NEXT_PUBLIC_SCREENSHOT !== '1') {
      delete debugWindow.__sceneCanvasDebug;
      return;
    }
    const previous = debugWindow.__sceneCanvasDebug ?? {};
    (window as unknown as { __sceneCanvasDebug?: object }).__sceneCanvasDebug = {
      startPixelSampling: () => {},
      stopPixelSampling: () => {},
      ...previous,
      getFrameloop: () => (isAnyViewVisible() ? 'always' : 'never'),
      getVisibleViews: () => Array.from(visibleViews),
      isDocumentHidden: () => isDocumentHidden,
      isAnyVisible: () => isAnyViewVisible(),
    };
  }
}

// Initial setup of document visibility listener
if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    isDocumentHidden = document.hidden;
    notify();
  });
  updateDebugHook();
}

export function setViewVisible(id: string, isVisible: boolean) {
  const isAtHero =
    id === 'hero' &&
    typeof window !== 'undefined' &&
    window.scrollY < window.innerHeight * 1.5;

  if (isVisible || isAtHero) {
    visibleViews.add(id);
  } else {
    visibleViews.delete(id);
  }
  notify();
}

export function isAnyViewVisible(): boolean {
  if (isDocumentHidden) return false;
  return visibleViews.size > 0;
}

export function isViewVisible(id: string): boolean {
  if (isDocumentHidden) return false;
  return visibleViews.has(id);
}

export function subscribeSceneVisibility(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function getSceneVisibilitySnapshot(): boolean {
  return isAnyViewVisible();
}

let cachedWebGLSupport: boolean | null = null;
export function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLSupport = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

export function checkSaveData(): boolean {
  if (typeof navigator === 'undefined') return false;
  // @ts-expect-error navigator.connection is standard in modern browsers
  return navigator.connection && navigator.connection.saveData === true;
}

export function canRender3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (getReducedMotion()) return false;
  if (checkSaveData()) return false;
  return checkWebGLSupport();
}
