/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      xs: '360px',
      sm: '680px',
      md: '900px',
    },
    extend: {},
  },
  plugins: [],
}
