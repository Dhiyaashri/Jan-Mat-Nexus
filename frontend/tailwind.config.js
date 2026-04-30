/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#16a34a', // Green (trust, growth)
        secondary: '#ffffff', // White
        accent: '#f97316', // Orange
        dark: '#1e293b', // Dark background
        darkCard: '#334155', // Dark card background
      },
      fontFamily: {
        sans: ['Poppins', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

