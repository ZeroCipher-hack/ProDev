/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#05050a',
          card: '#0d0d1f',
        },
        brand: {
          purple: '#7C5CFC',
          purpleLight: '#997BFF',
          cyan: '#00F0FF',
          pink: '#FF2A85',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px -5px rgba(124, 92, 252, 0.5)',
        'glow-lg': '0 0 50px -10px rgba(124, 92, 252, 0.6)',
        'glow-cyan': '0 0 25px -5px rgba(0, 240, 255, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
