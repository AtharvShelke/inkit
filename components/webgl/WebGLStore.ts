'use client';

export type SectionId = 
  | 'hero' 
  | 'about' 
  | 'architecture'
  | 'services' 
  | 'process' 
  | 'industries' 
  | 'chatink'
  | 'roi'
  | 'cases' 
  | 'gcc'
  | 'global'
  | 'consultation' 
  | 'cta'
  | 'footer'
  | 'inner';

export interface WebGLState {
  mouse: {
    x: number;
    y: number;
    targetX: number;
    targetY: number;
    vx: number;
    vy: number;
  };
  scroll: {
    progress: number;
    scrollY: number;
    velocity: number;
    activeSection: SectionId;
    sectionProgress: number;
  };
  performance: {
    dpr: number;
    tier: 'high' | 'medium' | 'low';
    fps: number;
  };
  supported: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
}

// Global singleton state accessed by canvas and UI
export const webGLState: WebGLState = {
  mouse: { x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, vy: 0 },
  scroll: { progress: 0, scrollY: 0, velocity: 0, activeSection: 'hero', sectionProgress: 0 },
  performance: { dpr: 1.5, tier: 'high', fps: 60 },
  supported: true,
  reducedMotion: false,
  isMobile: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeWebGL(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function notifyWebGL() {
  listeners.forEach((fn) => fn());
}

export function setActiveSection(section: SectionId, sectionProgress: number = 0) {
  if (webGLState.scroll.activeSection !== section || Math.abs(webGLState.scroll.sectionProgress - sectionProgress) > 0.05) {
    webGLState.scroll.activeSection = section;
    webGLState.scroll.sectionProgress = sectionProgress;
    notifyWebGL();
  }
}

export function setMousePosition(x: number, y: number, vx: number = 0, vy: number = 0) {
  webGLState.mouse.targetX = x;
  webGLState.mouse.targetY = y;
  webGLState.mouse.vx = vx;
  webGLState.mouse.vy = vy;
}
