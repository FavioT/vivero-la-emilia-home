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
        // Paleta principal
        cream: '#F0E6D2',
        'cream-dark': '#E8D9BF',
        olive: {
          50:  '#F2F4EC',
          100: '#E0E6CE',
          200: '#C2CDA0',
          300: '#A0B472',
          400: '#7E9B4E',
          500: '#617A35',
          600: '#4A5D23',  // Verde oliva oscuro – color de anclaje
          700: '#3D4D1C',
          800: '#2F3B15',
          900: '#1E260D',
        },
        // Paleta secundaria
        terracota: '#C17A54',
        salmon:    '#E8A798',
        lavanda:   '#B497B0',
        sage:      '#9CAA7C',
        ocre:      '#D9A566',
      },
    },
  },
  plugins: [],
}
