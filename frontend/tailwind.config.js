/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eff4fb',
          100: '#d8e5f3',
          700: '#1e3a5f',
          800: '#162d4a',
          900: '#0f1e33',
        },
        gold: {
          400: '#e0ba5c',
          500: '#c9a84c',
          600: '#b8963e',
        },
      },
    },
  },
  plugins: [],
}
