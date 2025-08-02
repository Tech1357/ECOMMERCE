/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'macy-red': '#e31837',
        'macy-orange': '#ff6b35',
        'macy-blue': '#87ceeb',
      },
      fontFamily: {
        'macy': ['Arial', 'Helvetica', 'sans-serif'],
      }
    },
  },
  plugins: [],
}