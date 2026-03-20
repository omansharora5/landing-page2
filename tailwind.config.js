/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDFBF7',
        charcoal: '#1A1A1A',
        'charcoal-soft': '#2C2C2C',
        'charcoal-muted': '#4A4A4A',
        terracotta: '#C4744A',
        'terracotta-light': '#E8A882',
        'terracotta-pale': '#F5DDD1',
        sage: '#7A9E7E',
        'sage-light': '#A8C5AC',
        'sage-pale': '#D8EBD9',
        'warm-gray': '#8A8580',
        'warm-gray-light': '#C5C0BB',
        'warm-gray-pale': '#EFECE8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #FDFBF7 0%, #F5F0E8 100%)',
        'gradient-terracotta': 'linear-gradient(135deg, #C4744A 0%, #E8A882 100%)',
        'gradient-sage': 'linear-gradient(135deg, #7A9E7E 0%, #A8C5AC 100%)',
        'gradient-flow': 'linear-gradient(90deg, #C4744A20, #7A9E7E20, #A8C5AC20)',
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(26, 26, 26, 0.06)',
        'soft-md': '0 4px 40px rgba(26, 26, 26, 0.08)',
        'soft-lg': '0 8px 60px rgba(26, 26, 26, 0.12)',
        'glass': '0 4px 24px rgba(196, 116, 74, 0.08), inset 0 1px 0 rgba(255,255,255,0.6)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
      },
    },
  },
  plugins: [],
}
