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
        olive: {
          50: '#F4F6F1',
          100: '#E8ECE0',
          200: '#D1D9C5',
          300: '#B5C5A0',
          400: '#94A975',
          500: '#708554',
          600: '#5C6F45',
          700: '#495A38',
          800: '#3D4A2F',
          900: '#2E3623',
        },
        green: {
          300: '#A8C86F',
          400: '#94A975',
        },
        sage: {
          400: '#8B9B6F',
          500: '#7A8B5F',
        },
      },
    },
  },
  plugins: [],
}
