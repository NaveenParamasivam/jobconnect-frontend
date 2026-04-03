/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Clash Display"', '"DM Sans"', 'sans-serif'],
        sans:    ['"DM Sans"',       'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c2d2ff',
          300: '#94afff',
          400: '#6188ff',
          500: '#3d65fa',
          600: '#2347ef',
          700: '#1b36d6',
          800: '#1c2fad',
          900: '#1c2d89',
          950: '#141c57',
        },
        surface: {
          DEFAULT: '#0f1117',
          50:  '#f8f9fc',
          100: '#f0f2f8',
          200: '#e2e6f0',
          800: '#1a1d2e',
          900: '#0f1117',
          950: '#080a10',
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(61,101,250,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(61,101,250,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'slide-in':   'slideIn 0.4s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
        'pop-in':     'popIn 0.25s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'slide-down': 'slideDown 0.2s ease forwards',
      },
      keyframes: {
        fadeUp:    { from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:    { from: { opacity: 0 }, to: { opacity: 1 } },
        slideIn:   { from: { opacity: 0, transform: 'translateX(-14px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer:   { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
        popIn:     { '0%': { opacity: 0, transform: 'scale(0.85)' }, '70%': { transform: 'scale(1.06)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        slideDown: { from: { opacity: 0, transform: 'translateY(-6px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      boxShadow: {
        'glow':      '0 0 40px rgba(61,101,250,0.3)',
        'glow-sm':   '0 0 20px rgba(61,101,250,0.2)',
        'card':      '0 1px 3px rgba(0,0,0,0.06), 0 6px 20px rgba(0,0,0,0.05)',
        'card-hover':'0 4px 12px rgba(0,0,0,0.09), 0 16px 40px rgba(0,0,0,0.07)',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
