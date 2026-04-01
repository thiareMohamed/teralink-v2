import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          light: '#F8FAFC',
          dark: '#0F172A',
        },
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        accent: {
          cyan: '#22d3ee',
          purple: '#a78bfa',
        },
      },
      boxShadow: {
        soft: '0 2px 15px -3px rgba(15, 23, 42, 0.08), 0 10px 20px -2px rgba(15, 23, 42, 0.04)',
        'soft-lg': '0 10px 40px -10px rgba(79, 70, 229, 0.15), 0 4px 24px -4px rgba(15, 23, 42, 0.08)',
        'soft-dark': '0 2px 20px -2px rgba(0, 0, 0, 0.4)',
        glow: '0 0 0 1px rgba(99, 102, 241, 0.2), 0 8px 32px -8px rgba(99, 102, 241, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
} satisfies Config
