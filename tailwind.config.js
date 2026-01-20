/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warehouse-bg': '#f8fafc',
        'zone-a': '#e0f2fe',
        'zone-b': '#f0f9ff',
        'zone-occupied': '#ef4444',
        'zone-free': '#22c55e',
      },
    },
  },
  plugins: [],
}
