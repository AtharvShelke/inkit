/**
 * Mutable scroll progress store for the product page v2.
 * Updated directly by GSAP ScrollTrigger onUpdate and read inside R3F useFrame
 * so scrolling triggers zero React re-renders.
 */
export const productScrollRef = {
  pageProgress: 0,
  openItUpProgress: 0,
  activeLayerIndex: 0,
  hoveredLayerIndex: -1,
};

export function setHoveredLayerIndex(idx: number) {
  productScrollRef.hoveredLayerIndex = idx;
}
