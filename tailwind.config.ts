import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          900: '#0a0e10',
          800: '#11161a',
          700: '#1a2228',
          600: '#2a343b',
        },
        brand: {
          blue: '#004982',
          'blue-deep': '#00325a',
          'blue-ink': '#001a30',
          olive: '#3b5c26',
          lime: '#87bd2e',
          'lime-soft': '#c7e59a',
        },
        bone: {
          50: '#fafaf7',
          100: '#f3f3ee',
          200: '#e7e7df',
          300: '#cfcfc4',
        },
      },
    },
  },
  plugins: [],
};

export default config;
