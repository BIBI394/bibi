/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F28500', // Orange clémentine (au lieu de #ED7D31)
          dark: '#D97200',
          light: '#FFA033'
        },
        secondary: {
          DEFAULT: '#003399', // Bleu royal
          dark: '#002277',
          light: '#1144BB'
        },
        dark: {
          DEFAULT: '#003D7A', // Bleu profond (au lieu de #1A1A1A)
          light: '#005099'
        }
      },
      fontFamily: {
        sans: ['Gotham', 'Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
