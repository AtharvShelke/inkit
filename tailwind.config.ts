import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand core (§2)
        forest: {
          900: '#1f3d2b',
          700: '#3f7a55',
          500: '#5b9a6f',
          DEFAULT: '#3f7a55',
        },
        mint: {
          200: '#cfe6d3',
          DEFAULT: '#cfe6d3',
        },
        teal: {
          100: '#e6f6f4',
          500: '#00a397',
          600: '#00857b',
          DEFAULT: '#00a397',
        },
        // Playful accents
        coral: {
          500: '#ee6f6c',
          DEFAULT: '#ee6f6c',
        },
        amber: {
          400: '#f7bf6c',
          DEFAULT: '#f7bf6c',
        },
        periwinkle: {
          400: '#7f95d8',
          DEFAULT: '#7f95d8',
        },
        plum: {
          700: '#4b3f8f',
          DEFAULT: '#4b3f8f',
        },
        // Neutrals
        canvas: '#fcfbf9',
        cream: {
          100: '#f5f4f0',
          200: '#ebe8df',
          DEFAULT: '#f5f4f0',
        },
        'ink-950': '#111513',
        // Text tiers
        text: {
          strong: '#18181b',
          body: '#3f4a44',
          muted: '#6b7770',
        },
        // Backward compatibility aliases
        'ink-teal': '#00a397',
        'ink-teal-light': '#e6f6f4',
        'ink-teal-dark': '#00857b',
        'ink-forest': '#3f7a55',
        'ink-blue': '#1976d2',
        'ink-cream': '#f5f4f0',
        'ink-forest-900': '#1f3d2b',
        'ink-forest-700': '#3f7a55',
        'ink-forest-500': '#5b9a6f',
        'ink-mint-200': '#cfe6d3',
        'ink-teal-500': '#00a397',
        'ink-teal-600': '#00857b',
        'ink-teal-100': '#e6f6f4',
        'ink-coral-500': '#ee6f6c',
        'ink-amber-400': '#f7bf6c',
        'ink-periwinkle-400': '#7f95d8',
        'ink-plum-700': '#4b3f8f',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;

