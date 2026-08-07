/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Petit Formal Script"', 'cursive'],
      },
      colors: {
        cream: '#F5F1E8',
        'cream-dark': '#EDE6D8',
        brown: {
          50: '#F7F3EC',
          100: '#EDE1D6',
          200: '#D9BFAE',
          300: '#C9A79C',
          400: '#B98757',
          500: '#8C6B52',
          600: '#6B5D56',
          700: '#5A473F',
          800: '#3D2C28',
          900: '#2E211D',
        },
        rose: {
          300: '#D9B3A8',
          400: '#C9A79C',
        },
        tan: {
          400: '#B98757',
          500: '#A97544',
        },
      },
    },
  },
  plugins: [],
}
