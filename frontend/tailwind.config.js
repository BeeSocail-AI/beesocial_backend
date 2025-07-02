/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'media',
    theme: {
      extend: {
        colors: {
          // Custom Theme Colors
          'custom-light-pink': '#FFDEC6',
          'custom-orange': '#8B4513',
          'custom-light-orange': '#FFD700',
          'custom-gray': '#282727',
          'custom-dark-orange': '#F5914A',
        },
        fontFamily: {
          dm: ['DM Sans', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  