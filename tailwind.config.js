/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          red: '#FF5555',
          yellow: '#FFD700',
          green: '#00FF99',
          blue: '#00CCFF'
        }
      }
    }
  },
  plugins: []
}