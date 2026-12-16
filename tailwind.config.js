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
          950: '#2A2118',
          900: '#3D3126',
          800: '#5C4A38',
          700: '#6E5C48',
        },
        paper: {
          DEFAULT: '#FBF6EE',
          100: '#F3E6D3',
          200: '#E7D3B4',
        },
        gold: {
          200: '#7A5624',
          400: '#C4A35A',
          600: '#5C4314',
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
