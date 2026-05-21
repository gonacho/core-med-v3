/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        dark: '#1A2332',
        primary: {
          50:  '#e6eef6',
          100: '#cddded',
          200: '#9bbcdb',
          300: '#699ac8',
          400: '#3779b6',
          500: '#004A98',
          600: '#003b7a',
          700: '#002c5b',
          800: '#001d3d',
          900: '#000e1e',
        },
        accent: {
          50:  '#fbeaea',
          100: '#f6d4d3',
          200: '#eda9a8',
          300: '#e47e7c',
          400: '#db5351',
          500: '#DB504A',
          600: '#af403b',
          700: '#83302c',
          800: '#58201e',
          900: '#2c100f',
        },
        soft: {
          DEFAULT: '#C5D5E4',
          50: '#f5f8fb',
          100: '#e8f0f6',
          200: '#C5D5E4',
          300: '#a2bace',
          400: '#7f9fb8',
          500: '#5c84a2',
        },
        neutral: {
          50:  '#F5F5F5',
          100: '#ebebeb',
          200: '#d6d6d6',
          300: '#b8b8b8',
          400: '#94A3B8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        display: ['DM Serif Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        'brand-sm': '0 2px 8px rgba(0, 74, 152, 0.10)',
        'brand':    '0 2px 20px rgba(0, 74, 152, 0.08)',
        'brand-lg': '0 8px 40px rgba(0, 74, 152, 0.15)',
        'brand-xl': '0 16px 60px rgba(0, 74, 152, 0.20)',
        'card':     '0 2px 20px rgba(0, 74, 152, 0.08)',
      },
      backgroundImage: {
        'dark-card': 'linear-gradient(135deg, rgba(26,35,50,0.9) 0%, rgba(26,35,50,0.7) 100%)',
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
