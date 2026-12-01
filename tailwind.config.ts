import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          700: '#241F1B',
          800: '#181412',
          850: '#13100E',
          900: '#0E0C0A',
          950: '#070605',
        },
        ouro: {
          light: '#F4DF9E',
          DEFAULT: '#D4AF37',
          dark: '#B38B2D',
          deep: '#7E5F1B',
        },
        marfim: {
          50: '#FAF6EE',
          100: '#EFE7D8',
          200: '#D8CCB7',
          300: '#B5A892',
          400: '#8F826E',
        },
        jaleco: {
          rosa: '#FF6B9D',
          sol: '#FFD166',
          ceu: '#4CC9F0',
          menta: '#38E4AE',
          lavanda: '#B388FF',
          coral: '#FF8C69',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 32px -6px rgba(212, 175, 55, 0.35)',
        'joy-glow': '0 0 34px -8px rgba(255, 107, 157, 0.32), 0 0 26px -10px rgba(76, 201, 240, 0.28)',
        '3d-lift': '0 24px 48px -18px rgba(0, 0, 0, 0.72)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmerGold: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'shimmer-gold': 'shimmerGold 6s ease infinite',
      },
    },
  },
  plugins: [],
}

export default config
