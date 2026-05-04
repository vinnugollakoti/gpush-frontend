/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'Inter', 'sans-serif'],
        impact: ['Bebas Neue', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        void: '#05050a',
        plasma: '#ff2bd6',
        reactor: '#00f5ff',
        acid: '#b6ff2e',
        warning: '#ffb000',
      },
      boxShadow: {
        neon: '0 0 28px rgba(0,245,255,.35), 0 0 64px rgba(255,43,214,.18)',
        acid: '0 0 26px rgba(182,255,46,.34)',
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(rgba(0,245,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,43,214,.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
