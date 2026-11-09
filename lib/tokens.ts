/**
 * Ink IT Solutions — Depth, Light & Elevation Tokens
 * Defines a consistent 4-level elevation system with top-left (315°) directional light.
 */

export const ELEVATION = {
  // L0: Canvas base
  l0: {
    bg: '#fcfbf9',
    border: 'transparent',
    shadow: 'none',
  },
  // L1: Flat Surface (Cards, panels, content rows)
  l1: {
    bg: '#ffffff',
    border: '1px solid rgba(24, 24, 27, 0.07)',
    shadow: '0 1px 3px rgba(0, 0, 0, 0.02), 0 4px 12px rgba(0, 0, 0, 0.03)',
  },
  // L2: Raised Surface (Active cards, hover states, focused modules)
  l2: {
    bg: '#ffffff',
    border: '1px solid rgba(0, 163, 151, 0.35)',
    shadow: '0 8px 24px -6px rgba(0, 163, 151, 0.12), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
  },
  // L3: Floating Overlay (Dropdowns, command palette, persistent nav dock)
  l3: {
    bg: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(24, 24, 27, 0.1)',
    shadow: '0 20px 48px -12px rgba(0, 0, 0, 0.12), 0 0 1px rgba(0, 0, 0, 0.15)',
  },
} as const;

export const BRAND_COLORS = {
  // Brand core (design.md §2)
  forest900: '#1f3d2b',
  forest700: '#3f7a55',
  forest500: '#5b9a6f',
  mint200: '#cfe6d3',
  teal500: '#00a397',
  teal600: '#00857b',
  teal100: '#e6f6f4',

  // Playful accents
  coral500: '#ee6f6c',
  amber400: '#f7bf6c',
  periwinkle400: '#7f95d8',
  plum700: '#4b3f8f',

  // Neutrals & text
  canvas: '#fcfbf9',
  cream100: '#f5f4f0',
  cream200: '#ebe8df',
  ink950: '#111513',
  textStrong: '#18181b',
  textBody: '#3f4a44',
  textMuted: '#6b7770',

  // Backward compatibility aliases
  teal: '#00a397',
  tealLight: '#e6f6f4',
  tealDark: '#00857b',
  forest: '#3f7a55',
  azure: '#1976d2',
  dark: '#18181b',
  slate: '#64748b',
  surface: '#f8f7f4',
} as const;
