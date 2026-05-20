/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        dark: '#0A0F1E',
        primary: {
          50:  '#e6f4f7',
          100: '#cce9ef',
          200: '#99d3de',
          300: '#66bcce',
          400: '#33a6bd',
          500: '#0A7E9A',
          600: '#08657b',
          700: '#064c5c',
          800: '#04333e',
          900: '#021a1f',
        },
        accent: {
          50:  '#e8fbfe',
          100: '#d1f6fd',
          200: '#a3eefb',
          300: '#75e5f8',
          400: '#47ddf6',
          500: '#14D4EE',
          600: '#10aabe',
          700: '#0c7f8f',
          800: '#08555f',
          900: '#042a30',
        },
        neutral: {
          50:  '#F5F8FA',
          100: '#edf1f4',
          200: '#dce4ea',
          300: '#c2cdd6',
          400: '#94A3B8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        display: ['Barlow Condensed', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['96px', { lineHeight: '1.0', letterSpacing: '0.04em' }],
      },
      boxShadow: {
        'brand-sm': '0 2px 8px rgba(10, 126, 154, 0.15)',
        'brand':    '0 4px 20px rgba(10, 126, 154, 0.2)',
        'brand-lg': '0 8px 40px rgba(10, 126, 154, 0.25)',
        'brand-xl': '0 16px 60px rgba(10, 126, 154, 0.3)',
        'electric-sm': '0 2px 8px rgba(20, 212, 238, 0.15)',
        'electric':    '0 0 20px rgba(20, 212, 238, 0.35)',
        'electric-lg': '0 0 40px rgba(20, 212, 238, 0.5)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to top, #0A0F1E 30%, rgba(10,15,30,0.55) 65%, rgba(10,15,30,0.2) 100%)',
        'teal-gradient': 'linear-gradient(to right, #0A7E9A, #14D4EE)',
        'dark-card': 'linear-gradient(135deg, rgba(10,15,30,0.9) 0%, rgba(10,15,30,0.7) 100%)',
      },
      maxWidth: {
        'content': '1280px',
        'prose-lg': '700px',
        'hero-text': '900px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'shimmer': 'shimmer 2s infinite linear',
        'float': 'float 6s ease-in-out infinite',
        'draw-check': 'drawCheck 0.6s ease-out forwards',
        'count-up': 'countUp 2s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drawCheck: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
