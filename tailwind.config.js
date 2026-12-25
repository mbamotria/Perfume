/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        rose: {
          50: '#faf8f9',
          100: '#f8f4f9',
          200: '#f0e7f2',
          300: '#d8d0dd',
          400: '#c0b4c8',
          500: '#a898ac',
          600: '#908094',
          700: '#78667c',
          800: '#605864',
          900: '#48404a',
        },
        gold: {
          50: '#fffaf0',
          100: '#faf0e6',
          200: '#f5e0dc',
          300: '#f0d0cc',
          400: '#e5c0bb',
          500: '#dab09e',
          600: '#c29a86',
          700: '#aa806d',
          800: '#926654',
          900: '#7a4d3b',
        },
        iris: {
          50: '#faf4ff',
          100: '#f0e6ff',
          200: '#e5d0f9',
          300: '#d0b8f2',
          400: '#b89ef0',
          500: '#a284c8',
          600: '#8b66a4',
          700: '#734d81',
          800: '#5b3a66',
          900: '#432a52',
        },
      },
    },
  },
  plugins: [],
}