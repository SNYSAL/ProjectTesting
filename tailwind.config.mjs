/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C41E3A',
          'red-dark': '#9B1529',
          gold: '#D4A843',
          'gold-light': '#E8C86A',
          dark: '#0A0A0F',
          'dark-800': '#12121A',
          'dark-700': '#1A1A25',
          'dark-600': '#22222F',
          'dark-500': '#2A2A38',
        },
      },
      fontFamily: {
        thai: ['Sarabun', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
