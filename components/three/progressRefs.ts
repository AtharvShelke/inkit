/**
 * Module-level 3D progress refs (0-1) updated on scroll.
 * Avoids React re-renders per animation frame while driving 3D interpolation
 * across the single WebGL canvas.
 */

export const heroProgress = {
  current: 0,
};

export const architectureProgress = {
  current: 0,
};

export const ctaProgress = {
  current: 0,
};

export const ctaHoverState = {
  isHovered: false,
};

export function setHeroProgress(value: number) {
  heroProgress.current = Math.max(0, Math.min(1, value));
}

export function setArchitectureProgress(value: number) {
  architectureProgress.current = Math.max(0, Math.min(1, value));
}

export function setCtaProgress(value: number) {
  ctaProgress.current = Math.max(0, Math.min(1, value));
}

export function setCtaHovered(value: boolean) {
  ctaHoverState.isHovered = value;
}

