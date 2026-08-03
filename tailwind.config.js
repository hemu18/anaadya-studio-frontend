/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0d1b4b',
          light: '#162060',
          dark: '#090f2a',
        },
        gold: {
          DEFAULT: '#D4A520',
          light: '#ECC040',
          dark: '#9A7510',
          pale: '#f5e6b0',
        },
      },
      fontFamily: {
        serif: ['Palatino Linotype', 'Palatino', 'Book Antiqua', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
