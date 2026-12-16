/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0C0B0A',
          900: '#141210',
          800: '#1C1916',
          700: '#2A251F',
        },
        cream: {
          50: '#F7F3EC',
          100: '#F4EFE6',
          300: '#C4B8A5',
          500: '#8C8172',
        },
        gold: {
          200: '#E4C98A',
          400: '#C6A15A',
          600: '#8C6A32',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
