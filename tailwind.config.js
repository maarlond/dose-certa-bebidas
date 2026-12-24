/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#050507',
          900: '#0c0a10',
          800: '#141019',
          700: '#1d1723',
        },
        neon: {
          red: '#ff3b3b',
          orange: '#ff7a1a',
          yellow: '#ffd400',
          pink: '#ff2e9a',
          purple: '#9b30ff',
          lime: '#a3ff12',
        },
      },
      fontFamily: {
        /** Títulos grandes, blocudo/urbano. */
        display: ['"Bungee"', 'cursive'],
        /** Preços e números de destaque, condensada e impactante. */
        price: ['"Anton"', 'sans-serif'],
        /** Selos, tags, numeração de seção — traço de "marcador"/spray. */
        tag: ['"Permanent Marker"', 'cursive'],
        /** Corpo de texto, legibilidade máxima. */
        body: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #ff7a1a 0%, #ff2e9a 55%, #9b30ff 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(255,122,26,0.18) 0%, rgba(255,46,154,0.14) 50%, rgba(155,48,255,0.18) 100%)',
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(255,46,154,0.25), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 25px rgba(255, 46, 154, 0.35)',
        'glow-sm': '0 0 14px rgba(255, 46, 154, 0.28)',
        'glow-lime': '0 0 20px rgba(163, 255, 18, 0.35)',
        'glow-orange': '0 0 25px rgba(255, 122, 26, 0.35)',
        'glow-brand': '0 0 16px rgba(255,122,26,0.25), 0 0 26px rgba(255,46,154,0.22), 0 0 36px rgba(155,48,255,0.18)',
      },
      animation: {
        'fade-up': 'fade-up 0.35s cubic-bezier(0.2,0.7,0.3,1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        pop: 'pop 0.35s cubic-bezier(0.34,1.56,0.64,1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(255,46,154,0.35)' },
          '50%': { boxShadow: '0 0 30px rgba(255,46,154,0.6)' },
        },
        pop: {
          '0%': { transform: 'scale(0.85)' },
          '60%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
