/**
 * Ink IT Solutions — Unified Motion & Animation Architecture
 * Single source of truth for all durations, easings, stagger, and reveal presets.
 * Shared across GSAP, Motion (framer-motion), and WebGL/Shader timings.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely on client side and expose for QA
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  (window as unknown as { gsap?: typeof gsap; ScrollTrigger?: typeof ScrollTrigger }).gsap = gsap;
  (window as unknown as { gsap?: typeof gsap; ScrollTrigger?: typeof ScrollTrigger }).ScrollTrigger = ScrollTrigger;
}

export const MOTION = {
  durations: {
    micro: 0.18,       // 180ms - Button taps, icon morphs, cursor dots
    base: 0.35,        // 350ms - Card elevations, tab transitions, hover states
    deliberate: 0.65,  // 650ms - Modal expansion, section reveals, drawer wipes
    grand: 1.1,        // 1100ms - Hero entrance, architectural stage handoffs
    scene: 1.4,        // 1400ms - Full scene boundary transitions
  },
  easings: {
    // Enterprise motion curves
    smooth: [0.16, 1, 0.3, 1] as const,       // Precision mechanical settling (Apple/Linear feel)
    expressive: [0.22, 1, 0.36, 1] as const,  // Organic liquid ink flow
    snap: [0.4, 0, 0.2, 1] as const,          // Data packet velocity snap
    sharp: [0.4, 0, 0.2, 1] as const,         // Alias
  },
  easingsCss: {
    smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
    expressive: 'cubic-bezier(0.22, 1, 0.36, 1)',
    snap: 'cubic-bezier(0.4, 0, 0.2, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  stagger: {
    text: 0.035,       // Text line/word reveals
    cards: 0.08,       // Card grids and orbital nodes
    logos: 0.02,       // Client wall logo cascade
    // Backward compatibility aliases
    fast: 0.035,
    base: 0.07,
    slow: 0.12,
  },
  waveDrift: {
    back: 8,
    mid: 6,
    front: 3,
    backY: 6,
    midY: 4,
    frontY: 2,
    revealScale: 0.72,
    revealOffsetPercent: 12,
  },
} as const;

export const GSAP_EASE = {
  smooth: 'power3.out',               // cubic-bezier(.16,1,.3,1)
  expressive: 'expo.out',             // cubic-bezier(.22,1,.36,1)
  snap: 'power2.inOut',
  sharp: 'power2.inOut',
  elastic: 'elastic.out(1, 0.6)',     // accent blob pop only
  kinetic: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

// Motion (formerly framer-motion) reusable reveal variants
export const REVEAL_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      transition: {
        duration: MOTION.durations.base,
        ease: MOTION.easings.smooth,
        delay: custom * MOTION.stagger.base,
      },
    }),
  },
  slideUp: {
    hidden: { opacity: 0, y: 24 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION.durations.deliberate,
        ease: MOTION.easings.smooth,
        delay: custom * MOTION.stagger.base,
      },
    }),
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: MOTION.durations.base,
        ease: MOTION.easings.expressive,
        delay: custom * MOTION.stagger.base,
      },
    }),
  },
  maskReveal: {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
    visible: (custom: number = 0) => ({
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      transition: {
        duration: MOTION.durations.deliberate,
        ease: MOTION.easings.smooth,
        delay: custom * MOTION.stagger.base,
      },
    }),
  },
};

export function getReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function registerGsapPlugins() {
  if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }
}

export const MOTION_TOKENS = {
  durations: {
    fast: 0.28,
    base: 0.55,
    slow: 0.9,
    cinematic: 1.25,
  },
  ease: {
    outExpo: [0.16, 1, 0.3, 1] as const,
    inOutCubic: [0.65, 0, 0.35, 1] as const,
    smooth: [0.22, 1, 0.36, 1] as const,
    appleSpring: { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.85 },
  },
  gsapEase: {
    outExpo: 'power3.out',
    inOut: 'power2.inOut',
  },
};

export function useReducedMotionPref(): boolean {
  if (typeof window === 'undefined') return false;
  return getReducedMotion();
}
