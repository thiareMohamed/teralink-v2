import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  content: ['./app/**/*.{vue,js,ts}', './components/**/*.{vue,js,ts}', './layouts/**/*.vue'],
  theme: {
    extend: {
      colors: {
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
          900: '#312e81'
        },
        accent: {
          purple: '#A78BFA',
          cyan: '#22D3EE'
        },
        surface: {
          light: '#F8FAFC',
          dark: '#0F172A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15, 23, 42, 0.15)',
        premium: '0 20px 45px -20px rgba(79, 70, 229, 0.35)'
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem'
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
        'mesh-light':
          'radial-gradient(circle at 10% 20%, rgba(79,70,229,0.14), transparent 38%), radial-gradient(circle at 90% 10%, rgba(34,211,238,0.15), transparent 42%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite'
      }
    }
  }
}
