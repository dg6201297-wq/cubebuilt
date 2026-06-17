/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        brand: {
          50: '#f0f7f4',
          100: '#d9ede3',
          200: '#b5dbc9',
          300: '#84c1a7',
          400: '#55a182',
          500: '#338566',
          600: '#256b52',
          700: '#1f5643',
          800: '#1b4537',
          900: '#17392d',
          950: '#0b2118',
        },
        sand: {
          50: '#faf8f5',
          100: '#f3efe8',
          200: '#e8dfd2',
          300: '#d9cbb5',
          400: '#c5b08e',
          500: '#b49a72',
          600: '#a58662',
          700: '#8a6d51',
          800: '#715846',
          900: '#5d493c',
          950: '#31251f',
        },
      },
    },
  },
  plugins: [],
};
