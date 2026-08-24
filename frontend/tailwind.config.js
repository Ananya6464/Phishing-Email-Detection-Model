/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'phish-dark': '#0b0f19',
        'phish-panel': '#151b2b',
        'phish-green': '#10b981',
        'phish-red': '#ef4444',
        'phish-amber': '#f59e0b',
        'phish-blue': '#3b82f6',
      }
    },
  },
  plugins: [],
}
