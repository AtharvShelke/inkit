import type React from 'react';

/**
 * Updates CSS variables (--mx, --my) on the hovered element for
 * Linear/Stripe-style pointer-tracking radial border & surface illumination.
 * Zero React re-renders; GPU-friendly.
 */
export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch') return;
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}px`);
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}px`);
}
