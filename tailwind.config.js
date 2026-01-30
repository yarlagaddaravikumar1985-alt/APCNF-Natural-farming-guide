
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#285C4D',
        'brand-light-green': '#5A8A7D',
        'brand-beige': '#F5F5DC',
        'brand-brown': '#6B4F4F',
        'brand-text': '#333333',
      },
    },
  },
  plugins: [],
}
