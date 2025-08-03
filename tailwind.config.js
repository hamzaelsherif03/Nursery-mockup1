/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'fredoka': ['Fredoka', 'cursive'],
        'fredoka-one': ['Fredoka One', 'cursive'],
        'comic': ['Comic Neue', 'cursive'],
      },
      colors: {
        'kid-pink': '#ff6b6b',
        'kid-blue': '#4ecdc4',
        'kid-yellow': '#feca57',
        'kid-purple': '#a55eea',
        'kid-orange': '#ff9f43',
        'kid-green': '#26de81',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
      }
    },
  },
  plugins: [],
};
