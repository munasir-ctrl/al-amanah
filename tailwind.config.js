/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#25408f',
          blueDark: '#1b306e',
          blueLight: '#eef3fb',
          green: '#7ac143',
          greenDark: '#63a631',
          greenLight: '#f2faec',
        },
        primary: {
          50: '#eef3fb',
          100: '#d7e3f6',
          200: '#b5caed',
          300: '#85a9e0',
          400: '#5381cf',
          500: '#3261bd',
          600: '#25408f',
          700: '#1f377b',
          800: '#1b306e',
          900: '#172758',
          950: '#0f1939',
        },
        accent: {
          50: '#f2faec',
          100: '#e1f4d3',
          200: '#c5eaab',
          300: '#9fd979',
          400: '#7ac143',
          500: '#63a631',
          600: '#4d8424',
          700: '#3e681f',
          800: '#34541e',
          900: '#2c471c',
        },
        navy: {
          50: '#f4f7fb',
          100: '#e4ebf4',
          200: '#c9d7e8',
          300: '#9fb8d6',
          400: '#6e92be',
          500: '#4b71a3',
          600: '#375886',
          700: '#2d476d',
          800: '#25408f',
          900: '#192b61',
          950: '#0f1939',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(25, 43, 97, 0.08)',
        card: '0 2px 14px -4px rgba(25, 43, 97, 0.08)',
        premium: '0 10px 28px -10px rgba(25, 43, 97, 0.14)',
        glowBlue: '0 12px 32px -8px rgba(37, 64, 143, 0.35)',
        glowGreen: '0 12px 32px -8px rgba(122, 193, 67, 0.35)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.8s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.04)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};