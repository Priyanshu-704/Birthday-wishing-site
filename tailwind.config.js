/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dream: {
          pink: "#FFD1DC",
          lavender: "#E6E6FA",
          gold: "#FFD700",
          purple: "#9370DB",
          sky: "#87CEEB",
          peach: "#FFDAB9",
          rosegold: "#B76E79",
          dark: "#0F0C1B",
          card: "rgba(255, 255, 255, 0.07)"
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'aurora': 'aurora 15s ease infinite alternate'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' }
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 15px rgba(255, 209, 220, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 35px rgba(255, 215, 0, 0.8))' }
        },
        aurora: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        }
      }
    },
  },
  plugins: [],
}
