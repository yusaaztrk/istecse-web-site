export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        turquoise: {
          50: '#e0fcf9',
          100: '#b3f7f0',
          200: '#80f0e4',
          300: '#4de9d8',
          400: '#26e2cf',
          500: '#00dbc6',
          600: '#00c4b1',
          700: '#00a897',
          800: '#008c7e',
          900: '#007065',
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
