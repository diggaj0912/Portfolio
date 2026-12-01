/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05050a', // page background
          900: '#0a0a12', // raised surface
          800: '#11111b', // card
          700: '#1a1a27',
        },
        fog: {
          50: '#f5f5f7', // primary text
          200: '#d4d4e0',
          400: '#9a9aae', // secondary text
          500: '#6e6e84', // tertiary
        },
        accent: {
          DEFAULT: '#7c6cff', // electric violet
          soft: '#a5a3ff',
          blue: '#3b82f6',
          cyan: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.25rem, 9.5vw, 9.5rem)', { lineHeight: '0.9', letterSpacing: '-0.045em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
      },
      maxWidth: { site: '1320px' },
      transitionTimingFunction: { 'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)' },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%, -4%, 0) scale(1.08)' },
          '66%': { transform: 'translate3d(-5%, 5%, 0) scale(0.96)' },
        },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        scrollcue: {
          '0%': { transform: 'translateY(-100%)' },
          '60%, 100%': { transform: 'translateY(220%)' },
        },
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        'drift-slow': 'drift 34s ease-in-out infinite reverse',
        marquee: 'marquee 40s linear infinite',
        scrollcue: 'scrollcue 2.2s cubic-bezier(0.65,0,0.35,1) infinite',
      },
    },
  },
  plugins: [],
};
