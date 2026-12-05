import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        magenta: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        pink: {
          light: '#FDF2F8',
          accent: '#F472B6',
        },
        surface: {
          primary: '#FFFFFF',
          secondary: '#FAFAFC',
          lavender: '#FAF5FF',
        },
        border: '#E5E7EB',
        text: {
          primary: '#18181B',
          secondary: '#71717A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-magenta': 'linear-gradient(135deg, #D946EF, #F472B6)',
        'gradient-soft': 'linear-gradient(135deg, #FDF2F8, #FAF5FF)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(217,70,239,0.12), 0 2px 4px rgba(0,0,0,0.06)',
        'magenta': '0 4px 20px rgba(217,70,239,0.25)',
      },
    },
  },
  plugins: [],
}
export default config
