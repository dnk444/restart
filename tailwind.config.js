/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:  '#0d1b2e',
        brand: '#21304c',
        teal:  '#00c6bd',
        red:   '#ff5757',
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body:    ['Source Sans 3', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
