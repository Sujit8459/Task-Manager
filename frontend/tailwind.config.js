/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        // Core "indigo workspace" palette
        canvas: {
          light: '#F6F6FB',
          dark: '#12121C',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1B1B29',
        },
        primary: {
          DEFAULT: '#5B5FEF',
          50: '#EEEEFD',
          100: '#DCDCFB',
          200: '#B9B9F7',
          300: '#9696F3',
          400: '#7373EF',
          500: '#5B5FEF',
          600: '#3E3FD8',
          700: '#2F2FAA',
          800: '#22227C',
          900: '#15154E',
        },
        // Priority accents
        priorityLow: '#14B8A6',
        priorityMedium: '#F59E0B',
        priorityHigh: '#F43F5E',
        // Status accents
        statusPending: '#94A3B8',
        statusProgress: '#3B82F6',
        statusCompleted: '#10B981',
      },
      boxShadow: {
        card: '0 1px 2px rgba(21, 21, 78, 0.04), 0 8px 24px -8px rgba(21, 21, 78, 0.10)',
        cardHover: '0 4px 10px rgba(21, 21, 78, 0.08), 0 16px 32px -12px rgba(21, 21, 78, 0.16)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out',
        scaleIn: 'scaleIn 0.18s ease-out',
      },
    },
  },
  plugins: [],
};
