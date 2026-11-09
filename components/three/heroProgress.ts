/**
 * Module-level hero progress ref (0-1) updated on scroll.
 * Avoids React re-renders per animation frame while allowing external
 * components (such as future Prompt 6 scene transitions) to poll or read progress.
 */
export const heroProgress = {
  current: 0,
};

export function setHeroProgress(value: number) {
  heroProgress.current = Math.max(0, Math.min(1, value));
}

