/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        hotstar: {
          primary: '#1F80E0',
          dark: '#0F1014',
          card: '#1A1D29',
          accent: '#F43784',
          surface: '#16181F',
          border: '#2A2D3A',
          muted: '#8B8D97',
        },
      },
    },
  },
  plugins: [],
};
