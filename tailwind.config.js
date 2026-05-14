/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Cormorant Garamond"', 'Georgia', 'serif'],
        'mono': ['"Courier Prime"', 'Courier', 'monospace'],
      },
      colors: {
        'noir': {
          950: '#0a0806',
          900: '#12100d',
          800: '#1e1a14',
          700: '#2d2820',
          600: '#3d3628',
        },
        'gold': {
          DEFAULT: '#c9a84c',
          light: '#e4c76b',
          dark: '#9b7d30',
          pale: '#f0e4b8',
        },
        'crimson': {
          DEFAULT: '#8b1a1a',
          light: '#b52525',
          dark: '#5c0f0f',
        },
        'ivory': {
          DEFAULT: '#f5f0e8',
          dark: '#e8e0d0',
        },
        'slate-noir': '#9ea3a8',
      },
      animation: {
        'flicker': 'flicker 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
          '75%': { opacity: '0.95' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
