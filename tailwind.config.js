/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff3f0',
          100: '#ffe2da',
          200: '#ffc5b5',
          300: '#ff9d82',
          400: '#ff6d47',
          500: '#f04e23',
          600: '#d93d16',
          700: '#b52f0f',
          800: '#932912',
          900: '#792614',
          950: '#421006',
        },
        medici: {
          50: '#edf2f7',
          100: '#d6e1ed',
          200: '#adc4db',
          300: '#7aa0c4',
          400: '#4b79a6',
          500: '#2b5885',
          600: '#1d4166',
          700: '#163352',
          800: '#122740',
          900: '#0e2035',
          950: '#0b1a2b',
        },
        lemon: {
          50: '#fefef2',
          100: '#fdfce0',
          200: '#fbf5b7',
          300: '#f7ee9e',
          400: '#f2e26d',
          500: '#e7ce3b',
          600: '#cbb024',
          700: '#a2881c',
          800: '#856d1d',
          900: '#715b1e',
          950: '#42330d',
        },
        isabella: {
          50: '#fcfaf6',
          100: '#f4efe6',
          200: '#ede6d8',
          300: '#e2d8c5',
          400: '#d1c3ab',
          500: '#bca98c',
          600: '#a58f71',
          700: '#89745a',
          800: '#70604c',
          900: '#5c4f40',
          950: '#312921',
        },
        dark: {
          bg: '#0b1a2b',
          card: '#122740',
          border: '#1d3a5c',
          hover: '#1a3554',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
