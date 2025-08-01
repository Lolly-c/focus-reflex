/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      gradientColorStops: {
        lightGradient: ['#9EECD9', '#2FB8FF'],
        darkGradient: ['#2FB8FF', '#9EECD9'],
      },
      colors: {
        light: {
          white: '#FFFFFF',
          background: '#E9EAF0',
          gray: '#757E95',
          gradient: 'linear-gradient(180deg, #2FB8FF 0%, #9EECD9 100%)',
        },
        dark: {
          white: '#FFFFFF',
          black: '#000000',
          background: '#24272C',
          gray: '#7F8493',
          gradient: 'linear-gradient(180deg, #2FB8FF 20%, #9EECD9 100%)',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
