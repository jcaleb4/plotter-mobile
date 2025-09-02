/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#212529',
        secondary: '#f5f6f7',
        accent: '#00d0ff',
      },
    },
  },
  plugins: [],
};
